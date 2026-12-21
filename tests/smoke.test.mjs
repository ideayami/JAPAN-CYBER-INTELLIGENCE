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
test('追加実データ（EPSS・CWE・企業）と出典表示がある', () => {
  assert.match(main, /extra-manifest\.json/);
  assert.match(main, /EPSS/);
  assert.match(main, /推定値であり悪用の確定情報ではありません/);
  const manifest = JSON.parse(readFileSync(new URL('../public/data/extra-manifest.json', import.meta.url), 'utf8'));
  assert.equal(manifest.fetchedAt, '2026-12-21');
  assert.equal(manifest.datasets[0].scoreDate, '2026-12-20T12:00:21Z');
  const epss = JSON.parse(readFileSync(new URL('../public/data/epss-kev.json', import.meta.url), 'utf8'));
  const cwe = JSON.parse(readFileSync(new URL('../public/data/cwe.json', import.meta.url), 'utf8'));
  const companies = JSON.parse(readFileSync(new URL('../public/data/companies-wikidata.json', import.meta.url), 'utf8'));
  assert.equal(epss.length, manifest.datasets[0].count);
  assert.ok(epss.length >= 1000);
  for (const row of epss) { assert.equal(row.length, 3); assert.ok(row[1] >= 0 && row[1] <= 1); }
  assert.equal(cwe.length, manifest.datasets[1].count);
  assert.ok(cwe.length >= 900);
  for (const row of cwe) assert.equal(row.length, 5);
  assert.equal(companies.length, manifest.datasets[2].count);
  assert.ok(manifest.notLoaded.length >= 3);
});
test('リスクレーダー・脅威マップ・自己診断がある', () => {
  assert.match(main, /renderRadar/);
  assert.match(main, /renderMap/);
  assert.match(main, /renderCheck/);
  assert.match(main, /日本国内の被害件数ではありません/);
  assert.match(main, /自己申告に基づく目安/);
  assert.match(main, /地域別の被害件数や攻撃元の推定は/);
  assert.doesNotMatch(main, /github/i);
});
