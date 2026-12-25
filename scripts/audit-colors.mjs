import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const tokensPath = path.join(root, 'src', 'brand', 'tokens', 'tokens.json');
const inventoryJsonPath = path.join(root, 'tests', 'unit', 'fixtures', 'legacy-color-inventory.json');
const inventoryMarkdownPath = path.join(root, 'docs', 'design-system', 'hardcoded-color-inventory.md');
const SOURCE_DIRS = ['app', 'src'];
const SOURCE_EXTENSIONS = new Set(['.ts', '.tsx', '.css', '.svg']);

// Pre-existing alpha variants that are not represented in tokens.json.
// They are preserved to avoid visual changes and listed here until migrated.
const KNOWN_LEGACY_EXCEPTIONS = {
  'rgba(24,24,24,0.12)': 'Pre-existing translucent border/line alpha in motion/compute artwork; pending token migration.',
  'rgba(245,241,232,0.15)': 'Pre-existing translucent inverse border alpha in compute artwork; pending token migration.',
};

const HEX_PATTERN = /#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b/g;
const RGB_PATTERN = /rgba?\([^)]*\)/g;

function normalizeColor(value) {
  const compact = value.replace(/\s+/g, '').toLowerCase();
  if (compact.startsWith('#')) return compact.toUpperCase();
  return compact;
}

function collectTokenColors(node, output = new Set()) {
  if (typeof node === 'string') {
    for (const match of node.matchAll(HEX_PATTERN)) output.add(normalizeColor(match[0]));
    for (const match of node.matchAll(RGB_PATTERN)) output.add(normalizeColor(match[0]));
    return output;
  }
  if (Array.isArray(node)) {
    for (const item of node) collectTokenColors(item, output);
    return output;
  }
  if (node && typeof node === 'object') {
    for (const item of Object.values(node)) collectTokenColors(item, output);
  }
  return output;
}

function stripGeneratedTokenBlock(css) {
  const start = css.indexOf('/* @tokens:start');
  const endMarker = '/* @tokens:end */';
  const end = css.indexOf(endMarker);
  if (start === -1 || end === -1) return css;
  return `${css.slice(0, start)}${css.slice(end + endMarker.length)}`;
}

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.next') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (SOURCE_EXTENSIONS.has(path.extname(entry.name))) files.push(full);
  }
  return files;
}

function scan() {
  const tokens = JSON.parse(fs.readFileSync(tokensPath, 'utf8'));
  const tokenColors = collectTokenColors(tokens);
  const files = SOURCE_DIRS.flatMap((dir) => walk(path.join(root, dir))).sort();
  const usage = {};
  const unknown = {};

  for (const file of files) {
    const absolute = path.resolve(file);
    const relative = path.relative(root, absolute).split(path.sep).join('/');
    let text = fs.readFileSync(absolute, 'utf8');
    if (relative === 'app/globals.css') text = stripGeneratedTokenBlock(text);

    const found = [];
    for (const match of text.matchAll(HEX_PATTERN)) found.push(normalizeColor(match[0]));
    for (const match of text.matchAll(RGB_PATTERN)) found.push(normalizeColor(match[0]));

    for (const color of found) {
      usage[relative] ??= {};
      usage[relative][color] = (usage[relative][color] ?? 0) + 1;
      if (!tokenColors.has(color) && !(color in KNOWN_LEGACY_EXCEPTIONS)) {
        unknown[color] ??= [];
        if (!unknown[color].includes(relative)) unknown[color].push(relative);
      }
    }
  }

  return { tokenColors, usage, unknown };
}

function stableUsage(usage) {
  const sorted = {};
  for (const file of Object.keys(usage).sort()) {
    sorted[file] = {};
    for (const color of Object.keys(usage[file]).sort()) {
      sorted[file][color] = usage[file][color];
    }
  }
  return sorted;
}

function buildInventory(usage) {
  const files = stableUsage(usage);
  const colorTotals = {};
  let occurrences = 0;
  for (const colors of Object.values(files)) {
    for (const [color, count] of Object.entries(colors)) {
      colorTotals[color] = (colorTotals[color] ?? 0) + count;
      occurrences += count;
    }
  }
  return {
    generatedBy: 'scripts/audit-colors.mjs',
    note:
      'Baseline of pre-existing hardcoded color literals outside the generated token block. Counts must only change through deliberate migration to canonical tokens or a reviewed inventory update; new unauthorized colors fail the check.',
    legacyExceptions: KNOWN_LEGACY_EXCEPTIONS,
    totals: {
      files: Object.keys(files).length,
      occurrences,
      uniqueColors: Object.keys(colorTotals).length,
    },
    files,
  };
}

