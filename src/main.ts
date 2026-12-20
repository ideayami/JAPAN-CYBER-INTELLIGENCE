import './style.css';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('#app が見つかりません');

const PREFECTURES = ['北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県'];
const THREATS = ['ランサムウェア','フィッシング','マルウェア','不正アクセス','DDoS攻撃','情報漏えい','アカウント乗っ取り','サプライチェーン攻撃','標的型攻撃','詐欺サイト'];
const VULNS = ['CVE検索','CVSSスコア','影響製品・バージョン','修正プログラム','回避策','ベンダー公式情報','重要な脆弱性の通知'];
const INCIDENTS = ['企業の情報漏えい','ランサムウェア被害','不正アクセス事案','サービス停止','個人情報流出','サプライチェーン被害','自治体・教育機関の被害'];
const KNOWLEDGE = ['セキュリティの基礎知識','パスワード管理','多要素認証','フィッシング対策','ランサムウェア対策','データバックアップ','クラウドセキュリティ','アカウント保護','インシデント対応'];
const COMPANIES = ['セキュリティ企業','セキュリティコンサルティング','SOCサービス','CSIRT支援','脆弱性診断事業者','セキュリティ教育事業者','インシデント対応支援'];

const SOURCES = [
  { name: 'CISA KEV（悪用確認済み脆弱性）', url: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog', note: '米国CISAが公開する、実際に悪用が確認された脆弱性1,861件（2026-12-20取得、CC0 1.0）。検索・絞り込みは「KEV実データ」画面で利用できます。' },
  { name: 'IPA', url: 'https://www.ipa.go.jp/security/', note: '情報セキュリティ・注意喚起' },
  { name: 'JPCERT/CC', url: 'https://www.jpcert.or.jp/', note: 'インシデント・注意喚起' },
  { name: 'JVN', url: 'https://jvn.jp/', note: '国内向け脆弱性情報' },
  { name: '警察庁', url: 'https://www.npa.go.jp/', note: 'サイバー犯罪・脅威動向' },
];

interface Bookmark { title: string; kind: string; note: string }

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = ''): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

app.innerHTML = `
  <header class="site-header">
    <div class="site-header-inner">
      <a class="site-logo" href="#/">JAPAN CYBER INTELLIGENCE</a>
      <nav class="site-nav" aria-label="メインナビゲーション">
        <a href="#/">トップ</a>
        <a href="#/threats">脅威情報</a>
        <a href="#/vulns">脆弱性</a>
        <a href="#/kev">KEV実データ</a>
        <a href="#/incidents">インシデント</a>
        <a href="#/knowledge">セキュリティ知識</a>
        <a href="#/companies">セキュリティ企業</a>
        <a href="#/regions">地域別</a>
        <a href="#/bookmarks">ブックマーク</a>
        <a href="#/ai">AIセキュリティ相談</a>
        <a href="#/sources">データソース</a>
        <a href="#/about">運用方針</a>
      </nav>
    </div>
  </header>
  <main id="page-root" class="site-main"></main>
  <footer class="site-footer">
    <p>JAPAN CYBER INTELLIGENCE — 全国サイバーセキュリティ・脅威情報統合プラットフォーム</p>
    <p>開発・運用は完全無料です。出典・更新日時を表示します。</p>
  </footer>`;
const rootElement = app.querySelector<HTMLElement>('#page-root');
if (!rootElement) throw new Error('#page-root が見つかりません');
const root: HTMLElement = rootElement;

function notice(): HTMLElement {
  return el('p', 'lead', '防御・予防・検知・対応・復旧を支援する防御専用プラットフォームです。攻撃や不正アクセスを実行する機能は提供しません。脅威情報には出典を付け、確認済み情報と未確認情報を区別します。');
}

