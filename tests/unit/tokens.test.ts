import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import tokens from '@/src/brand/tokens/tokens.json';
import {
  BRAND_COLORS,
  GRAPHIC_PALETTES,
  MINERAL_SCALE,
  PRIMARY_PALETTE,
} from '@/src/brand/tokens/palette';
import {
  COLOR_PRIMITIVES,
  MOTION_TOKENS,
  PROVISIONAL_SEMANTIC_TOKENS,
  RADIUS_TOKENS,
  SEMANTIC_TOKENS,
  SPACING_TOKENS,
  TOKEN_VERSION,
} from '@/src/brand/tokens';

const globalsCss = fs.readFileSync(path.join(process.cwd(), 'app', 'globals.css'), 'utf8');

function extractBlock(selector: string): Record<string, string> {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = globalsCss.match(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`));
  if (!match) throw new Error(`Missing CSS block for ${selector}`);
  const entries: Record<string, string> = {};
  for (const line of match[1].split(';')) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const idx = trimmed.indexOf(':');
    if (idx === -1) continue;
    entries[trimmed.slice(0, idx).trim()] = trimmed.slice(idx + 1).trim();
  }
  return entries;
}

function semanticVarName(group: string, key: string): string {
  const kebab = (value: string) => value.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
  if (group === 'surface') return `--surface-${kebab(key)}`;
  if (group === 'ink') return `--ink-${kebab(key)}`;
  if (group === 'accent') return `--accent-${kebab(key)}`;
  if (group === 'inverse') return `--inverse-${kebab(key)}`;
  if (group === 'focus') return `--focus-${kebab(key)}`;
  if (group === 'disabled') return `--disabled-${kebab(key)}`;
  if (group === 'selection') return `--selection-${kebab(key)}`;
  if (group === 'status') return `--status-${kebab(key)}`;
  throw new Error(`Unknown semantic group ${group}`);
}

describe('canonical design tokens', () => {
  it('keeps the approved brand palette exact', () => {
    expect(COLOR_PRIMITIVES).toEqual({
      luz: '#FCFAF6',
      caliza: '#F5F1E8',
      arena: '#EBE6DA',
      piedra: '#DCD5C7',
      sombra: '#C5BDAE',
      carbon: '#181818',
      bermellon: '#BF282D',
      ocre: '#D4A43A',
      hierro: '#85847E',
    });
    expect(BRAND_COLORS).toEqual(COLOR_PRIMITIVES);
    expect(TOKEN_VERSION).toBe('0.1.0');
  });

  it('derives palette exports from the single tokens.json source', () => {
    expect(PRIMARY_PALETTE.map((swatch) => swatch.hex)).toEqual([
      COLOR_PRIMITIVES.caliza,
      COLOR_PRIMITIVES.carbon,
      COLOR_PRIMITIVES.bermellon,
      COLOR_PRIMITIVES.ocre,
      COLOR_PRIMITIVES.hierro,
    ]);
    expect(MINERAL_SCALE.map((entry) => entry.hex)).toEqual([
      COLOR_PRIMITIVES.luz,
      COLOR_PRIMITIVES.caliza,
      COLOR_PRIMITIVES.arena,
      COLOR_PRIMITIVES.piedra,
      COLOR_PRIMITIVES.sombra,
    ]);
    expect(GRAPHIC_PALETTES).toEqual(tokens.graphicPalettes);
  });

  it('generates all primitive theme colors and fonts into globals.css', () => {
    const theme = extractBlock('@theme');
    const colors = tokens.primitives.colors;
    const derived = tokens.primitives.derivedColors;
    const expected: Record<string, string> = {
      '--color-luz': colors.luz,
      '--color-caliza': colors.caliza,
      '--color-arena': colors.arena,
      '--color-piedra': colors.piedra,
      '--color-sombra': colors.sombra,
      '--color-carbon': colors.carbon,
      '--color-carbon-elev': derived.carbonElev,
      '--color-carbon-line': derived.carbonLine,
      '--color-bermellon': colors.bermellon,
      '--color-bermellon-text': derived.bermellonText,
      '--color-ocre': colors.ocre,
      '--color-ocre-text': derived.ocreText,
      '--color-hierro': colors.hierro,
      '--color-hierro-text': derived.hierroText,
      '--font-sans': tokens.typography.families.sans,
      '--font-mono': tokens.typography.families.mono,
    };
    for (const [name, value] of Object.entries(expected)) {
      expect(theme[name]).toBe(value);
    }
  });

  it('keeps CSS semantic variables in sync with tokens.json in light and dark modes', () => {
    const light = extractBlock(':root');
    const dark = extractBlock('.dark');

    for (const mode of ['light', 'dark'] as const) {
      const cssVars = mode === 'light' ? light : dark;
      const entries = SEMANTIC_TOKENS[mode];
      for (const [group, values] of Object.entries(entries)) {
        for (const [key, value] of Object.entries(values)) {
          expect(cssVars[semanticVarName(group, key)], `${mode}.${group}.${key}`).toBe(
            String(value)
          );
        }
      }
    }

    // New semantic slots are explicit and documented as pending visual validation.
    expect(light['--focus-ring']).toBe('#BF282D');
    expect(light['--selection-bg']).toBe('#D4A43A');
    expect(dark['--status-error']).toBe('#EC6F73');
  });

  it('marks unapproved semantic slots explicitly as provisional', () => {
    expect(PROVISIONAL_SEMANTIC_TOKENS).toEqual([
      'focus.ring',
      'disabled.opacity',
      'selection.bg',
      'selection.fg',
      'status.error',
      'status.warning',
      'status.success',
    ]);
    for (const entry of PROVISIONAL_SEMANTIC_TOKENS) {
      const [group, key] = entry.split('.');
      for (const mode of ['light', 'dark'] as const) {
        const modeTokens = SEMANTIC_TOKENS[mode] as unknown as Record<
          string,
          Record<string, string>
        >;
        expect(modeTokens[group], entry).toHaveProperty(key);
      }
    }
    const header = globalsCss.slice(
      globalsCss.indexOf('/* @tokens:start'),
      globalsCss.indexOf('@theme')
    );
    expect(header).toContain('Provisional semantic tokens pending owner approval');
    expect(header).toContain('--focus-ring');
    expect(header).toContain('--status-success');
  });

  it('keeps the generated token block byte-identical to the generator output', async () => {
    const { execFileSync } = await import('node:child_process');
    const output = execFileSync(process.execPath, ['scripts/generate-tokens.mjs', '--check'], {
      cwd: process.cwd(),
      encoding: 'utf8',
    });
    expect(output).toContain('in sync with tokens.json');
  });

  it('does not duplicate token definitions outside the generated block', () => {
    const block = globalsCss.slice(
      globalsCss.indexOf('/* @tokens:start'),
      globalsCss.indexOf('/* @tokens:end */')
    );
    const outside = globalsCss.replace(block, '');
    expect(outside).not.toMatch(/--color-caliza\s*:/);
    expect(outside).not.toMatch(/--surface-bg\s*:/);
    expect(outside).not.toMatch(/:root\s*\{/);
  });

  it('defines the documented non-color scales and timing tokens', () => {
    expect(SPACING_TOKENS.basePx).toBe(4);
    expect(SPACING_TOKENS.scalePx).toEqual([4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128, 160]);
    expect(RADIUS_TOKENS).toEqual({ graphic: '0px', editorial: '0px', control: '2px' });
    expect(MOTION_TOKENS.durations).toEqual({
      microinteraction: 180,
      navigation: 250,
      geometricTransform: 800,
      editorialComposition: 1200,
      brandSignature: 2400,
    });
    expect(MOTION_TOKENS.easing.structural).toEqual([0.16, 1, 0.3, 1]);
  });
});