function buildMarkdown(inventory) {
  const lines = [
    '# Hardcoded color inventory',
    '',
    'Status: Implemented automated baseline (quality gate), pending owner review.',
    '',
    'Canonical colors live in `src/brand/tokens/tokens.json` and are exposed through generated CSS and TypeScript exports. This inventory records pre-existing hardcoded literals outside the generated token block so they can be migrated deliberately without changing appearance.',
    '',
    'Generated by `npm run colors:write` from `scripts/audit-colors.mjs`. Checked by `npm run colors:check` and the unit tests. Do not edit by hand.',
    '',
    '## Totals',
    '',
    `- Files containing hardcoded colors: ${inventory.totals.files}`,
    `- Literal occurrences (including duplicates): ${inventory.totals.occurrences}`,
    `- Unique color literals: ${inventory.totals.uniqueColors}`,
    `- Legacy literals not declared in \`tokens.json\`: ${Object.keys(inventory.legacyExceptions).length}`,
    '',
    '## Legacy exceptions',
    '',
    '| Literal | Reason |',
    '|---|---|',
    ...Object.entries(inventory.legacyExceptions).map(([literal, reason]) => `| \`${literal}\` | ${reason} |`),
    '',
    '## Usage by file',
    '',
    '| File | Hardcoded literals |',
    '|---|---|',
  ];

  for (const [file, colors] of Object.entries(inventory.files)) {
    const summary = Object.entries(colors)
      .map(([color, count]) => `\`${color}\` × ${count}`)
      .join(', ');
    lines.push(`| \`${file}\` | ${summary} |`);
  }

  lines.push(
    '',
    '## Enforcement',
    '',
    '- Any color literal not present in `tokens.json` and not listed as a legacy exception fails `npm run colors:check`.',
    '- Any new or changed hardcoded occurrence fails until it is migrated to canonical tokens or the inventory is deliberately updated in a reviewed change.',
    '- Existing hardcoded values were intentionally not migrated during the quality gate to preserve appearance.'
  );

  return `${lines.join('\n')}\n`;
}

function main() {
  const write = process.argv.includes('--write');
  const { tokenColors, usage, unknown } = scan();

  if (Object.keys(unknown).length > 0) {
    console.error('Unauthorized color literals detected (not in tokens.json or legacy exceptions):');
    for (const [color, files] of Object.entries(unknown)) {
      console.error(`  ${color}: ${files.join(', ')}`);
    }
    process.exit(1);
  }

  const current = stableUsage(usage);
  const inventory = buildInventory(current);

  if (write) {
    fs.mkdirSync(path.dirname(inventoryJsonPath), { recursive: true });
    fs.mkdirSync(path.dirname(inventoryMarkdownPath), { recursive: true });
    fs.writeFileSync(inventoryJsonPath, `${JSON.stringify(inventory, null, 2)}\n`, 'utf8');
    fs.writeFileSync(inventoryMarkdownPath, buildMarkdown(inventory), 'utf8');
    console.log(
      `Wrote hardcoded color inventory: ${inventory.totals.files} files, ${inventory.totals.occurrences} occurrences, ${inventory.totals.uniqueColors} unique literals`
    );
    return;
  }

  if (!fs.existsSync(inventoryJsonPath)) {
    console.error('Missing legacy color inventory. Run "npm run colors:write" after review.');
    process.exit(1);
  }

  const baseline = JSON.parse(fs.readFileSync(inventoryJsonPath, 'utf8'));
  if (JSON.stringify(baseline.files) !== JSON.stringify(current)) {
    console.error('Hardcoded color usage differs from the reviewed inventory:');
    const baselineFiles = baseline.files ?? {};
    for (const file of new Set([...Object.keys(baselineFiles), ...Object.keys(current)])) {
      const before = baselineFiles[file] ?? {};
      const after = current[file] ?? {};
      if (JSON.stringify(before) !== JSON.stringify(after)) {
        console.error(`  ${file}`);
        console.error(`    baseline: ${JSON.stringify(before)}`);
        console.error(`    current:  ${JSON.stringify(after)}`);
      }
    }
    console.error(
      'Migrate the literals to canonical tokens, or run "npm run colors:write" as a reviewed inventory change. Existing approved colors remain valid.'
    );
    process.exit(1);
  }

  // Ensure the committed documentation matches the generated inventory.
  const expectedMarkdown = buildMarkdown({ ...baseline, files: current });
  const existingMarkdown = fs.existsSync(inventoryMarkdownPath)
    ? fs.readFileSync(inventoryMarkdownPath, 'utf8')
    : '';
  if (existingMarkdown !== expectedMarkdown) {
    console.error(
      'docs/design-system/hardcoded-color-inventory.md is out of date. Run "npm run colors:write".'
    );
    process.exit(1);
  }

  console.log(
    `Color audit passed: ${inventory.totals.occurrences} hardcoded occurrences in ${inventory.totals.files} files match the reviewed baseline; token palette values: ${tokenColors.size}; legacy exceptions: ${Object.keys(KNOWN_LEGACY_EXCEPTIONS).length}`
  );
}

main();
