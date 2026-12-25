import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const tokensPath = path.join(root, 'src', 'brand', 'tokens', 'tokens.json');
const globalsPath = path.join(root, 'app', 'globals.css');

const tokens = JSON.parse(fs.readFileSync(tokensPath, 'utf8'));

function semanticVarName(group, key) {
  const kebab = (value) => value.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
  if (group === 'surface') return `--surface-${kebab(key)}`;
  if (group === 'ink') return `--ink-${kebab(key)}`;
  if (group === 'accent') return `--accent-${kebab(key)}`;
  if (group === 'inverse') return `--inverse-${kebab(key)}`;
  if (group === 'focus') return `--focus-${kebab(key)}`;
  if (group === 'disabled') return `--disabled-${kebab(key)}`;
  if (group === 'selection') return `--selection-${kebab(key)}`;
  if (group === 'status') return `--status-${kebab(key)}`;
  throw new Error(`Unknown semantic group: ${group}`);
}

function semanticBlock(mode) {
  const lines = [];
  const entries = tokens.semantic[mode];
  for (const [group, values] of Object.entries(entries)) {
    for (const [key, value] of Object.entries(values)) {
      lines.push(`  ${semanticVarName(group, key)}: ${value};`);
    }
  }
  return lines.join('\n');
}

function provisionalVarNames() {
  const paths = tokens.provisionalSemanticTokens ?? [];
  return paths.map((entry) => {
    const [group, ...rest] = entry.split('.');
    const key = rest.join('.');
    for (const mode of ['light', 'dark']) {
      const groupValues = tokens.semantic[mode][group];
      if (!groupValues || !(key in groupValues)) {
        throw new Error(`Unknown provisional token ${entry} in semantic.${mode}`);
      }
    }
    return semanticVarName(group, key);
  });
}

function generate() {
  const colors = tokens.primitives.colors;
  const derived = tokens.primitives.derivedColors;
  const themeColors = [
    ['luz', colors.luz],
    ['caliza', colors.caliza],
    ['arena', colors.arena],
    ['piedra', colors.piedra],
    ['sombra', colors.sombra],
    ['carbon', colors.carbon],
    ['carbon-elev', derived.carbonElev],
    ['carbon-line', derived.carbonLine],
    ['bermellon', colors.bermellon],
    ['bermellon-text', derived.bermellonText],
    ['ocre', colors.ocre],
    ['ocre-text', derived.ocreText],
    ['hierro', colors.hierro],
    ['hierro-text', derived.hierroText],
  ];

  const provisional = provisionalVarNames();

  return `/* @tokens:start - generated from src/brand/tokens/tokens.json by scripts/generate-tokens.mjs */
/* Provisional semantic tokens pending owner approval: ${provisional.join(', ') || 'none'} */
@theme {
${themeColors.map(([name, value]) => `  --color-${name}: ${value};`).join('\n')}

  --font-sans: ${tokens.typography.families.sans};
  --font-mono: ${tokens.typography.families.mono};
}

:root {
${semanticBlock('light')}
}

.dark {
${semanticBlock('dark')}
}
/* @tokens:end */`;
}

const startMarker = '/* @tokens:start';
const endMarker = '/* @tokens:end */';
const css = fs.readFileSync(globalsPath, 'utf8');
const start = css.indexOf(startMarker);
const end = css.indexOf(endMarker);

if (start === -1 || end === -1) {
  throw new Error('Token markers not found in app/globals.css');
}

const next = `${css.slice(0, start)}${generate()}${css.slice(end + endMarker.length)}`;
const checkOnly = process.argv.includes('--check');

if (checkOnly) {
  if (next !== css) {
    console.error(
      'Token drift detected: app/globals.css does not match src/brand/tokens/tokens.json. Run "npm run tokens:generate" and commit the result.'
    );
    process.exit(1);
  }
  console.log('Generated token blocks in app/globals.css are in sync with tokens.json');
} else if (next === css) {
  console.log('Token blocks in app/globals.css are already up to date');
} else {
  fs.writeFileSync(globalsPath, next, 'utf8');
  console.log('Generated token blocks in app/globals.css from tokens.json');
}
