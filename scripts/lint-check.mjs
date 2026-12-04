import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const play = fs.readFileSync('play.html', 'utf8');
const pubPlay = fs.readFileSync('public/play.html', 'utf8');
const sw = fs.readFileSync('sw.js', 'utf8');
const pubSw = fs.readFileSync('public/sw.js', 'utf8');

if (play !== pubPlay) throw new Error('play.html and public/play.html are out of sync!');
if (sw !== pubSw) throw new Error('sw.js and public/sw.js are out of sync!');

const expectedCache = 'nateiva-school-game-v' + pkg.version.replace(/\./g, '-');
if (!sw.includes(expectedCache)) {
  throw new Error(`sw.js CACHE_NAME does not match package.json version (${expectedCache})`);
}
if (!play.includes(`APP_VERSION = '${pkg.version}'`)) {
  throw new Error(`play.html APP_VERSION does not match package.json version (${pkg.version})`);
}

for (const file of ['api/tts.js', 'sw.js', 'public/sw.js', 'learning-core.test.mjs']) {
  execFileSync(process.execPath, ['--check', file], { stdio: 'inherit' });
}

const scriptMatches = [...play.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)];
if (!scriptMatches.length) throw new Error('No <script> block found in play.html');
const combined = scriptMatches.map((m) => m[1]).join('\n;\n');
new Function(combined);

console.log(`✓ lint-check OK (v${pkg.version}, sync verified, JS syntax valid)`);
