import './style.css';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('#app が見つかりません');

const PREFECTURES = ['北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県'];
interface CategoryItem { name: string; summary: string; sourceName: string; sourceUrl: string }
const IPA10 = { sourceName: 'IPA「情報セキュリティ10大脅威 2025」', sourceUrl: 'https://www.ipa.go.jp/security/10threats/10threats2025.html' };
const IPA_SME = { sourceName: 'IPA「中小企業の情報セキュリティ対策ガイドライン」', sourceUrl: 'https://www.ipa.go.jp/security/guide/sme/about.html' };
const JPCERT_AT = { sourceName: 'JPCERT/CC 注意喚起', sourceUrl: 'https://www.jpcert.or.jp/at/' };
const NPA = { sourceName: '警察庁 サイバー警察局', sourceUrl: 'https://www.npa.go.jp/bureau/cyber/' };
const THREATS: CategoryItem[] = [
  { name: 'ランサムウェア', summary: 'データを暗号化して復旧と引き換えに金銭を要求する攻撃。IPAの10大脅威2025でも組織向け脅威として取り上げられています。対策はバックアップの取得・保管、OSやソフトウェアの更新、不審な添付ファイルを開かないことです。', ...IPA10 },
  { name: 'フィッシング', summary: '実在する組織を装ったメールやSMSで偽サイトへ誘導し、ID・パスワードやカード情報を盗む手口。警察庁とフィッシング対策協議会が注意喚起と対策を公開しています。リンクからではなく公式アプリ・ブックマークから開くことが基本です。', sourceName: '警察庁「フィッシング対策」', sourceUrl: 'https://www.npa.go.jp/bureau/cyber/countermeasures/phishing.html' },
  { name: 'マルウェア', summary: 'ウイルスやトロイの木馬など、悪意のあるソフトウェアの総称。IPAはEmotet等のマルウェア関連情報と対策を公開しています。対策ソフトの更新と不審なファイルを実行しないことが基本です。', sourceName: 'IPA 情報セキュリティ', sourceUrl: 'https://www.ipa.go.jp/security/' },
  { name: '不正アクセス', summary: '他人のID・パスワードを悪用するなどして、正当な権限なくシステムに侵入する行為。不正アクセス禁止法で禁止されており、警察庁が相談・通報窓口を公開しています。パスワードの使い回しを避け、多要素認証を設定してください。', ...NPA },
  { name: 'DDoS攻撃', summary: '多数の機器から大量の通信を送り、Webサイトやサービスを利用不能にする攻撃。IPAの10大脅威でも取り上げられています。事業者は通信事業者やCDN等の緩和策を事前に検討してください。', ...IPA10 },
  { name: '情報漏えい', summary: '個人情報や営業秘密が外部に流出すること。個人情報の漏えい等が発生した場合は、個人情報保護委員会への報告や本人通知が必要になる場合があります。手続きは委員会の公式ページで確認してください。', sourceName: '個人情報保護委員会「漏えい等の対応とお役立ち資料」', sourceUrl: 'https://www.ppc.go.jp/personalinfo/legal/leakAction/' },
  { name: 'アカウント乗っ取り', summary: '盗まれた認証情報でSNSやメール等のアカウントを不正に操作される被害。対策は長く複雑なパスワード、使い回しの禁止、多要素認証、ログイン履歴の確認です。', ...IPA_SME },
  { name: 'サプライチェーン攻撃', summary: '取引先や委託先、利用ソフトウェアを経由して標的組織に侵入する攻撃。IPAの10大脅威2025で組織向け脅威として取り上げられています。委託先のセキュリティ確認とソフトウェア更新が重要です。', ...IPA10 },
  { name: '標的型攻撃', summary: '特定の組織や個人を狙い、業務を装ったメール等でマルウェアに感染させる攻撃。IPAの10大脅威でも取り上げられています。添付ファイルやリンクの確認、送信元ドメインの確認が基本対策です。', ...IPA10 },
  { name: '詐欺サイト', summary: '実在の店舗や金融機関を装い、商品代金や個人情報をだまし取る偽サイト。フィッシング対策協議会が手口と対策を公開しています。URLのドメイン確認と、極端な値引きへの警戒が重要です。', sourceName: 'フィッシング対策協議会', sourceUrl: 'https://www.antiphishing.jp/' },
];
const VULNS: CategoryItem[] = [
  { name: 'CVE検索', summary: 'CVEは脆弱性に付けられる共通の識別番号です。番号が分かれば、NVDやJVNで詳細と修正情報を横断的に確認できます。本サイトのKEV実データ画面でもCVE IDで検索できます。', sourceName: 'CVE Program（公式）', sourceUrl: 'https://www.cve.org/' },
  { name: 'CVSSスコア', summary: 'CVSSは脆弱性の深刻度を0〜10で表す共通評価基準で、FIRSTが仕様を公開しています。スコアだけで判断せず、実際に悪用されているか（KEV収録の有無）や自組織の利用環境も合わせて優先順位を決めてください。', sourceName: 'FIRST CVSS', sourceUrl: 'https://www.first.org/cvss/' },
  { name: '影響製品・バージョン', summary: '脆弱性の影響を受ける製品とバージョンは、JVNの脆弱性レポートやベンダーの公式発表で確認できます。自分の利用バージョンが該当するかを確認することが修正の第一歩です。', sourceName: 'JVN（Japan Vulnerability Notes）', sourceUrl: 'https://jvn.jp/' },
  { name: '修正プログラム', summary: '脆弱性を直すためのベンダー提供の更新プログラムです。IPAは脆弱性対策情報を公開し、速やかな適用を呼びかけています。自動更新を有効にし、再起動が必要な更新は計画的に実施してください。', sourceName: 'IPA 脆弱性対策情報', sourceUrl: 'https://www.ipa.go.jp/security/vuln/' },
  { name: '回避策', summary: '修正プログラムが提供されるまでの間、設定変更や機能停止などで影響を避ける方法です。JPCERT/CCの注意喚起やベンダー発表に回避策が示される場合があるため、公式情報を確認してください。', ...JPCERT_AT },
  { name: 'ベンダー公式情報', summary: '製品ごとの脆弱性情報と修正状況は、開発元（ベンダー）の公式発表が一次情報です。JVNから各ベンダーの発表へたどることができます。非公式な情報だけで判断しないでください。', sourceName: 'JVN（Japan Vulnerability Notes）', sourceUrl: 'https://jvn.jp/' },
  { name: '重要な脆弱性の通知', summary: '緊急性の高い脆弱性はJPCERT/CCが注意喚起として公開し、実際に悪用が確認されたものはCISA KEVに収録されます。本サイトのKEV実データ画面で検索できます。', ...JPCERT_AT },
];
const INCIDENTS: CategoryItem[] = [
  { name: '企業の情報漏えい', summary: '企業から個人情報等が流出した事案。個人情報保護委員会は漏えい等発生時の報告・通知の手続きと資料を公開しています。個別事案は当該企業の公式発表で確認してください。', sourceName: '個人情報保護委員会「漏えい等の対応とお役立ち資料」', sourceUrl: 'https://www.ppc.go.jp/personalinfo/legal/leakAction/' },
  { name: 'ランサムウェア被害', summary: '暗号化や情報窃取を伴う被害が国内でも公表されています。警察庁は相談・通報窓口を公開しており、被害時は警察への相談と、IPA・JPCERT/CCへの情報提供が案内されています。身代金の支払いは推奨されていません。', sourceName: '警察庁「サイバー事案に関する相談・通報窓口」', sourceUrl: 'https://www.npa.go.jp/bureau/cyber/soudan.html' },
  { name: '不正アクセス事案', summary: '権限のない侵入が公表された事案。不正アクセスは法律で禁止され、警察庁が対策と相談窓口を公開しています。個別事案の内容は発表元の公式情報で確認してください。', ...NPA },
  { name: 'サービス停止', summary: '攻撃や障害によりWebサービス等が停止した事案。原因や復旧見込みは運営事業者の公式発表が一次情報です。JPCERT/CCは重大な事案について注意喚起を公開する場合があります。', ...JPCERT_AT },
  { name: '個人情報流出', summary: '氏名・連絡先等の個人情報が外部に出た事案。事業者は個人情報保護委員会への報告や本人通知が必要になる場合があります。手続きの詳細は委員会の公式ページで確認してください。', sourceName: '個人情報保護委員会「漏えい等の対応とお役立ち資料」', sourceUrl: 'https://www.ppc.go.jp/personalinfo/legal/leakAction/' },
  { name: 'サプライチェーン被害', summary: '取引先経由の侵入で業務停止等に至った事案が公表されています。IPAはサプライチェーン全体の対策の重要性を10大脅威等で発信しています。', ...IPA10 },
  { name: '自治体・教育機関の被害', summary: '自治体や学校等でもランサムウェア等の被害が公表されています。国家サイバー統括室が政府機関等の対策方針を公開しており、個別事案は各機関の公式発表で確認してください。', sourceName: '国家サイバー統括室', sourceUrl: 'https://www.cyber.go.jp/' },
];
const KNOWLEDGE: CategoryItem[] = [
  { name: 'セキュリティの基礎知識', summary: 'IPAが個人・組織向けの対策情報と相談窓口を公開しています。まずはOS・ソフトの更新、対策ソフト、パスワード管理、バックアップの4つが基本です。', sourceName: 'IPA 情報セキュリティ', sourceUrl: 'https://www.ipa.go.jp/security/' },
  { name: 'パスワード管理', summary: '長く複雑で、サービスごとに異なるパスワードを使うことが基本です。IPAの中小企業向けガイドラインでもアカウント管理が対策項目として示されています。パスワードマネージャーの利用も有効です。', ...IPA_SME },
  { name: '多要素認証', summary: 'パスワードに加えて、認証アプリや生体認証など別の要素で本人確認する方法です。パスワードが漏れても不正ログインを防ぎやすくなります。対応サービスでは有効化してください。', ...IPA_SME },
  { name: 'フィッシング対策', summary: 'メールやSMSのリンクからログイン情報を入力しないことが基本です。警察庁とフィッシング対策協議会が手口と見分け方を公開しています。', sourceName: '警察庁「フィッシング対策」', sourceUrl: 'https://www.npa.go.jp/bureau/cyber/countermeasures/phishing.html' },
  { name: 'ランサムウェア対策', summary: 'バックアップをネットワークから切り離して保管すること、更新の適用、不審な添付ファイルを開かないことが柱です。IPAの10大脅威でも対策が示されています。', ...IPA10 },
  { name: 'データバックアップ', summary: '重要なデータは定期的にコピーを取り、復元できるか確認することが重要です。ランサムウェア対策として、常時接続されていない媒体への保管が推奨されています。', ...IPA_SME },
  { name: 'クラウドセキュリティ', summary: 'クラウド利用時は、アクセス権限の最小化、多要素認証、共有設定の確認が重要です。デジタル庁は政府情報システムのセキュリティ方針を公開しています。', sourceName: 'デジタル庁「サイバーセキュリティ」', sourceUrl: 'https://www.digital.go.jp/policies/security' },
  { name: 'アカウント保護', summary: '不要なアカウントの削除、権限の見直し、ログイン通知の有効化が基本です。IPAのガイドラインでもアカウント管理が対策として示されています。', ...IPA_SME },
  { name: 'インシデント対応', summary: '被害が疑われる場合は、ネットワークからの切り離し、証拠の保全、関係機関への相談が初動です。JPCERT/CCはインシデント対応の考え方と依頼・相談の窓口を公開しています。', sourceName: 'JPCERT/CC「インシデント対応とは」', sourceUrl: 'https://www.jpcert.or.jp/ir/' },
];
const COMPANIES: CategoryItem[] = [
  { name: 'セキュリティ企業', summary: 'セキュリティ製品やサービスを提供する事業者の総称です。選定時は提供範囲、実績、サポート体制を公式情報で確認してください。本サイトでは根拠のないランキングは行いません。', ...IPA_SME },
  { name: 'セキュリティコンサルティング', summary: '対策方針の策定やリスク評価を支援するサービスです。IPAは中小企業向けに、対策の進め方を示すガイドラインを公開しており、相談前の整理に使えます。', ...IPA_SME },
  { name: 'SOCサービス', summary: 'Security Operations Centerの略で、ログや通信を監視して異常を検知・通知する運用サービスです。監視範囲、通知方法、対応時間は事業者ごとに異なるため契約前に確認してください。', ...JPCERT_AT },
  { name: 'CSIRT支援', summary: 'CSIRTは組織内のインシデント対応チームです。JPCERT/CCは国内CSIRTの連携やインシデント対応に関する情報を公開しています。', sourceName: 'JPCERT/CC', sourceUrl: 'https://www.jpcert.or.jp/' },
  { name: '脆弱性診断事業者', summary: 'システムの脆弱性を点検するサービスです。診断は自組織が管理する対象に対して、契約と許可の範囲内でのみ実施してください。他者システムへの無許可診断は行ってはいけません。', sourceName: 'IPA 脆弱性対策情報', sourceUrl: 'https://www.ipa.go.jp/security/vuln/' },
  { name: 'セキュリティ教育事業者', summary: '従業員向け研修やeラーニングを提供する事業者です。IPAは組織向けの教育・啓発に関する資料を公開しており、研修内容の参考になります。', sourceName: 'IPA 情報セキュリティ関連ガイド', sourceUrl: 'https://www.ipa.go.jp/security/guide/' },
  { name: 'インシデント対応支援', summary: '被害発生時の調査・復旧を支援するサービスです。公的窓口としてJPCERT/CCの相談・情報提供や、警察庁の相談・通報窓口も利用できます。', sourceName: 'JPCERT/CC「インシデント対応とは」', sourceUrl: 'https://www.jpcert.or.jp/ir/' },
];