function loadBookmarks(): Bookmark[] {
  try {
    const parsed = JSON.parse(localStorage.getItem('japan-cyber-intelligence:bookmarks') ?? '[]') as Bookmark[];
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

function sourceCards(): HTMLElement {
  const grid = el('div', 'card-grid');
  for (const source of SOURCES) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '公式ページを開く');
    link.href = source.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    card.append(el('h3', '', source.name), el('p', '', source.note), el('p', 'meta', '取得状況：公式ページへのリンク（自動取得は利用条件確認後に段階実装）'), link);
    grid.append(card);
  }
  return grid;
}

function renderHome(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'サイバー脅威から、日本を守る'), notice());
  const grid = el('div', 'card-grid');
  const cards: Array<[string, string, string]> = [
    ['サイバー脅威情報', 'ランサムウェア・フィッシング等の動向', '#/threats'],
    ['脆弱性データベース', 'CVE・修正情報への案内', '#/vulns'],
    ['悪用確認済み脆弱性（実データ）', 'CISA KEV 1,861件を検索・絞り込み（2026-12-20取得）', '#/kev'],
    ['公開インシデント情報', '公表された被害事例', '#/incidents'],
    ['セキュリティ知識', '基礎から企業担当者向けまで', '#/knowledge'],
    ['セキュリティ企業検索', '専門サービス事業者', '#/companies'],
    ['地域別注意情報', '47都道府県の注意情報', '#/regions'],
    ['ブックマーク', '脅威・対策を保存（このブラウザ内）', '#/bookmarks'],
    ['AIセキュリティ相談', '対策の確認項目の整理補助', '#/ai'],
    ['データソース', '公的情報源と利用条件', '#/sources'],
    ['運用方針', '防御専用と無料運用', '#/about'],
  ];
  for (const [title, text, href] of cards) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '開く');
    link.href = href;
    card.append(el('h3', '', title), el('p', '', text), link);
    grid.append(card);
  }
  page.append(grid);
  root.replaceChildren(page);
}

