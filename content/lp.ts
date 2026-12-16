export type LpStep = {
  title: string;
  description: string;
};

export type LpFaq = {
  question: string;
  answer: string;
};

export type LpOption = {
  title: string;
  description: string;
  when?: string;         // "選ぶ場面" 列。値があると3列表レイアウトになる
  highlighted?: boolean; // 主要な選択肢を控えめに強調する
};

export type LpMenuMapRow = {
  want: string; // "こうしたい" の短いテキスト（\n で改行可）
  menu: string; // 選ぶメニュー名（\n で改行可）
};

export type LpBodyBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

export type LpData = {
  slug: string;
  theme: string;                // 記事からの導線を絞るためのテーマ識別子
  title: string;
  lead: string;
  ctaLabel: string;
  affiliateUrl: string;         // 空文字のままではページを生成しない
  measurementImageUrl?: string; // A8.net 計測用画像 URL（1×1px img）
  infoDate?: string;            // 情報確認日（ISO形式 YYYY-MM-DD）
  articleLinkLabel?: string;    // 記事末尾の導線に使う文言（広告主名を含めない）
  optionsHeading?: string;
  optionsIntro?: string;
  coachDiagram?: boolean;       // コーチ・親・子の関係図をSVGで表示（選択肢セクション内）
  menuMap?: LpMenuMapRow[];     // 選び方の図（こうしたい→メニュー）のデータ
  optionsAsTable?: boolean;     // trueのとき2列表レイアウト（メニュー＋内容）
  optionsTableHeaders?: [string, string]; // 2列表の列名（デフォルト: ["メニュー", "内容"]）
  optionsNote?: string;         // 選択肢セクション末尾の注記
  infoSection?: {               // 追加情報セクション（選択肢の後、CTA2の前）
    heading: string;
    body: LpBodyBlock[];
  };
  pricingHeading?: string;
  pricingBody?: LpBodyBlock[];
  stepsHeading?: string;
  stepsNote?: string;           // 予約の流れセクション末尾の注記
  faqsHeading?: string;
  options: LpOption[];
  steps: LpStep[];
  faqs: LpFaq[];
};

export const lpItems: LpData[] = [
  {
    slug: "english-coach",
    theme: "english",
    title: "オンライン英会話の予約と学習管理を、コーチに任せる仕組み",
    lead: "専属コーチがレッスンの予約と学習管理を担当するオンライン英会話スクール「CampusTop」の無料個別相談会について。申込フォームの必須入力は3項目。相談会のあとに入会する必要はありません。",
    ctaLabel: "無料個別相談会の申込ページへ",
    affiliateUrl: "https://px.a8.net/svt/ejp?a8mat=4BE8KV+5CWIBM+4HHM+ZPKV6&a8ejpredirect=https%3A%2F%2Fwww.qqeng.com%2Flp%2Fjpcampustop_affiliate%2F",
    measurementImageUrl: "https://www12.a8.net/0.gif?a8mat=4BE8KV+5CWIBM+4HHM+ZPKV6",
    infoDate: "2026-10-07",
    articleLinkLabel: "コーチが付くオンライン英語スクールの、無料相談の内容を見る",
    optionsHeading: "親の手間はどこまで減るか。コーチ、親、子どもの分担",
    optionsIntro:
      "オンライン英会話が続かなくなる理由のひとつは、レッスンの予約や進み具合の確認が、親の仕事になることです。CampusTop では、その部分を専属の日本人コーチが受け持ちます。",
    coachDiagram: true,
    optionsAsTable: true,
    optionsTableHeaders: ["担当", "すること"],
    optionsNote:
      "レッスンのスケジュールは、曜日ごとに設定できます。カリキュラムは、子どもの状況や目標に合わせて調整できます。英語の検定試験の対策にも対応しています。",
    infoSection: {
      heading: "無料個別相談会で確認できること",
      body: [
        {
          type: "ul",
          items: [
            "子どもの今の英語レベル",
            "レベルと目標に合わせた学習プランの提案",
            "レッスンの進め方とカリキュラム",
            "料金プランと支払い方法",
          ],
        },
        {
          type: "p",
          text: "広告主のページには、相談会のあとに入会する必要はないと明記されています。内容と料金を聞いたうえで、家庭で検討できます。",
        },
      ],
    },
    stepsHeading: "申込から相談会までの流れ",
    stepsNote:
      "申込フォームは、リンク先のページの下の方にあります。フォームの「その他ご質問など」の欄に、連絡を受けやすい曜日と時間を書いておくと、日程を決めやすくなります。",
    faqsHeading: "申し込む前によくある疑問",
    options: [
      {
        title: "専属コーチ",
        description:
          "学習プランを設計する／レッスンの予約を代行する／月1回、オンラインで面談する／毎日のレッスン内容を確認して、フィードバックする／LINEで学習の相談を受ける",
      },
      {
        title: "親",
        description:
          "相談会で、子どもの学習経験と目標を伝える／月1回の面談で、家庭での様子を共有する",
      },
      {
        title: "子ども",
        description: "自宅で1日25分のレッスンを受ける",
      },
    ],
    steps: [
      {
        title: "申込フォームに入力する",
        description: "必須は、お子様のお名前、電話番号、メールアドレスの3つ",
      },
      { title: "相談会の日程を決める", description: "" },
      { title: "無料個別相談会に参加する", description: "" },
      { title: "家庭で検討する", description: "" },
    ],
    faqs: [
      {
        question: "料金はいくらですか。",
        answer:
          "月額固定の料金制です。金額と支払い方法は、無料個別相談会で案内されます。",
      },
      {
        question: "相談会のあと、入会しないといけませんか。",
        answer:
          "入会する必要はありません。検討したうえで、希望する場合に申し込む形です。",
      },
      {
        question: "相談会の前に、準備することはありますか。",
        answer:
          "特別な準備は要りません。子どものこれまでの英語の学習経験と、目標を考えておくと、話が進めやすくなります。",
      },
      {
        question: "講師はどんな人ですか。",
        answer:
          "フィリピン人の教師が、毎日のレッスンを担当します。学習の計画や相談は、日本人のコーチが担当します。",
      },
      {
        question: "習い事や学校の予定と両立できますか。",
        answer:
          "レッスンのスケジュールは、曜日ごとに設定できます。予約はコーチが代行します。",
      },
    ],
  },
  {
    slug: "kids-english-compare",
    theme: "english",
    title: "小学生のオンライン英語スクール3校を、目的別に比べました",
    lead: "オンラインの英語スクールは、送迎がいらない一方で、何を基準に選べばよいか分かりにくい習い事です。このページでは、子ども向けのオンライン英語スクール3校を、対象年齢、講師、レッスン時間、親のサポート、料金、無料で試せることの6つの項目で比べました。3校は得意なことが違います。下の早見表で、家庭の目的に近いものから確認してください。",
    ctaLabel: "CampusTopの無料個別相談会を見る",
    affiliateUrl: "https://px.a8.net/svt/ejp?a8mat=4BE8KV+5CWIBM+4HHM+ZPKV6&a8ejpredirect=https%3A%2F%2Fwww.qqeng.com%2Flp%2Fjpcampustop_affiliate%2F",
    measurementImageUrl: "https://www12.a8.net/0.gif?a8mat=4BE8KV+5CWIBM+4HHM+ZPKV6",
    infoDate: "2026-10-11",
    options: [],
    steps: [],
    faqs: [],
  },
];