const SOURCES = [
  { name: 'CISA KEV（悪用確認済み脆弱性）', url: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog', note: '米国CISAが公開する、実際に悪用が確認された脆弱性1,861件（2026-12-20取得、CC0 1.0）。検索・絞り込みは「KEV実データ」画面で利用できます。' },
  { name: 'FIRST EPSS（悪用予測スコア）', url: 'https://www.first.org/epss/', note: '今後30日間に悪用される確率の推定値。KEV収録CVE 1,861件分を取り込み済み（2026-12-22取得・スコア日2026-12-21、無料利用可・出典表示）。「実データ」画面で確認できます。' },
  { name: 'MITRE CWE（弱点カタログ）', url: 'https://cwe.mitre.org/', note: '脆弱性の種類（弱点）985件を取り込み済み（2026-12-20取得、CWE Terms of Use）。「実データ」画面で検索できます。' },
  { name: 'Wikidata（国内セキュリティ企業・登録分）', url: 'https://www.wikidata.org/', note: '業種と所在国が登録されている国内企業のみの抽出（CC0 1.0）。網羅的な事業者一覧ではありません。' },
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
        <a href="#/data">実データ</a>
        <a href="#/radar">リスクレーダー</a>
        <a href="#/map">脅威マップ</a>
        <a href="#/check">自己診断</a>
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
    ['実データ（EPSS・CWE・企業）', '悪用予測スコア1,861件、弱点カタログ985件、国内企業（登録分）', '#/data'],
    ['リスクレーダー', 'KEV・EPSS実データから直近の悪用確認動向を集計', '#/radar'],
    ['脅威マップ', '脅威の種類×対象×主な対策の全体像', '#/map'],
    ['セキュリティ自己診断', 'IPA等の公式対策に基づく確認チェック（ブラウザ内のみ）', '#/check'],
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

function categorySearch(title: string, lead: string, items: CategoryItem[], placeholder: string): void {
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
    for (const item of items.filter((i) => !q || i.name.includes(q) || i.summary.includes(q))) {
      const card = el('article', 'card');
      const link = el('a', 'button secondary', '出典（公式ページ）を開く');
      link.href = item.sourceUrl; link.target = '_blank'; link.rel = 'noopener noreferrer';
      card.append(el('h3', '', item.name), el('p', '', item.summary),
        el('p', 'meta', `出典：${item.sourceName}／確認日：2026-12-20／確認状態：公式情報で確認`),
        link);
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
    const csvBtn = el('button', 'button secondary', '絞り込み結果をCSVで保存'); csvBtn.type = 'button';
    controls.append(search, vendorSel, ransomSel, yearSel, sortSel, csvBtn);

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
    csvBtn.addEventListener('click', () => {
      const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
      const lines = [
        `# 出典：${manifest.source}「${manifest.title}」（${manifest.sourceUrl}）`,
        `# 取得日：${manifest.fetchedAt}／カタログ版：${manifest.catalogVersion}／利用条件：${manifest.license}`,
        '# 対応期限は米連邦機関向けです。ランサムウェア利用は確認あり（Known）／不明（Unknown）の区別です。',
        ['CVE ID', 'ベンダー', '製品', '脆弱性名', '追加日', '対応期限（米連邦機関向け）', 'ランサムウェア利用', 'CWE'].map(esc).join(','),
        ...filtered().map((r) => r.map(esc).join(',')),
      ];
      const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
      const a = el('a', '');
      a.href = URL.createObjectURL(blob);
      a.download = 'cisa-kev-filtered.csv';
      a.click();
      URL.revokeObjectURL(a.href);
    });
    draw();

    status.remove();
    page.append(meta, statGrid, rankGrid, el('h2', '', '一覧・検索'), controls, countLine, tableWrap, pager,
      el('p', 'meta', '日本の国内向け脆弱性情報はJVN、注意喚起はIPA・JPCERT/CCの公式ページで確認してください（利用条件が確認できない情報は取り込まず、公式リンクのみ掲載しています）。'));
  }).catch(() => {
    status.textContent = '実データの読み込みに失敗しました（未取得）。時間をおいて再読み込みしてください。';
  });
}


interface ExtraDataset {
  id: string; title: string; source: string; sourceUrl: string;
  license: string; licenseUrl: string; count: number; file: string; note: string;
  fetchedAt?: string;
  modelVersion?: string; scoreDate?: string; catalogVersion?: string; catalogDate?: string;
  copyright?: string; licenseText?: string;
}
interface ExtraManifest {
  fetchedAt: string; datasets: ExtraDataset[];
  notLoaded: Array<{ name: string; reason: string; sourceUrl: string }>;
}
type EpssRow = [string, number, number];
type CweRow = [string, string, string, string, number];
type CompanyRow = [string, string, string, string];

function renderData(): void {
  const page = el('section', '');
  page.append(el('h1', '', '実データ（EPSS・CWE・国内企業）'), notice(),
    el('p', '', '利用条件を確認できた公開データのみを取り込んでいます。EPSSは悪用確率の推定値（予測）であり確定情報ではありません。攻撃手法の詳細は掲載しません。'));
  const status = el('p', 'meta', '実データを読み込んでいます…');
  page.append(status);
  root.replaceChildren(page);

  (async () => {
    const base = './';
    const [manifest, epss, cwe, companies, kev] = await Promise.all([
      (await fetch(`${base}data/extra-manifest.json`)).json() as Promise<ExtraManifest>,
      (await fetch(`${base}data/epss-kev.json`)).json() as Promise<EpssRow[]>,
      (await fetch(`${base}data/cwe.json`)).json() as Promise<CweRow[]>,
      (await fetch(`${base}data/companies-wikidata.json`)).json() as Promise<CompanyRow[]>,
      loadKev(),
    ]);
    const kevById = new Map(kev.rows.map((r) => [r[0], r]));
    status.remove();

    for (const ds of manifest.datasets) {
      const meta = el('div', 'card notice');
      const src = el('a', '', '出典ページ'); src.href = ds.sourceUrl; src.target = '_blank'; src.rel = 'noopener noreferrer';
      const lic = el('a', '', '利用条件'); lic.href = ds.licenseUrl; lic.target = '_blank'; lic.rel = 'noopener noreferrer';
      const extra = [
        ds.modelVersion ? `モデル版：${ds.modelVersion}` : '',
        ds.scoreDate ? `スコア日：${ds.scoreDate}` : '',
        ds.catalogVersion ? `カタログ版：${ds.catalogVersion}（${ds.catalogDate}）` : '',
      ].filter(Boolean).join('／');
      meta.append(
        el('h3', '', ds.title),
        el('p', 'meta', `出典：${ds.source}／取得日：${ds.fetchedAt ?? manifest.fetchedAt}／収録件数：${ds.count.toLocaleString()}件${extra ? `／${extra}` : ''}`),
        el('p', 'meta', `利用条件：${ds.license}。${ds.note}`),
      );
      if (ds.copyright) meta.append(el('p', 'meta', ds.copyright), el('p', 'meta', ds.licenseText ?? ''));
      const linkRow = el('p', 'row'); linkRow.append(src, lic); meta.append(linkRow);
      page.append(meta);
    }

    // EPSS付きKEV（修正優先順位の参考）
    page.append(el('h2', '', '悪用予測スコア（EPSS）付き 悪用確認済み脆弱性'));
    const stats = el('div', 'card-grid');
    for (const [value, label] of [
      [epss.length.toLocaleString(), 'EPSS収録件数（KEV収録CVE分）'],
      [epss.filter((r) => r[1] >= 0.5).length.toLocaleString(), 'EPSS 0.5以上（推定）'],
      [epss.filter((r) => r[1] >= 0.1).length.toLocaleString(), 'EPSS 0.1以上（推定）'],
      [cwe.length.toLocaleString(), 'CWE弱点カタログ件数'],
    ] as Array<[string, string]>) {
      const card = el('article', 'card stat-card');
      card.append(el('p', 'stat-value', value), el('p', 'stat-label', label));
      stats.append(card);
    }
    page.append(stats);

    const search = el('input', 'input');
    search.placeholder = 'CVE ID・ベンダー・製品で検索';
    search.setAttribute('aria-label', 'EPSS検索');
    const minSel = el('select', 'input'); minSel.setAttribute('aria-label', 'EPSS下限');
    for (const [v, label] of [['0', 'EPSS：すべて'], ['0.1', 'EPSS 0.1以上'], ['0.5', 'EPSS 0.5以上'], ['0.9', 'EPSS 0.9以上']] as const) {
      const o = el('option', '', label); o.value = v; minSel.append(o);
    }
    const controls = el('div', 'controls'); controls.append(search, minSel);
    const countLine = el('p', 'meta', '');
    const tableWrap = el('div', 'table-wrap');
    const pager = el('div', 'row');
    const prev = el('button', 'button secondary', '前へ'); prev.type = 'button';
    const next = el('button', 'button secondary', '次へ'); next.type = 'button';
    const pageLine = el('span', 'meta', '');
    pager.append(prev, pageLine, next);
    let pageNo = 0;
    const PAGE = 50;
    const draw = () => {
      const q = search.value.trim().toLowerCase();
      const min = Number(minSel.value);
      const list = epss.filter((r) => r[1] >= min &&
        (!q || `${r[0]} ${(kevById.get(r[0]) ?? []).join(' ')}`.toLowerCase().includes(q)))
        .sort((a, b) => b[1] - a[1] || b[2] - a[2]);
      const pages = Math.max(1, Math.ceil(list.length / PAGE));
      pageNo = Math.min(pageNo, pages - 1);
      countLine.textContent = `該当 ${list.length.toLocaleString()}件（EPSSの高い順。推定値であり悪用の確定情報ではありません）`;
      pageLine.textContent = `${pageNo + 1} / ${pages} ページ`;
      prev.disabled = pageNo === 0; next.disabled = pageNo >= pages - 1;
      const table = el('table', 'data-table');
      const head = el('tr', '');
      for (const h of ['CVE ID', 'ベンダー', '製品', 'EPSS（推定）', 'パーセンタイル', 'KEV追加日', 'ランサムウェア利用']) head.append(el('th', '', h));
      const thead = el('thead', ''); thead.append(head); table.append(thead);
      const tbody = el('tbody', '');
      for (const r of list.slice(pageNo * PAGE, pageNo * PAGE + PAGE)) {
        const k = kevById.get(r[0]);
        const tr = el('tr', '');
        const cell = el('td', '');
        const link = el('a', '', r[0]);
        link.href = `https://nvd.nist.gov/vuln/detail/${r[0]}`;
        link.target = '_blank'; link.rel = 'noopener noreferrer';
        cell.append(link); tr.append(cell);
        tr.append(el('td', '', k?.[1] ?? 'データなし'), el('td', '', k?.[2] ?? 'データなし'),
          el('td', '', r[1].toFixed(5)), el('td', '', r[2].toFixed(5)),
          el('td', '', k?.[4] ?? 'データなし'),
          el('td', '', k ? (k[6] === 'Known' ? '確認あり' : '不明') : 'データなし'));
        tbody.append(tr);
      }
      if (!list.length) {
        const tr = el('tr', ''); const td = el('td', '', '該当する脆弱性がありません。');
        td.colSpan = 7; tr.append(td); tbody.append(tr);
      }
      table.append(tbody);
      tableWrap.replaceChildren(table);
    };
    search.addEventListener('input', () => { pageNo = 0; draw(); });
    minSel.addEventListener('change', () => { pageNo = 0; draw(); });
    prev.addEventListener('click', () => { pageNo -= 1; draw(); });
    next.addEventListener('click', () => { pageNo += 1; draw(); });
    draw();
    page.append(controls, countLine, tableWrap, pager);

    // CWEカタログ
    page.append(el('h2', '', '弱点カタログ（MITRE CWE）'));
    const cweSearch = el('input', 'input');
    cweSearch.placeholder = 'CWE ID・名称で検索（例：CWE-79 / Injection）';
    cweSearch.setAttribute('aria-label', 'CWE検索');
    const cweCount = el('p', 'meta', '');
    const cweWrap = el('div', 'table-wrap');
    const drawCwe = () => {
      const q = cweSearch.value.trim().toLowerCase();
      const list = cwe.filter((r) => !q || `${r[0]} ${r[1]}`.toLowerCase().includes(q)).slice(0, 100);
      cweCount.textContent = `表示 ${list.length.toLocaleString()}件（全${cwe.length.toLocaleString()}件中、KEV件数の多い順に最大100件）`;
      const table = el('table', 'data-table');
      const head = el('tr', '');
      for (const h of ['CWE ID', '名称（英語）', '抽象度', '状態', 'KEV収録件数']) head.append(el('th', '', h));
      const thead = el('thead', ''); thead.append(head); table.append(thead);
      const tbody = el('tbody', '');
      for (const r of list) {
        const tr = el('tr', '');
        const cell = el('td', '');
        const link = el('a', '', r[0]);
        link.href = `https://cwe.mitre.org/data/definitions/${r[0].replace('CWE-', '')}.html`;
        link.target = '_blank'; link.rel = 'noopener noreferrer';
        cell.append(link); tr.append(cell);
        tr.append(el('td', '', r[1]), el('td', '', r[2] || 'データなし'),
          el('td', '', r[3] || 'データなし'), el('td', '', r[4].toLocaleString()));
        tbody.append(tr);
      }
      table.append(tbody);
      cweWrap.replaceChildren(table);
    };
    cweSearch.addEventListener('input', drawCwe);
    drawCwe();
    page.append(cweSearch, cweCount, cweWrap);

    // 国内企業（Wikidata登録分）
    page.append(el('h2', '', '国内サイバーセキュリティ関連企業（Wikidata登録分）'));
    const grid = el('div', 'card-grid');
    for (const [name, hq, inception, url] of companies) {
      const card = el('article', 'card');
      const link = el('a', 'button secondary', '登録情報を開く');
      link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      card.append(el('h3', '', name),
        el('p', 'meta', `本社所在地（登録値）：${hq || 'データなし'}／設立（登録値）：${inception || 'データなし'}`),
        el('p', 'meta', '出典：Wikidata（CC0 1.0）／取得日：2026-12-20。登録分のみの抽出で、国内事業者の網羅的な一覧ではありません。'),
        link);
      grid.append(card);
    }
    page.append(grid);

    page.append(el('h2', '', '取り込んでいない情報と理由'));
    for (const item of manifest.notLoaded) {
      const card = el('article', 'card');
      const link = el('a', 'button secondary', '公式ページを開く');
      link.href = item.sourceUrl; link.target = '_blank'; link.rel = 'noopener noreferrer';
      card.append(el('h3', '', item.name), el('p', '', item.reason), link);
      page.append(card);
    }
  })().catch(() => {
    status.textContent = '実データの読み込みに失敗しました（未取得）。時間をおいて再読み込みしてください。';
  });
}


function barRow(label: string, value: number, max: number, suffix: string): HTMLElement {
  const row = el('div', 'bar-row');
  const track = el('div', 'bar-track');
  const fill = el('div', 'bar-fill');
  fill.style.width = `${max > 0 ? Math.max(2, Math.round((value / max) * 100)) : 0}%`;
  track.append(fill);
  row.append(el('span', 'bar-label', label), track, el('span', 'bar-value', `${value.toLocaleString()}${suffix}`));
  return row;
}

function renderRadar(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'リスクレーダー（KEV・EPSS実データ集計）'), notice(),
    el('p', '', 'CISA KEV（実際に悪用が確認された脆弱性）とFIRST EPSS（悪用確率の推定値）の収録データから、直近の追加動向と優先対応の目安を集計します。これは米国のカタログの集計であり、日本国内の被害件数ではありません。EPSSは推定値であり、悪用の確定情報ではありません。'));
  const status = el('p', 'meta', '実データを読み込んでいます…');
  page.append(status);
  root.replaceChildren(page);
  (async () => {
    const [kev, epss] = await Promise.all([
      loadKev(),
      (await fetch('./data/epss-kev.json')).json() as Promise<EpssRow[]>,
    ]);
    const { manifest, rows } = kev;
    const epssById = new Map(epss.map((r) => [r[0], r[1]]));
    const ref = manifest.dateAddedTo;
    const refTime = Date.parse(ref);
    const within = (days: number) => rows.filter((r) => refTime - Date.parse(r[4]) <= days * 86400000 && Date.parse(r[4]) <= refTime).length;
    const ransom = rows.filter((r) => r[6] === 'Known').length;
    const highEpss = epss.filter((r) => r[1] >= 0.5).length;
    status.remove();
    page.append(el('p', 'meta', `出典：CISA KEV（CC0 1.0、取得日 ${manifest.fetchedAt}、カタログ版 ${manifest.catalogVersion}）／FIRST EPSS（無料利用可・出典表示）。集計基準日（KEV追加日の最新）：${ref}。確認状態：収録データからの集計（推計ではなく件数集計。EPSSのみ推定値）。`));
    const stats = el('div', 'card-grid');
    for (const [value, label] of [
      [within(30).toLocaleString(), `直近30日にKEVへ追加（〜${ref}）`],
      [within(90).toLocaleString(), '直近90日にKEVへ追加'],
      [within(365).toLocaleString(), '直近365日にKEVへ追加'],
      [`${Math.round((ransom / rows.length) * 1000) / 10}%`, `ランサムウェア利用確認あり（${ransom.toLocaleString()}件）`],
      [highEpss.toLocaleString(), 'EPSS 0.5以上（推定）'],
      [rows.length.toLocaleString(), 'KEV収録総数'],
    ] as Array<[string, string]>) {
      const card = el('article', 'card stat-card');
      card.append(el('p', 'stat-value', value), el('p', 'stat-label', label));
      stats.append(card);
    }
    page.append(stats);

    const byYear = new Map<string, number>();
    for (const r of rows) byYear.set(r[4].slice(0, 4), (byYear.get(r[4].slice(0, 4)) ?? 0) + 1);
    const years = [...byYear.entries()].sort();
    const yearCard = el('article', 'card');
    yearCard.append(el('h2', '', 'KEV追加年別の件数'));
    const maxYear = Math.max(...years.map(([, n]) => n));
    for (const [y, n] of years) yearCard.append(barRow(y, n, maxYear, '件'));
    page.append(yearCard);

    const vendorCounts = new Map<string, number>();
    for (const r of rows) vendorCounts.set(r[1], (vendorCounts.get(r[1]) ?? 0) + 1);
    const topVendors = [...vendorCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);
    const vendorCard = el('article', 'card');
    vendorCard.append(el('h2', '', 'ベンダー別 KEV件数 上位10'),
      el('p', 'meta', '件数が多いことは、そのベンダーの製品が危険であることを直接意味しません。利用製品が該当するかを確認する入口として使ってください。'));
    const maxVendor = topVendors[0]?.[1] ?? 0;
    for (const [name, n] of topVendors) vendorCard.append(barRow(name, n, maxVendor, '件'));
    page.append(vendorCard);

    const monthCard = el('article', 'card');
    monthCard.append(el('h2', '', '直近12か月の月別 KEV追加件数'),
      el('p', 'meta', `集計基準日（${ref}）を含む月から過去12か月分。追加件数はCISAカタログへの収録時期であり、脆弱性の発生時期ではありません。`));
    const months: Array<[string, number]> = [];
    const refDate = new Date(`${ref}T00:00:00Z`);
    for (let i = 11; i >= 0; i -= 1) {
      const d = new Date(Date.UTC(refDate.getUTCFullYear(), refDate.getUTCMonth() - i, 1));
      const key = d.toISOString().slice(0, 7);
      months.push([key, rows.filter((r) => r[4].startsWith(key)).length]);
    }
    const maxMonth = Math.max(...months.map(([, n]) => n));
    for (const [m, n] of months) monthCard.append(barRow(m, n, maxMonth, '件'));
    page.append(monthCard);

    const cweCounts = new Map<string, number>();
    for (const r of rows) for (const c of r[7].split(',').map((x) => x.trim())) {
      if (c) cweCounts.set(c, (cweCounts.get(c) ?? 0) + 1);
    }
    const topCwe = [...cweCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);
    const cweCard = el('article', 'card');
    cweCard.append(el('h2', '', 'CWE（脆弱性の種類）別 KEV件数 上位10'),
      el('p', 'meta', 'CWE未記載の収録分は集計対象外です。弱点の名称は「実データ」画面のCWEカタログで確認できます。'));
    const maxCwe = topCwe[0]?.[1] ?? 0;
    for (const [name, n] of topCwe) cweCard.append(barRow(name, n, maxCwe, '件'));
    page.append(cweCard);

    page.append(el('h2', '', '直近に追加された悪用確認済み脆弱性（新しい順・上位20件）'));
    const recent = [...rows].sort((a, b) => b[4].localeCompare(a[4]) || a[0].localeCompare(b[0])).slice(0, 20);
    const wrap = el('div', 'table-wrap');
    const table = el('table', 'data-table');
    const head = el('tr', '');
    for (const h of ['CVE ID', 'ベンダー', '製品', '追加日', 'EPSS（推定）', 'ランサムウェア利用']) head.append(el('th', '', h));
    const thead = el('thead', ''); thead.append(head); table.append(thead);
    const tbody = el('tbody', '');
    for (const r of recent) {
      const tr = el('tr', '');
      const cell = el('td', '');
      const link = el('a', '', r[0]);
      link.href = `https://nvd.nist.gov/vuln/detail/${r[0]}`;
      link.target = '_blank'; link.rel = 'noopener noreferrer';
      cell.append(link); tr.append(cell);
      const score = epssById.get(r[0]);
      tr.append(el('td', '', r[1]), el('td', '', r[2]), el('td', '', r[4]),
        el('td', '', score === undefined ? 'データなし' : score.toFixed(5)),
        el('td', '', r[6] === 'Known' ? '確認あり' : '不明'));
      tbody.append(tr);
    }
    table.append(tbody); wrap.append(table);
    page.append(wrap, el('p', 'meta', '全件の検索・絞り込みは「KEV実データ」「実データ」画面で利用できます。国内の注意喚起はIPA・JPCERT/CCの公式ページで確認してください。'));
  })().catch(() => { status.textContent = '実データの読み込みに失敗しました（未取得）。時間をおいて再読み込みしてください。'; });
}