function categorySearch(title: string, lead: string, items: string[], placeholder: string): void {
  const page = el('section', '');
  page.append(el('h1', '', title), notice(), el('p', '', lead));
  const search = el('input', 'input');
  search.placeholder = placeholder;
  search.setAttribute('aria-label', placeholder);
  const list = el('div', 'card-grid');
  const sources = sourceCards();
  const draw = () => {
    list.replaceChildren();
    const q = search.value.trim();
    for (const item of items.filter((i) => !q || i.includes(q))) {
      const card = el('article', 'card');
      card.append(el('h3', '', item), el('p', '', '公式注意喚起・対策情報：未取得（公式情報で確認）'),
        el('p', 'meta', '出典・公開日時・確認状態：未確認。未確認情報を事実として掲載しません。'));
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する項目がありません。'));
    for (const card of Array.from(sources.children) as HTMLElement[]) {
      card.style.display = !q || (card.textContent ?? '').includes(q) ? '' : 'none';
    }
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list, sources);
  root.replaceChildren(page);
}

type KevRow = [string, string, string, string, string, string, string, string];
interface KevManifest {
  title: string; source: string; sourceUrl: string; feedUrl: string;
  license: string; licenseUrl: string; catalogVersion: string;
  dateReleased: string; fetchedAt: string; count: number;
  dateAddedFrom: string; dateAddedTo: string; note: string; chunks: string[];
}
let kevCache: { manifest: KevManifest; rows: KevRow[] } | null = null;

async function loadKev(): Promise<{ manifest: KevManifest; rows: KevRow[] }> {
  if (kevCache) return kevCache;
  const base = './';
  const manifest = (await (await fetch(`${base}data/kev-manifest.json`)).json()) as KevManifest;
  const parts = await Promise.all(manifest.chunks.map(async (name) =>
    (await (await fetch(`${base}data/${name}`)).json()) as KevRow[]));
  kevCache = { manifest, rows: parts.flat() };
  return kevCache;
}

function renderKev(): void {
  const page = el('section', '');
  page.append(el('h1', '', '悪用が確認された脆弱性（CISA KEV 実データ）'), notice(),
    el('p', '', '米国CISAが「実際に悪用が確認された」と公表した脆弱性の一覧です。防御・修正の優先順位付けのために、CVE ID・ベンダー・製品・脆弱性名・追加日・対応期限・ランサムウェア利用有無・CWEのみを掲載し、攻撃手法の詳細は掲載しません。'));
  const status = el('p', 'meta', '実データを読み込んでいます…');
  page.append(status);
  root.replaceChildren(page);

  loadKev().then(({ manifest, rows }) => {
    const meta = el('div', 'card notice');
    const srcLink = el('a', '', 'CISA公式カタログ'); srcLink.href = manifest.sourceUrl; srcLink.target = '_blank'; srcLink.rel = 'noopener noreferrer';
    const licLink = el('a', '', '利用条件（CC0 1.0）'); licLink.href = manifest.licenseUrl; licLink.target = '_blank'; licLink.rel = 'noopener noreferrer';
    meta.append(
      el('p', '', `出典：${manifest.source}「${manifest.title}」`),
      el('p', 'meta', `取得日：${manifest.fetchedAt}／カタログ版：${manifest.catalogVersion}（公開 ${manifest.dateReleased}）／対象期間（追加日）：${manifest.dateAddedFrom}〜${manifest.dateAddedTo}／収録件数：${rows.length.toLocaleString()}件`),
      el('p', 'meta', `利用条件：${manifest.license}。${manifest.note}`),
    );
    const linkRow = el('p', 'row'); linkRow.append(srcLink, licLink); meta.append(linkRow);

    const today = new Date().toISOString().slice(0, 10);
    const stats: Array<[string, string]> = [
      [rows.length.toLocaleString(), '収録件数（悪用確認済み）'],
      [rows.filter((r) => r[6] === 'Known').length.toLocaleString(), 'ランサムウェア利用が確認された件数'],
      [String(new Set(rows.map((r) => r[1])).size), 'ベンダー数'],
      [rows.filter((r) => r[5] < today).length.toLocaleString(), '米連邦機関向け期限を過ぎた件数'],
    ];
    const statGrid = el('div', 'card-grid');
    for (const [value, label] of stats) {
      const card = el('article', 'card stat-card');
      card.append(el('p', 'stat-value', value), el('p', 'stat-label', label));
      statGrid.append(card);
    }

    const topOf = (key: (r: KevRow) => string[]) => {
      const counts = new Map<string, number>();
      for (const r of rows) for (const k of key(r)) if (k) counts.set(k, (counts.get(k) ?? 0) + 1);
      return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);
    };
    const ranking = (title: string, entries: Array<[string, number]>) => {
      const card = el('article', 'card');
      card.append(el('h3', '', title));
      const list = el('ol', 'rank-list');
      for (const [name, count] of entries) list.append(el('li', '', `${name}：${count.toLocaleString()}件`));
      card.append(list);
      return card;
    };
    const rankGrid = el('div', 'card-grid');
    rankGrid.append(
      ranking('ベンダー別 件数 上位10', topOf((r) => [r[1]])),
      ranking('CWE（脆弱性の種類）別 件数 上位10', topOf((r) => r[7].split(',').map((x) => x.trim()))),
      ranking('追加年別 件数', [...new Map(rows.map((r) => [r[4].slice(0, 4), 0])).keys()].sort()
        .map((y) => [y, rows.filter((r) => r[4].startsWith(y)).length] as [string, number])),
    );

    const controls = el('div', 'controls');
    const search = el('input', 'input');
    search.placeholder = 'CVE ID・ベンダー・製品・脆弱性名・CWEで検索（例：CVE-2024 / Microsoft / CWE-79）';
    search.setAttribute('aria-label', 'KEV検索');
    const vendorSel = el('select', 'input'); vendorSel.setAttribute('aria-label', 'ベンダーで絞り込み');
    const allV = el('option', '', 'ベンダー：すべて'); allV.value = ''; vendorSel.append(allV);
    for (const v of [...new Set(rows.map((r) => r[1]))].sort()) {
      const o = el('option', '', v); o.value = v; vendorSel.append(o);
    }
    const ransomSel = el('select', 'input'); ransomSel.setAttribute('aria-label', 'ランサムウェア利用で絞り込み');
    for (const [v, label] of [['', 'ランサムウェア利用：すべて'], ['Known', '確認あり（Known）'], ['Unknown', '不明（Unknown）']] as const) {
      const o = el('option', '', label); o.value = v; ransomSel.append(o);
    }
    const yearSel = el('select', 'input'); yearSel.setAttribute('aria-label', '追加年で絞り込み');
    const allY = el('option', '', '追加年：すべて'); allY.value = ''; yearSel.append(allY);
    for (const y of [...new Set(rows.map((r) => r[4].slice(0, 4)))].sort().reverse()) {
      const o = el('option', '', y); o.value = y; yearSel.append(o);
    }
    const sortSel = el('select', 'input'); sortSel.setAttribute('aria-label', '並び順');
    for (const [v, label] of [['added', '追加日の新しい順'], ['due', '対応期限の早い順'], ['vendor', 'ベンダー名順']] as const) {
      const o = el('option', '', label); o.value = v; sortSel.append(o);
    }
    controls.append(search, vendorSel, ransomSel, yearSel, sortSel);

    const countLine = el('p', 'meta', '');
    const tableWrap = el('div', 'table-wrap');
    const pager = el('div', 'row');
    const prev = el('button', 'button secondary', '前へ'); prev.type = 'button';
    const next = el('button', 'button secondary', '次へ'); next.type = 'button';
    const pageLine = el('span', 'meta', '');
    pager.append(prev, pageLine, next);
    let pageNo = 0;
    const PAGE = 50;

    const filtered = (): KevRow[] => {
      const q = search.value.trim().toLowerCase();
      const out = rows.filter((r) =>
        (!q || r.join(' ').toLowerCase().includes(q)) &&
        (!vendorSel.value || r[1] === vendorSel.value) &&
        (!ransomSel.value || r[6] === ransomSel.value) &&
        (!yearSel.value || r[4].startsWith(yearSel.value)));
      if (sortSel.value === 'due') out.sort((a, b) => a[5].localeCompare(b[5]));
      else if (sortSel.value === 'vendor') out.sort((a, b) => a[1].localeCompare(b[1]) || b[4].localeCompare(a[4]));
      else out.sort((a, b) => b[4].localeCompare(a[4]) || a[0].localeCompare(b[0]));
      return out;
    };

    const draw = () => {
      const list = filtered();
      const pages = Math.max(1, Math.ceil(list.length / PAGE));
      pageNo = Math.min(pageNo, pages - 1);
      countLine.textContent = `該当 ${list.length.toLocaleString()}件（全${rows.length.toLocaleString()}件中）`;
      pageLine.textContent = `${pageNo + 1} / ${pages} ページ`;
      prev.disabled = pageNo === 0; next.disabled = pageNo >= pages - 1;
      const table = el('table', 'data-table');
      const head = el('tr', '');
      for (const h of ['CVE ID', 'ベンダー', '製品', '脆弱性名', '追加日', '対応期限（米連邦機関向け）', 'ランサムウェア利用', 'CWE']) {
        head.append(el('th', '', h));
      }
      const thead = el('thead', ''); thead.append(head); table.append(thead);
      const tbody = el('tbody', '');
      for (const r of list.slice(pageNo * PAGE, pageNo * PAGE + PAGE)) {
        const tr = el('tr', '');
        const cveCell = el('td', '');
        const cveLink = el('a', '', r[0]);
        cveLink.href = `https://nvd.nist.gov/vuln/detail/${r[0]}`;
        cveLink.target = '_blank'; cveLink.rel = 'noopener noreferrer';
        cveCell.append(cveLink); tr.append(cveCell);
        tr.append(el('td', '', r[1]), el('td', '', r[2]), el('td', '', r[3]),
          el('td', '', r[4]), el('td', '', r[5]),
          el('td', '', r[6] === 'Known' ? '確認あり' : '不明'),
          el('td', '', r[7] || '未記載'));
        tbody.append(tr);
      }
      if (!list.length) {
        const tr = el('tr', ''); const td = el('td', '', '該当する脆弱性がありません。検索条件を変えてください。');
        td.colSpan = 8; tr.append(td); tbody.append(tr);
      }
      table.append(tbody);
      tableWrap.replaceChildren(table);
    };
    for (const ctrl of [search, vendorSel, ransomSel, yearSel, sortSel]) {
      ctrl.addEventListener('input', () => { pageNo = 0; draw(); });
      ctrl.addEventListener('change', () => { pageNo = 0; draw(); });
    }
    prev.addEventListener('click', () => { pageNo -= 1; draw(); });
    next.addEventListener('click', () => { pageNo += 1; draw(); });
    draw();

    status.remove();
    page.append(meta, statGrid, rankGrid, el('h2', '', '一覧・検索'), controls, countLine, tableWrap, pager,
      el('p', 'meta', '日本の国内向け脆弱性情報はJVN、注意喚起はIPA・JPCERT/CCの公式ページで確認してください（利用条件が確認できない情報は取り込まず、公式リンクのみ掲載しています）。'));
  }).catch(() => {
    status.textContent = '実データの読み込みに失敗しました（未取得）。時間をおいて再読み込みしてください。';
  });
}


