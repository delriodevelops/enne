import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const standaloneRoot = path.join(root, '.next', 'standalone');

if (!fs.existsSync(standaloneRoot)) {
  console.error('No standalone build found. Run "npm run build" before starting the visual test server.');
  process.exit(1);
}

function findServer(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.next' || entry.name === 'public') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const found = findServer(full);
      if (found) return found;
    } else if (entry.name === 'server.js') {
      return full;
    }
  }
  return null;
}

const serverFile = findServer(standaloneRoot);
if (!serverFile) {
  console.error('Standalone server.js not found under .next/standalone.');
  process.exit(1);
}

const appRoot = path.dirname(serverFile);
const staticSrc = path.join(root, '.next', 'static');
const staticDest = path.join(appRoot, '.next', 'static');
const publicSrc = path.join(root, 'public');
const publicDest = path.join(appRoot, 'public');

fs.rmSync(staticDest, { recursive: true, force: true });
fs.mkdirSync(path.dirname(staticDest), { recursive: true });
fs.cpSync(staticSrc, staticDest, { recursive: true });

if (fs.existsSync(publicSrc)) {
  fs.rmSync(publicDest, { recursive: true, force: true });
  fs.cpSync(publicSrc, publicDest, { recursive: true });
}

const child = spawn(process.execPath, [serverFile], {
  cwd: appRoot,
  stdio: 'inherit',
  env: {
    ...process.env,
    PORT: process.env.PORT || '3217',
    HOSTNAME: '127.0.0.1',
  },
});

child.on('exit', (code) => process.exit(code ?? 0));
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => child.kill(signal));
}