const THREAT_MAP: Array<{ name: string; target: string; defense: string; href: string }> = [
  { name: 'ランサムウェア', target: '組織・個人', defense: '切り離したバックアップ、更新、不審な添付ファイルを開かない', href: '#/knowledge' },
  { name: 'フィッシング', target: '個人・組織', defense: 'リンクからではなく公式アプリ・ブックマークから開く', href: '#/knowledge' },
  { name: 'マルウェア', target: '個人・組織', defense: '対策ソフトとOSの更新、不審なファイルを実行しない', href: '#/knowledge' },
  { name: '不正アクセス', target: '組織・個人', defense: 'パスワード使い回し禁止、多要素認証', href: '#/check' },
  { name: 'DDoS攻撃', target: '組織（事業者）', defense: '通信事業者・CDN等の緩和策を事前に検討', href: '#/companies' },
  { name: '情報漏えい', target: '組織', defense: 'アクセス権限の最小化、漏えい時の報告手続き確認', href: '#/incidents' },
  { name: 'アカウント乗っ取り', target: '個人・組織', defense: '長く異なるパスワード、多要素認証、ログイン履歴確認', href: '#/check' },
  { name: 'サプライチェーン攻撃', target: '組織', defense: '委託先のセキュリティ確認、ソフトウェア更新', href: '#/vulns' },
  { name: '標的型攻撃', target: '組織', defense: '添付・リンクと送信元ドメインの確認', href: '#/threats' },
  { name: '詐欺サイト', target: '個人', defense: 'URLのドメイン確認、極端な値引きへの警戒', href: '#/threats' },
];