function renderRegions(): void {
  const page = el('section', '');
  page.append(el('h1', '', '地域別セキュリティ注意情報'), notice(),
    el('p', '', '個人や被害組織の所在地、未公表の被害情報、攻撃対象の特定につながる情報は公開しません。'));
  const search = el('input', 'input');
  search.placeholder = '都道府県名で検索';
  search.setAttribute('aria-label', '都道府県名で検索');
  const list = el('div', 'card-grid');
  const draw = () => {
    list.replaceChildren();
    for (const pref of PREFECTURES.filter((p) => p.includes(search.value.trim()))) {
      const card = el('article', 'card');
      card.append(el('h3', '', pref), el('p', '', '地域別注意情報：未取得（公式注意喚起で確認）'));
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する都道府県がありません。'));
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list);
  root.replaceChildren(page);
}

function renderBookmarks(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'ブックマーク・調査メモ'), notice(),
    el('p', '', 'ブックマークはこのブラウザ内にのみ保存されます。認証情報は登録しないでください。'));
  const key = 'japan-cyber-intelligence:bookmarks';
  let items = loadBookmarks();
  const card = el('div', 'card');
  const draw = () => {
    card.replaceChildren();
    if (!items.length) card.append(el('p', '', 'ブックマークはまだありません。'));
    for (const item of items) {
      const row = el('div', 'row task-row');
      const del = el('button', 'button secondary', '削除');
      del.type = 'button';
      del.addEventListener('click', () => {
        if (!window.confirm(`「${item.title}」を削除しますか？`)) return;
        items = items.filter((x) => x !== item);
        localStorage.setItem(key, JSON.stringify(items));
        draw();
      });
      row.append(el('span', '', `${item.title}／種類：${item.kind}／メモ：${item.note || '未入力'}`), del);
      card.append(row);
    }
  };
  draw();
  const form = el('form', 'form');
  const title = el('input', 'input'); title.required = true; title.placeholder = '脅威・対策の名称';
  const kind = el('select', 'input');
  for (const k of ['脅威', '脆弱性', 'インシデント', '対策知識', '事業者', 'その他']) {
    const opt = el('option', '', k); opt.value = k; kind.append(opt);
  }
  const note = el('input', 'input'); note.placeholder = 'メモ・公式URL';
  const add = el('button', 'button', '保存する'); add.type = 'submit';
  form.append(title, kind, note, add);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    items.unshift({ title: title.value.trim(), kind: kind.value, note: note.value.trim() });
    localStorage.setItem(key, JSON.stringify(items));
    draw();
    form.reset();
  });
  page.append(card, form);
  root.replaceChildren(page);
}

