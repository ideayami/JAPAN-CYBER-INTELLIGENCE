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
    el('p', '', 'IPA、JPCERT/CC、JVN、警察庁などの公開情報を優先して調査します。利用条件を確認し、無断スクレイピングはしません。'),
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