function renderMap(): void {
  const page = el('section', '');
  page.append(el('h1', '', '脅威マップ（種類×対象×主な対策）'), notice(),
    el('p', '', 'IPA・警察庁等の公式情報で確認した脅威の種類を、主な対象と対策の入口で整理した全体像です。地域別の被害件数や攻撃元の推定は、公式データが確認できないため表示しません（未集約）。各脅威の詳細と出典は「脅威情報」画面で確認できます。'));
  const filter = el('select', 'input');
  filter.setAttribute('aria-label', '対象で絞り込み');
  for (const v of ['すべて', '個人', '組織']) {
    const o = el('option', '', v === 'すべて' ? '対象：すべて' : `対象に「${v}」を含む`);
    o.value = v; filter.append(o);
  }
  const grid = el('div', 'card-grid');
  const count = el('p', 'meta', '');
  const draw = () => {
    grid.replaceChildren();
    const items = THREAT_MAP.filter((t) => filter.value === 'すべて' || t.target.includes(filter.value));
    count.textContent = `表示 ${items.length}件（全${THREAT_MAP.length}件）／確認日：2026-12-20／確認状態：公式情報で確認した脅威分類の整理`;
    for (const t of items) {
      const threat = THREATS.find((x) => x.name === t.name);
      const card = el('article', 'card');
      const link = el('a', 'button secondary', '対策の入口を開く'); link.href = t.href;
      card.append(el('h3', '', t.name),
        el('p', 'meta', `主な対象：${t.target}`),
        el('p', '', `主な対策：${t.defense}`),
        el('p', 'meta', threat ? `出典：${threat.sourceName}` : '出典：未確認'),
        link);
      grid.append(card);
    }
  };
  filter.addEventListener('change', draw);
  draw();
  page.append(filter, count, grid,
    el('p', 'meta', '悪用が確認された脆弱性の実データは「リスクレーダー」「KEV実データ」画面、都道府県別の相談窓口は「地域別」画面で確認できます。'));
  root.replaceChildren(page);
}