function renderAi(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'AIセキュリティ相談'), notice(),
    el('p', '', 'AIの推測を公式発表や確定情報と混同しません。回答には根拠となる公式情報へのリンクを付けることを目指します。'));
  const form = el('form', 'form');
  const input = el('input', 'input');
  input.required = true;
  input.placeholder = '相談を入力（例：中小企業が最初に実施すべき対策は？）';
  input.setAttribute('aria-label', 'セキュリティの相談');
  const button = el('button', 'button', '案内文を作成'); button.type = 'submit';
  const result = el('div', 'card');
  result.append(el('p', '', '相談を入力すると、確認項目の整理と、ブラウザ版AIへ貼り付けるための指示文を作成します。'));
  form.append(input, button);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const q = input.value.trim();
    result.replaceChildren(
      el('h3', '', '確認項目の整理（AI参考・未確認）'),
      el('p', '', `相談内容：${q}`),
      el('p', '', '確認すること：対象の脅威・製品、公式注意喚起の出典と公開日時、影響範囲、修正・回避策の有無、相談先の公的機関。'),
      el('p', 'meta', '以下の指示文をブラウザ版AIに貼り付けると、対策整理の補助に使えます。攻撃手法の実行支援はさせないでください。'),
      el('p', '', `次のサイバーセキュリティに関する相談について、防御・予防・対応の観点で確認項目と対策の整理だけを行ってください。出典のない情報を生成せず、攻撃手法の実行支援は行わないでください。相談：${q}`),
    );
  });
  page.append(form, result);
  root.replaceChildren(page);
}

