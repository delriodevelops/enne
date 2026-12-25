import { spawnSync } from 'node:child_process';

// Pinned image digest shared with .github/workflows/quality-gate.yml.
// Local and CI visual runs use the same Linux, Chromium, and font environment.
export const PLAYWRIGHT_IMAGE =
  'mcr.microsoft.com/playwright:v1.56.1-noble@sha256:f1e7e01021efd65dd1a2c56064be399f3e4de00fd021ac561325f2bfbb2b837a';

const mode = process.argv[2] ?? 'test';
const projectArgs =
  '--project=desktop --project=desktop-dark --project=tablet --project=mobile';

if (mode === 'update' && process.env.APPROVE_SNAPSHOT_UPDATE !== '1') {
  console.error(
    'Refusing to update approved visual snapshots without explicit approval.\n' +
      'Follow docs/quality/visual-regression.md and re-run with APPROVE_SNAPSHOT_UPDATE=1.'
  );
  process.exit(1);
}

const installAndBuild = 'npm ci && npm run build';
const commands = {
  test: `${installAndBuild} && npm run test:visual`,
  a11y: `${installAndBuild} && npm run test:a11y`,
  update: `${installAndBuild} && npx playwright test ${projectArgs} --update-snapshots`,
  all: `${installAndBuild} && npm run test:visual && npm run test:a11y`,
};

const command = commands[mode];
if (!command) {
  console.error(`Unknown mode "${mode}". Expected one of: ${Object.keys(commands).join(', ')}`);
  process.exit(1);
}

const root = process.cwd();
const args = [
  'run',
  '--rm',
  '-v',
  `${root}:/work`,
  '-v',
  'enne-quality-node-modules:/work/node_modules',
  '-v',
  'enne-quality-next:/work/.next',
  '--tmpfs',
  '/work/.data',
  '-w',
  '/work',
  '-e',
  'CI=1',
  '-e',
  'NEXT_TELEMETRY_DISABLED=1',
  ...(mode === 'update' ? ['-e', 'APPROVE_SNAPSHOT_UPDATE=1'] : []),
  PLAYWRIGHT_IMAGE,
  'bash',
  '-lc',
  command,
];

console.log(`Running visual quality gate mode "${mode}" in ${PLAYWRIGHT_IMAGE}`);
const result = spawnSync('docker', args, { stdio: 'inherit' });
if (result.error) {
  console.error(result.error.message);
  process.exit(1);
}
process.exit(result.status ?? 1);
