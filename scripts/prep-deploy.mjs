// Builds dist/, runs check-links, generates deterministic Cloudflare Pages Direct Upload
// and Vercel file manifests in <=8-file chunks, and logs wall-clock timing for Speed of Output.
import { execSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, mkdirSync, writeFileSync, appendFileSync } from 'node:fs';
import { join, relative, extname } from 'node:path';

const t0 = Date.now();
const dist = 'dist';
const outDir = '/workspace/rootward/deploy-bundles';
const logFile = '/workspace/rootward/output-speed-log.jsonl';

const runTimed = (cmd) => {
  const s = Date.now();
  execSync(cmd, { stdio: 'inherit' });
  return Date.now() - s;
};

let buildMs = 0;
let checkMs = 0;
let passed = false;
let fileCount = 0;
let batchCount = 0;
const commit = execSync('git rev-parse --short HEAD', { encoding: 'utf8' }).trim();

const contentType = (f) => {
  const ext = extname(f).toLowerCase();
  if (ext === '.html') return 'text/html; charset=utf-8';
  if (ext === '.css') return 'text/css; charset=utf-8';
  if (ext === '.js') return 'application/javascript; charset=utf-8';
  if (ext === '.xml') return 'application/xml; charset=utf-8';
  if (ext === '.txt') return 'text/plain; charset=utf-8';
  if (ext === '.svg') return 'image/svg+xml';
  if (ext === '.png') return 'image/png';
  if (ext === '.json') return 'application/json';
  return 'application/octet-stream';
};

try {
  buildMs = runTimed('npx astro build');
  checkMs = runTimed('node scripts/check-links.mjs');

  const walk = (d) => readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
  const files = walk(dist).sort();
  fileCount = files.length;

  mkdirSync(outDir, { recursive: true });
  const cfManifest = {};
  const cfAssets = [];
  const vercelFiles = [];

  for (const f of files) {
    const rel = relative(dist, f).split('\\').join('/');
    const buf = readFileSync(f);
    const b64 = buf.toString('base64');
    const hash = createHash('sha256').update(b64 + extname(f)).digest('hex').slice(0, 32);
    cfManifest['/' + rel] = hash;
    cfAssets.push({
      key: hash,
      value: b64,
      metadata: { contentType: contentType(f) },
      base64: true,
    });
    vercelFiles.push({ file: rel, data: b64, encoding: 'base64' });
  }

  writeFileSync(join(outDir, 'cf-manifest.json'), JSON.stringify(cfManifest, null, 2));
  const chunkSize = 8;
  batchCount = Math.ceil(cfAssets.length / chunkSize);
  for (let i = 0; i < batchCount; i++) {
    writeFileSync(
      join(outDir, `cf-batch-${String(i + 1).padStart(2, '0')}.json`),
      JSON.stringify(cfAssets.slice(i * chunkSize, (i + 1) * chunkSize))
    );
  }
  writeFileSync(join(outDir, 'vercel-files.json'), JSON.stringify(vercelFiles));

  // Vercel prebuilt deploy settings: always static (no build). Never send null for
  // buildCommand/installCommand/outputDirectory, or Vercel runs the Astro build and fails.
  const vercelSettingsPath = join('deploy', 'vercel-project-settings.json');
  const vercelSettings = JSON.parse(readFileSync(vercelSettingsPath, 'utf8'));
  const bad = ['buildCommand', 'installCommand', 'outputDirectory'].filter(
    (k) => typeof vercelSettings[k] !== 'string'
  );
  if (bad.length || vercelSettings.framework !== null) {
    throw new Error(`Invalid Vercel settings in ${vercelSettingsPath}: ${bad.join(", ") || "framework must be null"}`);
  }
  writeFileSync(join(outDir, 'vercel-project-settings.json'), JSON.stringify(vercelSettings, null, 2) + '\n');
  console.log('VERCEL_PROJECT_SETTINGS (use for every Vercel deploy):', JSON.stringify(vercelSettings));
  passed = true;
} finally {
  const totalMs = Date.now() - t0;
  const entry = {
    timestamp: new Date().toISOString(),
    commit,
    buildMs,
    checkMs,
    totalMs,
    fileCount,
    batchCount,
    passed,
  };
  appendFileSync(logFile, JSON.stringify(entry) + '\n');
  console.log('RELEASE_PREP_SUMMARY:', JSON.stringify(entry));
}
