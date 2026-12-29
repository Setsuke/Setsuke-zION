import type { Copy } from './types'

export const ja = {
  description:
    'ペルー出身のソフトウェアエンジニア、Sergio Alva（Setsuke）のポートフォリオ。プロジェクト、経歴、趣味を紹介します。',
  visualisation: 'データ可視化',
  sound: 'サウンド',
  start: 'スタート',
  home: 'ホーム',
  menu: 'メニュー',
  sections: 'セクション',
  greeting: 'ようこそ',
  introduction: ['来てくれて嬉しいです', 'Sergio Alvaです。Setsukeという名前でも活動しています。'],
  role: 'ソフトウェアエンジニア',
  intro:
    'ペルー出身のソフトウェアエンジニアです。フルスタック開発に関心があり、実際にものを作りながら新しい技術を学ぶことが好きです。',
  cv: '英文履歴書をダウンロード',
  skip: '本文へ移動',
  theme: 'ダークモード',
  language: '言語',
  projects: '主なプロジェクト',
  projectList: 'プロジェクトを選択',
  previous: '前のプロジェクト',
  next: '次のプロジェクト',
  work: '職務経験',
  zytrustRole: 'ソフトウェア開発インターン',
  zytrustDate: 'ペルー · 1年10か月',
  zytrustBody: [
    'マイクロサービス構成のバックエンドで、JavaとSpring Bootを使って機能を開発しました。',
    'AngularとTypeScriptを使い、Webアプリのフロントエンドコンポーネントを実装しました。',
    'GitFlowに沿ってフィーチャーブランチで開発し、コードレビューに参加しました。',
    'Jiraのカンバンボードで開発タスクを管理し、スクラムイベントに参加しました。',
    '技術文書を作成し、SonarQubeでコードの品質と保守性を評価しました。',
  ],
  education: '学歴',
  masters: '先端コンピュータ科学修士（MSc）',
  uk: 'イギリス',
  mastersBody:
    '修士課程の総合評価はMeritでした。遺伝子ネットワークの進化を可視化した修士論文では78%を取得しました。',
  bachelors: '学士（ソフトウェア工学）',
  peru: 'ペルー',
  about: '趣味・関心',
  music: '音楽',
  multiplayer: 'マルチプレイヤーゲーム',
  tvFilms: 'テレビ番組・映画',
  favouriteFilm: 'お気に入りの映画',
  favouriteAnime: '一番好きなアニメ',
  favouriteSeries: '一番好きな実写ドラマ',
  peakRanks: '最高ランク',
  ranks: [
    ['ラテンアメリカ北部（LAN）', 'マスター'],
    ['西ヨーロッパ（EUW）', 'ダイヤモンド II'],
  ],
  interests:
    '普段は音楽を聴いたり、次のライブを楽しみにしたりしています。ExWHYZが一番好きなグループです。趣味で電子音楽やJ-POPの制作にも挑戦しています。',
  boardGames: 'ボードゲーム',
  catan: 'カタン',
  chess: 'チェス',
  games: '友達とボードゲームを楽しんでいます。新しいゲームも気軽に試してみたいです。',
  languages: '言語',
  levels: [
    ['スペイン語', '母語'],
    ['英語', '中上級', 'B2'],
    ['日本語', '初級', 'N5'],
  ],
  japanese:
    '以前から第三言語を学びたいと思っていました。よく聴く曲には日本語の曲が多いので、日本語を選びました。いつか日本語で歌詞を書いて、自分の曲を作りたいです。',
  contact: 'お問い合わせ',
  credits: 'デザイン・開発　Sergio Alva',
  project: {
    portfolio: {
      title: 'Setsuke zION',
      category: '個人ポートフォリオ',
      description:
        'ReactとTypeScriptで制作した多言語ポートフォリオです。Three.jsでプロジェクト選択用の多面体を描画し、Web Audio APIで音に合わせてナビゲーションバーを動かし、Web Workerで顔写真をSetsukeのロゴに変化させています。',
    },
    playlist: {
      title: 'Setsuke Playlist',
      category: '個人プロジェクト',
      description:
        '好きなアーティストやバンドを5組選び、それぞれのお気に入りの曲を5曲ずつ、計25曲紹介するプレイリストをJavaScriptで作りました。',
    },
    networks: {
      title: '遺伝子ネットワークの進化',
      category: '修士論文',
      description:
        '遺伝子ネットワークの進化をインタラクティブに可視化する3Dプロジェクトです。Pythonでシミュレーションを実装し、Unityのビューアーと連携させました。',
    },
    ticketing: {
      title: 'ライブチケット管理システム',
      category: '開発中',
      description:
        'ライブイベント向けのチケット管理システムです。公演情報の公開、チケットの在庫管理、入場時の確認を行うバックエンドをSpring Bootで開発しています。',
    },
  },
} satisfies Copy