interface CheckItem { id: string; group: string; label: string; action: string; sourceName: string; sourceUrl: string }
const CHECK_ITEMS: CheckItem[] = [
  { id: 'os-update', group: '基本対策', label: 'OS・ソフトウェアの自動更新を有効にしている', action: '自動更新を有効化し、再起動が必要な更新を計画的に適用する', ...IPA_SME },
  { id: 'antivirus', group: '基本対策', label: '対策ソフトを導入し、定義・プログラムを更新している', action: '対策ソフトの状態と更新を確認する', sourceName: 'IPA 情報セキュリティ', sourceUrl: 'https://www.ipa.go.jp/security/' },
  { id: 'password', group: 'アカウント', label: 'サービスごとに異なる、長く複雑なパスワードを使っている', action: '使い回しをやめ、パスワードマネージャーの利用を検討する', ...IPA_SME },
  { id: 'mfa', group: 'アカウント', label: '対応サービスで多要素認証を有効にしている', action: 'メール・金融・管理者アカウントから多要素認証を有効化する', ...IPA_SME },
  { id: 'phishing', group: 'アカウント', label: 'メール・SMSのリンクからログイン情報を入力しない運用にしている', action: '公式アプリ・ブックマークから開く手順を共有する', sourceName: '警察庁「フィッシング対策」', sourceUrl: 'https://www.npa.go.jp/bureau/cyber/countermeasures/phishing.html' },
  { id: 'backup', group: 'バックアップ・復旧', label: '重要なデータを定期的にバックアップしている', action: 'バックアップの対象・頻度・保管場所を決める', ...IPA_SME },
  { id: 'backup-offline', group: 'バックアップ・復旧', label: 'バックアップの一部を常時接続されていない媒体・場所に保管している', action: 'ネットワークから切り離したコピーを用意する', ...IPA10 },
  { id: 'restore-test', group: 'バックアップ・復旧', label: 'バックアップから復元できるか確認したことがある', action: '小さな範囲で復元テストを実施する', ...IPA_SME },
  { id: 'access', group: '組織の管理', label: 'アカウントとアクセス権限を棚卸しし、不要なものを削除している', action: '退職者・不要アカウントと過剰な権限を見直す', ...IPA_SME },
  { id: 'vuln-check', group: '組織の管理', label: '利用製品の脆弱性情報（JVN・ベンダー発表）を確認する担当・手順がある', action: 'KEV・JVNを確認する頻度と担当を決める', sourceName: 'JVN（Japan Vulnerability Notes）', sourceUrl: 'https://jvn.jp/' },
  { id: 'incident-plan', group: '組織の管理', label: '被害が疑われる場合の連絡先（警察・JPCERT/CC等）と初動を決めている', action: '切り離し・証拠保全・相談先を文書化する', sourceName: 'JPCERT/CC「インシデント対応とは」', sourceUrl: 'https://www.jpcert.or.jp/ir/' },
  { id: 'education', group: '組織の管理', label: '従業員・家族へ不審メール等の注意点を共有している', action: 'IPA等の公式資料を使って短く共有する', sourceName: 'IPA 情報セキュリティ関連ガイド', sourceUrl: 'https://www.ipa.go.jp/security/guide/' },
];

