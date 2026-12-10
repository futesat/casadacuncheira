import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

// Build-time version metadata emitted as an extensionless static file, so
// GitHub Pages serves it at https://www.casadacuncheira.com/version
const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));

// Resolve the short commit SHA. Any failure (no git binary, not a repository,
// shallow/detached state) falls back to "unknown" and must never crash the build.
function resolveCommitSha() {
  try {
    const sha = execFileSync('git', ['rev-parse', '--short', 'HEAD'], {
      cwd: rootDir,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore']
    }).trim();
    return sha.length > 0 ? sha : 'unknown';
  } catch {
    return 'unknown';
  }
}

const versionManifest = {
  version: pkg.version,
  commit: resolveCommitSha(),
  builtAt: new Date().toISOString()
};

fs.mkdirSync(distDir, { recursive: true });

const outPath = path.join(distDir, 'version');
fs.writeFileSync(outPath, `${JSON.stringify(versionManifest, null, 2)}\n`, 'utf8');

console.log(`Version manifest written: /version -> ${outPath}`);
console.log(JSON.stringify(versionManifest));