import { describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';

describe('hardcoded color baseline', () => {
  it('detects unauthorized colors and matches the reviewed legacy inventory', () => {
    const output = execFileSync(process.execPath, ['scripts/audit-colors.mjs'], {
      cwd: process.cwd(),
      encoding: 'utf8',
    });
    expect(output).toContain('Color audit passed');
    expect(output).toContain('match the reviewed baseline');
  });
});