function renderCheck(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'セキュリティ自己診断'), notice(),
    el('p', '', 'IPA・警察庁・JPCERT/CC等の公式対策に基づく確認チェックです。回答はこのブラウザ内にのみ保存され、送信されません。個人情報・認証情報は入力しないでください。結果は監査・認証や安全性の保証ではありません（自己確認の目安）。'));
  const key = 'japan-cyber-intelligence:self-check';
  let answers: Record<string, string> = {};
  try { answers = JSON.parse(localStorage.getItem(key) ?? '{}') as Record<string, string>; } catch { answers = {}; }
  const result = el('div', 'card notice');
  const list = el('div', '');
  const selects = new Map<string, HTMLSelectElement>();
  const drawResult = () => {
    let earned = 0; let applicable = 0;
    const todo: CheckItem[] = [];
    for (const item of CHECK_ITEMS) {
      const v = answers[item.id] ?? '';
      if (v === 'done') { earned += 1; applicable += 1; }
      else if (v === 'partial') { earned += 0.5; applicable += 1; todo.push(item); }
      else if (v === 'todo') { applicable += 1; todo.push(item); }
    }
    const answered = CHECK_ITEMS.filter((i) => answers[i.id]).length;
    result.replaceChildren(
      el('h2', '', applicable ? `実施状況スコア：${Math.round((earned / applicable) * 100)}%（回答 ${answered}/${CHECK_ITEMS.length}件、該当なしを除く）` : 'まだ回答がありません'),
      el('p', 'meta', 'スコアは自己申告に基づく目安であり、第三者による確認済み評価ではありません。'),
    );
    if (todo.length) {
      result.append(el('h3', '', '優先して確認・実施すること'));
      const ul = el('ol', 'rank-list');
      for (const item of todo) ul.append(el('li', '', `${item.label} → ${item.action}（出典：${item.sourceName}）`));
      result.append(ul);
    } else if (applicable) {
      result.append(el('p', '', '回答済みの項目はすべて実施済みです。定期的な見直しを続けてください。'));
    }
    const groups = [...new Set(CHECK_ITEMS.map((i) => i.group))];
    const groupLines = groups.map((g) => {
      const items = CHECK_ITEMS.filter((i) => i.group === g);
      let e = 0; let a = 0;
      for (const i of items) {
        const v = answers[i.id] ?? '';
        if (v === 'done') { e += 1; a += 1; }
        else if (v === 'partial') { e += 0.5; a += 1; }
        else if (v === 'todo') { a += 1; }
      }
      return `${g}：${a ? `${Math.round((e / a) * 100)}%` : '未回答'}`;
    });
    result.append(el('p', 'meta', `グループ別（自己申告）：${groupLines.join('／')}`));
    const exportBtn = el('button', 'button secondary', '診断結果をテキストで保存');
    exportBtn.type = 'button';
    exportBtn.addEventListener('click', () => {
      const labelOf = (v: string) => ({ done: '実施済み', partial: '一部実施', todo: '未実施', na: '該当なし' } as Record<string, string>)[v] ?? '未回答';
      const lines = [
        'JAPAN CYBER INTELLIGENCE セキュリティ自己診断 結果',
        '自己申告に基づく目安であり、第三者による確認済み評価・安全性の保証ではありません。',
        `実施状況スコア：${applicable ? `${Math.round((earned / applicable) * 100)}%` : '未回答'}（回答 ${answered}/${CHECK_ITEMS.length}件、該当なしを除く）`,
        `グループ別：${groupLines.join('／')}`,
        '',
        ...CHECK_ITEMS.map((i) => `[${i.group}] ${i.label}：${labelOf(answers[i.id] ?? '')}（出典：${i.sourceName} ${i.sourceUrl}）`),
      ];
      const blob = new Blob([lines.join('\r\n')], { type: 'text/plain;charset=utf-8' });
      const a = el('a', '');
      a.href = URL.createObjectURL(blob);
      a.download = 'security-self-check.txt';
      a.click();
      URL.revokeObjectURL(a.href);
    });
    result.append(exportBtn);
  };
  let lastGroup = '';
  for (const item of CHECK_ITEMS) {
    if (item.group !== lastGroup) { list.append(el('h2', '', item.group)); lastGroup = item.group; }
    const card = el('article', 'card check-card');
    const sel = el('select', 'input');
    sel.setAttribute('aria-label', item.label);
    for (const [v, label] of [['', '未回答'], ['done', '実施済み'], ['partial', '一部実施'], ['todo', '未実施'], ['na', '該当なし']] as const) {
      const o = el('option', '', label); o.value = v; sel.append(o);
    }
    sel.value = answers[item.id] ?? '';
    selects.set(item.id, sel);
    sel.addEventListener('change', () => {
      if (sel.value) answers[item.id] = sel.value; else delete answers[item.id];
      localStorage.setItem(key, JSON.stringify(answers));
      drawResult();
    });
    const src = el('a', '', '出典（公式ページ）');
    src.href = item.sourceUrl; src.target = '_blank'; src.rel = 'noopener noreferrer';
    card.append(el('p', '', item.label), sel, el('p', 'meta', `出典：${item.sourceName}／確認日：2026-12-20`), src);
    list.append(card);
  }
  const reset = el('button', 'button secondary', '回答をすべて消去');
  reset.type = 'button';
  reset.addEventListener('click', () => {
    if (!window.confirm('自己診断の回答をすべて消去しますか？')) return;
    answers = {};
    localStorage.removeItem(key);
    for (const sel of selects.values()) sel.value = '';
    drawResult();
  });
  drawResult();
  page.append(result, list, reset);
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
      const link = el('a', 'button secondary', '相談・通報窓口（警察庁）を開く');
      link.href = 'https://www.npa.go.jp/bureau/cyber/soudan.html'; link.target = '_blank'; link.rel = 'noopener noreferrer';
      card.append(el('h3', '', pref),
        el('p', '', 'サイバー事案の相談・通報は、各都道府県警察のサイバー犯罪相談窓口で受け付けています。警察庁が窓口の一覧を公開しています。'),
        el('p', 'meta', '出典：警察庁「サイバー事案に関する相談・通報窓口」／確認日：2026-12-20／確認状態：公式情報で確認（県別の注意喚起一覧は本サイト未集約）'),
        link);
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
    el('p', '', 'CISA KEV（CC0 1.0）、FIRST EPSS（無料利用可・出典表示）、MITRE CWE（CWE Terms of Use）、Wikidata（CC0 1.0）は実データとして取り込み済みです。IPAは引用が出典明示で可能と案内されていますが資料の再配布は基本的に断られており、JPCERT/CCは引用・転載・再配布に広報への連絡が必要なため、どちらも公式リンクのみ掲載します。JVN・警察庁も利用条件が確認できる範囲で扱います。無断スクレイピングはしません。'),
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
  else if (hash.startsWith('#/data')) renderData();
  else if (hash.startsWith('#/radar')) renderRadar();
  else if (hash.startsWith('#/map')) renderMap();
  else if (hash.startsWith('#/check')) renderCheck();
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
