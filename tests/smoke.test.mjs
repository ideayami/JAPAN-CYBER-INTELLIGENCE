import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const main = readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');
test('未確認と未取得の表示がある', () => {
  assert.match(main, /未確認/);
  assert.match(main, /未取得/);
});
test('公的情報源リンクがある', () => {
  assert.match(main, /ipa\.go\.jp/);
  assert.match(main, /jpcert\.or\.jp/);
});
test('公開サイトにGit情報がない', () => {
  assert.doesNotMatch(main, /github/i);
});
test('CISA KEV実データ画面と出典表示がある', () => {
  assert.match(main, /CISA KEV/);
  assert.match(main, /kev-manifest\.json/);
  assert.match(main, /CC0/);
  assert.doesNotMatch(main, /shortDescription/);
});
test('KEVデータJSONが分割収録されている', () => {
  const manifest = JSON.parse(readFileSync(new URL('../public/data/kev-manifest.json', import.meta.url), 'utf8'));
  assert.ok(manifest.count >= 1000);
  let total = 0;
  for (const name of manifest.chunks) {
    const path = new URL(`../public/data/${name}`, import.meta.url);
    assert.ok(existsSync(path), name);
    const rows = JSON.parse(readFileSync(path, 'utf8'));
    total += rows.length;
    for (const row of rows) assert.equal(row.length, 8);
  }
  assert.equal(total, manifest.count);
});
