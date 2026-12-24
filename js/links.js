/**
 * 外部リンク定数（フォーム URL 等）
 * スプレッドシート URL・GAS 管理 URL は含めない
 */
(function () {
  function getAppRoot() {
    let path = window.location.pathname;
    if (path.endsWith('index.html') || path.endsWith('kp.html')) {
      path = path.replace(/[^/]+$/, '');
    }
    if (!path.endsWith('/')) {
      const slash = path.lastIndexOf('/');
      path = slash >= 0 ? path.slice(0, slash + 1) : '/';
    }
    return path;
  }

  const appRoot = getAppRoot();

  window.AppLinks = {
    publicSite: 'https://ray0308.github.io/trpg-world-archive/',
    plIndex: appRoot + 'index.html',
    kpPage: appRoot + 'kp.html',
    npcForm: 'https://docs.google.com/forms/d/e/1FAIpQLSfscXkMnmrSczHr957jNrwon1ZGDQixceyAOmJx26xGQ1Zucw/viewform',
    organizationForm: 'https://docs.google.com/forms/d/e/1FAIpQLSdOio3knxLlXFAPz8TWeq-Yjsy-N2xjMkHyySjJC7KOxUN3zA/viewform',
    scenarioForm: 'https://docs.google.com/forms/d/e/1FAIpQLSeuLPqiYqKwr7kHQ2y-BU8QT9kAO5rqi2HZsNDS9LOSaJzOZg/viewform',
    pcForm: 'https://docs.google.com/forms/d/e/1FAIpQLSdijWFqVuaMmtu7ORESIks_f5QkNtvhRyk84LcBL7BkNyfhWg/viewform',
    /** マリウスの露天商 — 商品登録フォーム */
    shopForm: 'https://forms.gle/P9zPW7LHHr9CqUqY6',

    /** クトゥルフTRPG 戦闘ボード（別リポジトリ trpg-battle の公開ページ） */
    battleBoard: 'https://ray0308.github.io/trpg-battle/',

    /** PL/KP 共通 — 配布資料の Google ドライブフォルダ（リンクを知っている人が閲覧できる共有設定にすること） */
    filesDriveFolder: 'https://drive.google.com/drive/folders/1Wh-1nA_FKheUc9V3DdmbcWTVnlfzVfAb?usp=sharing',

    /** 外部ツール・コミュニティ（# は未設定） */
    cocofolia: 'https://ccfolia.com/',
    iachara: 'https://iachara.com/',
    discord: 'https://discord.com/channels/1420377314264485950/1420377315082502228',

    /** ホーム「更新のお知らせ」（新しい順。非掲載は配列から外す） */
    portalNews: [
      {
        date: '2026-07-15',
        title: 'マリウスの露天商',
        text: '菌糸コインで商品を買える露天商を追加しました。サイドバーから入れます。',
        href: 'games/migo-shop.html'
      },
      {
        date: '2026-07-02',
        title: 'ミ＝ゴ・菌糸コインの説明資料',
        text: 'ミ＝ゴキャッチャーと菌糸コインの遊び方・KP向け運用をまとめたTXTを配布しています。',
        href: 'https://drive.google.com/file/d/1HdJlAWmeJuMRh22wsHWWnnXR6_kZKPml/view?usp=drive_link'
      },
      {
        date: '2026-06-28',
        title: 'ミ＝ゴキャッチャー公開',
        text: 'オマケにミ＝ゴキャッチャーを追加しました。景品を取ると、選んだPCの台帳表示が豪華になります。',
        href: 'games/mini-claw.html'
      },
      {
        date: '2026-06-28',
        title: 'オマケ通貨（菌糸コイン）',
        text: 'チャウグナー・ランとミ＝ゴでコインを共有します。KPからギフトコードの配布もできます。'
      }
    ],

    /** ホーム「オマケ」に載せるミニゲーム（非掲載は配列から外す） */
    portalMinigames: [
      {
        href: 'games/migo-shop.html',
        icon: '🏪',
        name: 'マリウスの露天商',
        description: '菌糸コインで商品を買う露天商。在庫がなくなると売切れ。'
      },
      {
        href: 'games/chaugner-run.html',
        icon: '🏃',
        name: 'チャウグナー・ラン',
        description: '横スクロールミニゲーム。ランキングに名前を残そう。'
      },
      {
        href: 'games/mini-claw.html',
        icon: '🍄',
        name: 'ミ＝ゴキャッチャー',
        description: 'ユゴスよりの菌類の鉤爪で景品を掴む。選んだPCの表示が豪華になる。'
      }
    ]
  };
})();