function renderSources(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'データソース・更新状況'), notice(),
    el('p', '', 'CISA KEV（CC0 1.0）は実データとして取り込み済みです。IPA、JPCERT/CC、JVN、警察庁は利用条件が確認できる範囲で扱い、確認できないものは公式リンクのみ掲載します。無断スクレイピングはしません。'),
    sourceCards());
  root.replaceChildren(page);
}

function renderAbout(): void {
  const page = el('section', '');
  page.append(el('h1', '', '運用方針'),
    el('p', 'lead', '開発・運用は完全無料です。有料API・従量課金・自動アップグレード・自動チャージは禁止し、無料枠を超えた場合は処理を停止します。'),
    el('p', '', '不正アクセス行為や攻撃対象の探索・侵入・攻撃の自動化は行いません。個人情報・認証情報を収集しません。'),
    el('p', '', '重要インフラの脆弱性や機密情報を公開しません。脆弱性情報は防御目的の概要・修正情報を中心に扱います。'));
  root.replaceChildren(page);
}

function route(): void {
  const hash = location.hash;
  if (hash.startsWith('#/threats')) categorySearch('サイバー脅威情報', '脅威情報には必ず出典を付け、確認済み情報と未確認情報を区別します。', THREATS, '脅威で検索（例：フィッシング）');
  else if (hash.startsWith('#/kev')) renderKev();
  else if (hash.startsWith('#/vulns')) categorySearch('脆弱性データベース', 'CVSSだけで危険度を判断せず、悪用状況や影響範囲も考慮します。', VULNS, '脆弱性で検索（例：CVE）');
  else if (hash.startsWith('#/incidents')) categorySearch('公開インシデント情報', '未確認情報を事実として掲載せず、被害者の個人情報は掲載しません。', INCIDENTS, 'インシデントで検索（例：漏えい）');
  else if (hash.startsWith('#/knowledge')) categorySearch('セキュリティ知識', '初心者向けから企業の担当者向けまで、レベル別に整理します。', KNOWLEDGE, '知識で検索（例：パスワード）');
  else if (hash.startsWith('#/companies')) categorySearch('セキュリティ企業検索', '掲載情報は公式情報を優先し、広告と通常掲載を区別します。', COMPANIES, '事業者で検索（例：診断）');
  else if (hash.startsWith('#/regions')) renderRegions();
  else if (hash.startsWith('#/bookmarks')) renderBookmarks();
  else if (hash.startsWith('#/ai')) renderAi();
  else if (hash.startsWith('#/sources')) renderSources();
  else if (hash.startsWith('#/about')) renderAbout();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
