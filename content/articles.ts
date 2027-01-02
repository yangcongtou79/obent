export type Article = {
  slug: string;
  category: string;
  theme: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  /** 記事の上に出す画像（文字なし）と、SNSで共有されたときの画像（タイトル入り） */
  image?: { fv: string; og: string; alt: string };
};

export const articles: Article[] = [
  {
    slug: "hinakazari",
    category: "gyouji",
    theme: "hinamatsuri",
    title: "ひな人形はいつ出して、いつしまう？2027年の早見カレンダーと、しまい方6ステップ",
    description:
      "2027年は2月4日（木）の立春から19日ごろまでに出して、3月4日から4月上旬の晴れた日にしまうのが目安。曜日つきの早見カレンダー、湿度のグラフ、「しまい遅れ」の言い伝えの答え、年齢別の飾り方のコツ、しまい方6ステップとチェックリストをまとめました。",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    image: {
      fv: "/images/articles/hinakazari-fv.webp",
      og: "/images/articles/hinakazari-og.jpg",
      alt: "金色の屏風の前に並んだ男雛と女雛のひな人形、花びんにいけた桃の花、白い薄紙の入った木の収納箱、毛ばたき、ひし餅を描いた水彩イラスト",
    },
  },
  {
    slug: "yurai",
    category: "gyouji",
    theme: "setsubun",
    title: "2027年の節分はいつ？なぜ豆をまくの？日にちの早見表と、年齢別の答え方",
    description:
      "2027年の節分は2月3日（水）。2033年までの日にちの早見表、2月2日の年がある理由のグラフ、「節分ってなに？」の年齢別の答え方、豆・鬼・いわしの「なんで？」への答え、豆まきの歴史、準備スケジュールとチェックリストをまとめました。",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    image: {
      fv: "/images/articles/yurai-fv.webp",
      og: "/images/articles/yurai-og.jpg",
      alt: "木の升に入った煎り大豆、にっこり笑った赤い鬼のお面、緑のひいらぎの小枝、小さな雪だるま、雪が少し残った梅の枝とピンクの花を描いた水彩イラスト",
    },
  },
  {
    slug: "screentime",
    category: "gyouji",
    theme: "shogatsu",
    title: "お正月休み、動画とゲームは1日どのくらい？年齢別の平均時間グラフと、約束の早見表",
    description:
      "ネットを使う子の平均は平日でも5歳で約1時間58分、9歳で約2時間46分。1〜9歳の年齢別グラフ、WHOと日本小児科医会の時間の目安、お正月の約束の早見表、合計2時間の1日の組み立て例、帰省の日の考え方、課金をふせぐチェックリストをまとめました。",
    publishedAt: "2026-12-29",
    updatedAt: "2026-12-29",
    image: {
      fv: "/images/articles/screentime-fv.webp",
      og: "/images/articles/screentime-og.jpg",
      alt: "赤い模様のふとんがかかったこたつの上に、画面の消えたタブレット、ゲームのコントローラー、赤い砂時計、かごに入ったみかん、こま、羽子板と羽根、松と南天の小枝を並べた水彩イラスト",
    },
  },
  {
    slug: "kyubyou",
    category: "gyouji",
    theme: "omisoka",
    title: "年末年始、子どもが熱を出したら？受診の目安の早見表と、休み中の病院の探し方",
    description:
      "年末年始に子どもが熱を出したときの、119番・急患診療所・おうちで様子見の目安を早見表に。仙台市の急病診療所で年末年始に混んだ日のグラフ、休み中の病院の探し方、#8000に多い相談、日にち別の動き方、病院へ持っていく物のチェックリストをまとめました。",
    publishedAt: "2026-12-27",
    updatedAt: "2026-12-27",
    image: {
      fv: "/images/articles/kyubyou-fv.webp",
      og: "/images/articles/kyubyou-og.jpg",
      alt: "木のテーブルの上に、体温計、水の入ったコップ、子ども用のマグ、水色の保冷剤、たたんだ白いタオル、毛布にくるまったくまのぬいぐるみ、松と南天の小枝を並べた水彩イラスト",
    },
  },
  {
    slug: "tomochoco",
    category: "gyouji",
    theme: "valentine",
    title: "小学生の友チョコ、いつ・だれに・何人に渡す？2027年は日曜日 日にち別・学年別の早見表",
    description:
      "2027年のバレンタインは日曜日。友チョコを渡す日の早見表、贈った子は7歳の53.7%がいちばん多い年齢別グラフ、学年別の楽しみ方、学校の決まりの確認、手作りと市販の渡し方くらべ、親どうしのメッセージ文例、安心チェックリストをまとめました。",
    publishedAt: "2026-12-26",
    updatedAt: "2026-12-26",
    image: {
      fv: "/images/articles/tomochoco-fv.webp",
      og: "/images/articles/tomochoco-og.jpg",
      alt: "リボンをかけた透明の袋に入ったハート型のクッキーとチョコ、赤いリボンの小箱、無地のカードと色鉛筆、紙の手さげ袋、ピンクの花の小枝を描いた水彩イラスト",
    },
  },
  {
    slug: "oni",
    category: "gyouji",
    theme: "setsubun",
    title: "節分の鬼、怖がって泣く子はどうする？年齢別の「鬼の出し方」早見表と、声かけのコツ",
    description:
      "家庭での豆まき、鬼役を立てない家庭は25.79%。0歳から小学生までの年齢別「鬼の出し方」早見表、幼児が怖いものの研究グラフ、怖さで選べる鬼の出し方くらべ、泣いてしまったときの4ステップ、言いかえの声かけ、豆まき前のチェックリストをまとめました。",
    publishedAt: "2026-12-25",
    updatedAt: "2026-12-25",
    image: {
      fv: "/images/articles/oni-fv.webp",
      og: "/images/articles/oni-og.jpg",
      alt: "にっこり笑った赤鬼と青鬼の手作りお面、丸めた紙のボールが入った木の升、クレヨン、小さなくまのぬいぐるみ、ヒイラギの小枝を描いた水彩イラスト",
    },
  },
  {
    slug: "kisei",
    category: "gyouji",
    theme: "shogatsu",
    title: "お正月の帰省、子どもと車でどう乗り切る？渋滞予測のグラフと年齢別の過ごし方早見表",
    description:
      "2026〜2027年の年末年始は、10km以上の渋滞が全国で248回の予測。日ごとの渋滞グラフと時間をずらしたときの所要時間、0歳から小学生までの年齢別の過ごし方、5歳で65.7%に下がるチャイルドシートの使用率、冬の上着の注意点、出発前のチェックリストをまとめました。",
    publishedAt: "2026-12-24",
    updatedAt: "2026-12-24",
    image: {
      fv: "/images/articles/kisei-fv.webp",
      og: "/images/articles/kisei-og.jpg",
      alt: "雪をかぶった山へ続く道を、屋根に旅行かばんを積んだ赤い車が走り、手前にチャイルドシート、たたんだ毛布、子ども用のマグ、くまのぬいぐるみ、松と南天の小枝を並べた水彩イラスト",
    },
  },
  {
    slug: "osouji",
    category: "gyouji",
    theme: "omisoka",
    title: "大掃除、子どもに何を任せる？年齢別のお手伝い早見表と、洗剤・窓の安全チェックリスト",
    description:
      "大掃除デビューは3歳がいちばん多く18.6%。0歳から小学生までの年齢別お手伝い早見表、任せたい掃除・任せたくない掃除のグラフ、消費者庁が紹介する掃除中の子どもの事故、塩素系洗浄剤とまぜてはいけない物の図、大晦日までのスケジュールをまとめました。",
    publishedAt: "2026-12-24",
    updatedAt: "2026-12-24",
    image: {
      fv: "/images/articles/osouji-fv.webp",
      og: "/images/articles/osouji-og.jpg",
      alt: "窓からの冬の光がさす部屋の床に、木のほうきとちりとり、ブリキのバケツ、たたんだぞうきん、小さなゴム手袋、白いスプレーボトルとブラシが入った木箱を並べた水彩イラスト",
    },
  },
  {
    slug: "eisei",
    category: "gyouji",
    theme: "valentine",
    title: "手作りチョコ、友だちに渡しても大丈夫？衛生と保存の早見表と、親子の手洗いのコツ",
    description:
      "2025年の食中毒の患者さんのうち75.1%はノロウイルス。11月ごろから増え、バレンタインの時期もまだ流行の季節です。手洗いでウイルスがどこまで減るかの図、チョコの種類別の保存の早見表、作る日から渡す日までの段取り、親子でできる衛生チェックリストをまとめました。",
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-22",
    image: {
      fv: "/images/articles/eisei-fv.webp",
      og: "/images/articles/eisei-og.jpg",
      alt: "ハート型の手作りチョコを並べたガラスの保存容器、泡のついたハンドソープのボトルとたたんだ白いタオル、リボンをかけたチョコの袋、木のヘラとスプーンを描いた水彩イラスト",
    },
  },
  {
    slug: "ehomaki",
    category: "gyouji",
    theme: "setsubun",
    title: "子どもの恵方巻き、丸かぶりしても大丈夫？年齢別の切り方と具材の早見表",
    description:
      "消費者庁は、恵方巻きの海苔もかみ切りにくい食品の一つとして、小さく切り分けるよう呼びかけています。離乳期から小学生までの年齢別の食べ方、卵焼き・えび・いかなど具材別の早見表、園の給食の目安、予約で買いすぎを防ぐコツ、当日のチェックリストをまとめました。",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-21",
    image: {
      fv: "/images/articles/ehomaki-fv.webp",
      og: "/images/articles/ehomaki-og.jpg",
      alt: "木のまな板の上で切り分けた、卵焼き・きゅうり・ツナ入りの太巻きと、子ども用の小皿とフォーク、湯のみ、豆の入った木の升、ヒイラギの小枝を描いた水彩イラスト",
    },
  },
  {
    slug: "osechi",
    category: "gyouji",
    theme: "shogatsu",
    title: "おせち、子どもはどれを食べられる？料理別・年齢別の早見表と塩分の目安",
    description:
      "栗きんとん・伊達巻・黒豆・えび・おもちなど、おせちとお雑煮を料理別・年齢別の早見表に。かまぼこは100gで食塩2.5g、3〜5歳の1日の目標は3.5g未満など、塩分のグラフと、はちみつ・アレルギーの注意点、食べさせるときのチェックリストもまとめました。",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-20",
    image: {
      fv: "/images/articles/osechi-fv.webp",
      og: "/images/articles/osechi-og.jpg",
      alt: "朱色のお重に入ったかまぼこ・伊達巻・黒豆・栗きんとん・えび・紅白なますと、伊達巻と栗きんとんを少しずつのせた子ども用のお皿、スプーンとフォーク、松と南天の小枝を描いた水彩イラスト",
    },
  },
  {
    slug: "yofukashi",
    category: "gyouji",
    theme: "omisoka",
    title: "大晦日、子どもは何時に寝かせる？起きる時刻から逆算する早見表と、お正月のもどし方",
    description:
      "睡眠時間の目安は3〜5歳が10〜13時間、小学生が9〜12時間。元日に起きる時刻から寝る時刻を逆算できる早見表と、平日・休日の寝る時刻の調査グラフ、夜ふかしなしで楽しむ「おうち年越し」の例、お正月の生活リズムのもどし方をまとめました。",
    publishedAt: "2026-12-19",
    updatedAt: "2026-12-19",
    image: {
      fv: "/images/articles/yofukashi-fv.webp",
      og: "/images/articles/yofukashi-og.jpg",
      alt: "三日月と星が見える窓のそばで、キルトのふとんに入って眠るくまのぬいぐるみと、小さな台にのったランプ、湯気の立つマグカップを描いた水彩イラスト",
    },
  },
  {
    slug: "kazari",
    category: "gyouji",
    theme: "christmas",
    title: "クリスマスの飾りとおもちゃ、小さな子の誤飲・やけどを防ぐには？気をつけたい物の早見表とチェックリスト",
    description:
      "3歳児の口の大きさは直径約4cm。誤飲がいちばん多い6〜11か月をはじめ、年齢別の注意点を国のデータのグラフで確認できます。オーナメント・ボタン電池・磁石・キャンドルの早見表、飾りつけの安全チェックリスト、もしものときの相談先もまとめました。",
    publishedAt: "2026-12-18",
    updatedAt: "2026-12-18",
    image: {
      fv: "/images/articles/kazari-fv.webp",
      og: "/images/articles/kazari-og.jpg",
      alt: "木の台にのせた小さなクリスマスツリーとキャンドル、ふたつきの木箱、床に置いた布のサンタ人形とくまのぬいぐるみ、リボンのかかったプレゼント箱を描いた水彩イラスト",
    },
  },
  {
    slug: "choco",
    category: "gyouji",
    theme: "valentine",
    title: "子どものチョコ、カフェインはどのくらい？年齢別の目安と親子で楽しむバレンタイン手作りガイド",
    description:
      "チョコレートにはカフェインがふくまれ、カカオ分が高いほど多くなります。板チョコ1枚のカフェインと子どもの一日の目安をグラフと早見表でくらべ、年齢別の手作りの分担、友チョコ前に知りたいアレルギー表示もまとめました。",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    image: {
      fv: "/images/articles/choco-fv.webp",
      og: "/images/articles/choco-og.jpg",
      alt: "湯せんで溶かしたチョコのボウル、ハート型のチョコ型、手作りチョコを並べた網、カラフルなトッピングの小皿、リボンをかけたプレゼント袋を描いた水彩イラスト",
    },
  },
  {
    slug: "mamemaki",
    category: "gyouji",
    theme: "setsubun",
    title: "節分の豆は何歳から？5歳以下の子と安全に楽しむ豆まき 年齢別早見表",
    description:
      "消費者庁は、かたい豆やナッツ類を5歳以下の子どもに食べさせないよう呼びかけています。年齢別の豆まきの楽しみ方、豆のかわりに使えるもの、当日の安全チェックリストを表と図でまとめました。",
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
    image: {
      fv: "/images/articles/mamemaki-fv.webp",
      og: "/images/articles/mamemaki-og.jpg",
      alt: "木の升に入った豆、小分けの豆の袋、丸めた新聞紙のボール、笑顔の鬼のお面、ヒイラギの枝を描いた水彩イラスト",
    },
  },
  {
    slug: "otoshidama",
    category: "gyouji",
    theme: "shogatsu",
    title: "子どものお年玉、どう管理する？学年別の金額と「貯める・使う」の分け方",
    description:
      "全国約5万人の小・中・高校生への調査をもとに、学年別のお年玉の金額と、もらったお年玉をどうしているかを図にまとめました。親が預かる時期から自分で管理する時期まで、学年別の目安も紹介します。",
    publishedAt: "2026-12-08",
    updatedAt: "2026-12-08",
    image: {
      fv: "/images/articles/otoshidama-fv.webp",
      og: "/images/articles/otoshidama-og.jpg",
      alt: "紅白のぽち袋とピンクのぶたの貯金箱、がま口のおさいふ、小さな門松と梅の花のイラスト",
    },
  },
  {
    slug: "soba",
    category: "gyouji",
    theme: "omisoka",
    title: "年越しそば、子どもはいつから？はじめての日の選び方と、月齢別の大晦日アイデア",
    description:
      "そばは表示が義務づけられているアレルギーの原因食品のひとつ。はじめて食べさせる日の選び方と、月齢・年齢別の大晦日の楽しみ方を表にまとめました。",
    publishedAt: "2026-12-07",
    updatedAt: "2026-12-07",
    image: {
      fv: "/images/articles/soba-fv.webp",
      og: "/images/articles/soba-og.jpg",
      alt: "",
    },
  },
  {
    slug: "present",
    category: "gyouji",
    theme: "christmas",
    title: "クリスマスプレゼント、何歳に何をあげる？年齢別の選び方早見表",
    description:
      "0歳から小学4年生まで、年齢ごとの遊び方と選び方のコツを表にまとめました。予算の目安と、3歳未満のおもちゃの安全マークもあわせて確認できます。",
    publishedAt: "2026-12-07",
    updatedAt: "2026-12-07",
    image: {
      fv: "/images/articles/present-fv.webp",
      og: "/images/articles/present-og.jpg",
      alt: "クリスマスツリーの横に、年齢順に高くなるプレゼントの箱が並び、ガラガラや積み木、くまのぬいぐるみ、絵本、ボードゲーム、顕微鏡がのっているイラスト",
    },
  },
  {
    slug: "timing",
    category: "kosodate",
    theme: "photo",
    title: "七五三の記念写真はいつ撮るか",
    description:
      "前撮り・当日撮影・後撮りの特徴と、予約が取りやすい時期の目安を整理しました。",
    publishedAt: "2026-10-04",
    updatedAt: "2026-10-04",
    image: { fv: "/images/articles/timing-fv.webp", og: "/images/articles/timing-og.jpg", alt: "衣桁にかけた子ども用の着物と草履、千歳飴の袋、カメラのまわりに、桜の花びらと青葉と紅葉が舞う水彩風のイラスト" },
  },
  {
    slug: "cost",
    category: "kosodate",
    theme: "photo",
    title: "フォトスタジオの料金はどこで差が出るか",
    description:
      "撮影料・衣装・写真商品など料金の内訳と、予約前に確認しておくポイントをまとめました。",
    publishedAt: "2026-10-04",
    updatedAt: "2026-10-04",
    image: { fv: "/images/articles/cost-fv.webp", og: "/images/articles/cost-og.jpg", alt: "写真スタジオのカメラと照明、着物やドレスがかかったハンガーラック、アルバム、写真立て、がま口財布の水彩風のイラスト" },
  },
  {
    slug: "plan",
    category: "kosodate",
    theme: "photo",
    title: "七五三の撮影プランの選び方",
    description:
      "代表的な4つのプランタイプの特徴と、それぞれが向いている家庭を比較します。",
    publishedAt: "2026-10-04",
    updatedAt: "2026-10-04",
    image: { fv: "/images/articles/plan-fv.webp", og: "/images/articles/plan-og.jpg", alt: "桜・紅葉・鳥居・花束の絵が入った4つの額縁と、子ども用の着物、髪飾り、草履の水彩風のイラスト" },
  },
  {
    slug: "school",
    category: "kosodate",
    theme: "english",
    title: "小学校の英語は、何年生で何を学ぶか",
    description:
      "3・4年生の外国語活動と5・6年生の教科としての英語の違いを、授業時数と学習内容から整理しました。",
    publishedAt: "2026-10-06",
    updatedAt: "2026-10-06",
    image: { fv: "/images/articles/school-fv.webp", og: "/images/articles/school-og.jpg", alt: "黒板と桜の見える窓の前に、地球儀とノートがのった小学校の机と赤いランドセルがある水彩風のイラスト" },
  },
  {
    slug: "compare",
    category: "kosodate",
    theme: "english",
    title: "通学の教室とオンライン英会話の違い",
    description:
      "送迎・時間割・学習形式・親の関わりなど、通学とオンラインの特徴を比較しました。",
    publishedAt: "2026-10-06",
    updatedAt: "2026-10-06",
    image: { fv: "/images/articles/compare-fv.webp", og: "/images/articles/compare-og.jpg", alt: "左に自転車とレッスンバッグが置かれた教室の入口、右にノートパソコンとヘッドセットがあるリビングを並べた水彩風のイラスト" },
  },
  {
    slug: "consultation",
    category: "kosodate",
    theme: "english",
    title: "オンライン英会話の無料相談で確認すること",
    description:
      "入会前の無料相談や体験で確認しておきたい項目と、家庭側の準備をまとめました。",
    publishedAt: "2026-10-06",
    updatedAt: "2026-10-06",
    image: { fv: "/images/articles/consultation-fv.webp", og: "/images/articles/consultation-og.jpg", alt: "テーブルの上にノートパソコン、チェックリストのメモ、マグカップ、子ども用のヘッドセットが並んだ水彩風のイラスト" },
  },
];

export function getArticlesByTheme(
  category: string,
  theme: string
): Article[] {
  return articles.filter(
    (a) => a.category === category && a.theme === theme
  );
}

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
