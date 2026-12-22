import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const html = readFileSync(new URL('../planet-veyra-upgraded-v1.html', import.meta.url), 'utf8');
assert.match(html, /<title>PLANET VEYRA<\/title>/i, 'document title is present');
assert.match(html, /name="viewport"/i, 'responsive viewport is present');
assert.match(html, /<canvas id="cv"/i, 'world canvas is present');
assert.match(html, /localStorage\.setItem\('veyra2'/, 'versioned save key is used');
assert.match(html, /localStorage\.getItem\('veyra1'/, 'legacy save key remains readable');
assert.match(html, /Math\.min\(2,window\.devicePixelRatio/, 'canvas pixel ratio is capped');
assert.match(html, /if\(document\.hidden\)\{requestAnimationFrame\(frame\);return\}/, 'hidden tab skips render work');
assert.doesNotMatch(html, /<script[^>]+src=/i, 'no external script imports');
assert.doesNotMatch(html, /<link[^>]+rel=["']stylesheet["'][^>]+href=/i, 'no external stylesheet imports');

const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]).filter(s => s.trim());
assert.ok(scripts.length > 0, 'inline application script exists');
const dir = mkdtempSync(join(tmpdir(), 'veyra-check-'));
try {
  for (let i = 0; i < scripts.length; i++) {
    const file = join(dir, `inline-${i}.js`);
    writeFileSync(file, scripts[i]);
    const check = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
    assert.equal(check.status, 0, `inline script ${i} syntax check failed: ${check.stderr}`);
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
console.log(`Planet Veyra source checks passed (${scripts.length} inline script block(s)).`);
