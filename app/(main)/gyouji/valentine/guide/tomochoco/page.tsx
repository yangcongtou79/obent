import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { getArticle } from "@/content/articles";

const article = getArticle("tomochoco")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  openGraph: {
    title: `${article.title} | ${site.name}`,
    description: article.description,
    url: `${site.url}/gyouji/valentine/guide/tomochoco/`,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
    images: [{ url: article.image!.og, width: 1200, height: 630, alt: article.title }],
  },
  twitter: {
    card: "summary_large_image",
    images: [article.image!.og],
  },
};

function formatDate(iso: string) {
  return iso.replace(/-/g, "/");
}

/* ---------- データ（出典はページ下の「参考にした情報」） ---------- */

const SOURCE_IKOYO =
  "出典：いこーよファミリーラボ「子供のバレンタイン事情」（全国の保護者へのアンケート、2026年1月27日公開）。相手は友だちだけでなく、パパなど家族もふくみます。年齢ごとの回答人数は公表されていません。";
const SOURCE_KIDZANIA =
  "出典：キッザニア東京「バレンタインこどもアンケート調査」（2026年2月1日〜8日、施設内で3〜15歳のこども466人・16歳以上の大人787人が回答）。相手は複数回答。7〜9歳の数字は、発表された差（33.1ポイント）から編集部が計算しました。";

// 年齢別「贈った」割合（いこーよファミリーラボ 2026年）
const gaveByAge = [
  { label: "3歳", value: 34.1 },
  { label: "4歳", value: 34.5 },
  { label: "5歳", value: 28.8 },
  { label: "6歳", value: 42.6 },
  { label: "7歳", value: 53.7 },
  { label: "8歳", value: 48.6 },
  { label: "9歳", value: 46.9 },
  { label: "10歳", value: 22.7 },
  { label: "11歳", value: 38.5 },
  { label: "12歳", value: 25.0, text: "25.0" },
];

// 「友達」に渡すと答えた子（キッザニア東京 2026年）
const toFriends = [
  { label: "7〜9歳", value: 54.5 },
  { label: "10〜12歳", value: 87.6 },
];

// 年齢別の楽しみ方（調査の結果を参考に、編集部がまとめた目安）
const ages = [
  {
    age: "年少〜年長",
    icon: "🧸",
    color: "green",
    who: "家族が中心。友だちへは、約束した子がいるときだけ",
    how: "シールを貼る、袋に入れるなどをお手伝い",
    parent: "相手の家に、食べられる物を先に聞く",
  },
  {
    age: "小学1〜2年生",
    icon: "🎒",
    color: "yellow",
    who: "家族と、仲のいい友だち1〜3人から",
    how: "渡す子の名前を自分で書き出し、カードを書く",
    parent: "学校の決まりを確認。渡す日と場所は親どうしで決める",
  },
  {
    age: "小学3〜4年生",
    icon: "✏️",
    color: "red",
    who: "友だちがふえる時期。先に人数の上限を決める",
    how: "予算の中で、何をいくつ作るか考える",
    parent: "火や包丁を使うところは、そばで見守る",
  },
  {
    age: "小学5〜6年生",
    icon: "🎀",
    color: "blue",
    who: "友だちが主役。好きな人に渡したい子も",
    how: "買い物から後片づけまで、自分で計画する",
    parent: "相手がだれかは、聞き出しすぎずに見守る",
  },
] as const;

// 2027年の渡す日くらべ（編集部）
const days = [
  { day: "2月11日（木）", sub: "建国記念の日・祝日", icon: "🍳", color: "yellow", fit: "作る日・早めに渡す日", good: "学校が休みなので、親子でゆっくり作れる", care: "生クリームを使うお菓子は日持ちしにくい。早めに作るなら焼き菓子や市販品を" },
  { day: "2月12日（金）", sub: "多くの学校がある日", icon: "🏠", color: "blue", fit: "放課後に、いったん家に帰ってから", good: "近所の友だちなら、帰宅後に会いやすい", care: "学校に持って行かない。習い事の時間も確認" },
  { day: "2月13日（土）", sub: "前日", icon: "🎈", color: "green", fit: "友だちに渡す日", good: "午前に作って午後に渡す、もできる", care: "土曜授業や習い事がある子も。約束してから" },
  { day: "2月14日（日）", sub: "バレンタイン当日", icon: "💝", color: "red", fit: "家族と楽しむ日・友だちに渡す日", good: "当日の特別感がある。家族そろって食べやすい", care: "よその家は出かけていることも。とつぜんの訪問はさける" },
  { day: "2月15日（月）", sub: "翌日", icon: "🌙", color: "purple", fit: "会えなかった子に、放課後", good: "「おくれてごめんね」のひと言で大丈夫", care: "学校に持って行かない。手作りは保存できる日数を確認" },
] as const;

// 包み方くらべ（編集部）
const styles = [
  { name: "市販の個包装を小袋に", icon: "🍬", color: "green", work: "少ない", good: "原材料の表示を見て選べる。日持ちもしやすい", care: "外袋の表示が見えなくなるので、写真やメモで伝える" },
  { name: "市販品に、手作りカード", icon: "💌", color: "yellow", work: "少ない", good: "手作りの気持ちは、カードでしっかり伝わる", care: "書く枚数がふえるので、数日に分けて" },
  { name: "焼き菓子を手作り", icon: "🍪", color: "red", work: "多い", good: "一度にたくさん作りやすく、分けやすい", care: "小麦・卵・乳を使うことが多い。使った材料をカードに書く" },
  { name: "お菓子ではない物", icon: "✏️", color: "blue", work: "少ない", good: "アレルギーや保存の心配が少ない。シールやえんぴつなど", care: "高い物は、相手の家が気をつかうことも" },
] as const;

const steps = [
  { t: "学校の決まりを見る", d: "学校だよりや入学時のしおりで、お菓子や学習に使わない物の持ちこみについて確認します。わからなければ、連絡帳や電話で先生に。" },
  { t: "渡したい子を、本人が書き出す", d: "親が決めるより先に、「だれに、ありがとうを伝えたい？」と聞いてみてください。" },
  { t: "人数の上限と予算を決める", d: "「3人まで」「材料は家にある物と、あと1,000円まで」のように、数字で決めると迷いません。" },
  { t: "相手の家に、ひと言連絡", d: "渡してもいいか、食べられない物はないか、いつなら会えるか。この3つを聞いておくと安心です。" },
  { t: "渡す日と場所を決める", d: "学校の外で、暗くなる前に。小さい学年のうちは、大人がつきそうのがおすすめです。" },
];

const messages = [
  { scene: "渡す前に聞く", text: "「子どもがバレンタインのお菓子を渡したいと言っています。ご迷惑でなければ、食べられない物を教えてもらえますか？」" },
  { scene: "お返しの気づかいをへらす", text: "「子どもが楽しみで作ったものなので、お返しは気にしないでくださいね」" },
  { scene: "もらったとき", text: "「すてきなお菓子をありがとうございました。親子でうれしくいただきました」" },
  { scene: "交換をことわりたい", text: "「うちは今年、お菓子の交換はお休みにしています。お気持ちだけいただきますね。ありがとう」" },
];

const checklist = [
  { t: "学校や園に持って行かない約束をした", d: "決まりで止めていることがあります。渡すのは学校の外で、と子どもと決めておきましょう。" },
  { t: "相手の家に、アレルギーを聞いた", d: "子どもどうしの「だいじょうぶ」だけにせず、大人どうしで確かめます。" },
  { t: "使った材料をカードに書いた", d: "手作りのお菓子には、市販品のような表示がありません。小麦・卵・乳・ナッツなどを書いて添えます。" },
  { t: "小さなきょうだいがいる家には、ナッツをさけた", d: "消費者庁は、かたい豆やナッツ類を5歳以下の子に食べさせないよう呼びかけています。" },
  { t: "ほかの子の前で渡さない約束をした", d: "もらえなかった子が、さびしい思いをすることも。「ふたりのときに渡そうね」と伝えます。" },
  { t: "もらったら、家に帰って大人に見せる約束をした", d: "その場ですぐ食べずに持ち帰ると、材料やいたみがないかを確かめられます。" },
];

const schedule = [
  { when: "1月中", what: "学校の決まりを確認して、家族で話す", note: "「今年はやる？ やらない？」から。やらない、も立派な答えです" },
  { when: "2月1日〜7日", what: "渡す子・人数・予算を決め、相手の家に連絡", note: "箱や袋、カードもこの週に。人数が決まってから買うと、あまりません" },
  { when: "2月11日（木・祝）", what: "カード書きや、焼き菓子の試作", note: "はじめての手作りは、1回練習しておくと当日が楽になります" },
  { when: "2月13日（土）〜14日（日）", what: "作って、渡して、家族でも楽しむ", note: "2027年の当日は日曜日。渡す時間は約束しておきます" },
  { when: "3月14日（日）", what: "ホワイトデー", note: "お返しも、カードや小さなお菓子で気軽に" },
];

const faqs = [
  {
    q: "友チョコは何年生から？",
    a: "決まりはありません。いこーよファミリーラボの調査では、バレンタインに贈り物をした子は7歳がいちばん多く53.7%でした（相手は家族もふくみます）。小学館の読者アンケートでは、低学年の女の子は「家族」、高学年は「お友達」が1位です。お子さんが「渡したい」と言ったときが、始めどきです。",
  },
  {
    q: "クラス全員に渡したほうがいい？",
    a: "全員に渡さなくても大丈夫です。いこーよファミリーラボの調査では、渡す人数は1〜3人が主流で、20人以上に配るのはごく一部でした。一部の子にだけ渡すときは、ほかの子の前をさけて、そっと渡すように話しておきましょう。",
  },
  {
    q: "用意していないのに、もらってしまったら？",
    a: "まずは「ありがとう」で十分です。あわてて同じ日に返さなくても、後日カードを渡したり、3月14日のホワイトデーに小さなお菓子を渡したりできます。",
  },
  {
    q: "男の子も、友チョコを渡していい？",
    a: "もちろんです。キッザニア東京の調査では、男性の回答者の4割強が「渡す（予定がある）」と答えています（大人もふくみます）。ニフティキッズの調査では、男の子から渡す「逆チョコ」を「あり」と考える小中学生が約9割でした。",
  },
  {
    q: "うちだけやらないと、仲間はずれになる？",
    a: "いこーよファミリーラボの調査では、いちばん多い7歳でも、贈った子は約半分です。贈らなかった子も、同じくらいいます。「うちは家族で楽しむ日にしているよ」と、言い方を親子で決めておくと、子どもも答えやすくなります。",
  },
];

const sources = [
  { name: "いこーよファミリーラボ「小1で半数 バレンタインチョコデビュー」（2026年1月27日）", url: "https://iko-yo.net/articles/21814" },
  { name: "キッザニア東京「バレンタインこどもアンケート調査」プレスリリース（2026年2月11日、Kouboに掲載）", url: "https://koubo.jp/press-release/prtimes/c78157_r353" },
  { name: "小学館「JS研究所」プレスリリース（2026年5月22日）", url: "https://prtimes.jp/main/html/rd/p/000000036.000104282.html" },
  { name: "マイナビニュース「小中学生8割超が『好きな人がいる』と回答」（ニフティキッズ調査、2026年1月23日）", url: "https://news.mynavi.jp/article/20260123-4018857/" },
  { name: "苫小牧市立美園小学校「学年・学級でのお菓子等のお土産（差し入れ）の禁止について」（2023年4月24日）", url: "https://www.city.tomakomai.hokkaido.jp/files/00001100/00001164/0424%E5%9C%9F%E7%94%A3%E7%A6%81%E6%AD%A2.pdf" },
  { name: "消費者庁「Vol.644 硬い豆やナッツ類をはじめとする食品での窒息や誤嚥に注意！」（2024年1月22日）", url: "https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20240122/" },
  { name: "国立天文台 暦計算室「令和9年（2027）暦要項 国民の祝日」", url: "https://eco.mtk.nao.ac.jp/koyomi/yoko/2027/rekiyou271.html" },
];

/* ---------- 小さな部品 ---------- */

function Figure({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <figure className="w-card p-5 md:p-6 my-6">
      <figcaption className="round font-black text-[15px] mb-4" style={{ color: "var(--text-on)" }}>
        {title}
      </figcaption>
      {children}
      {note && (
        <p className="text-xs mt-4" style={{ color: "var(--text-dim)" }}>
          {note}
        </p>
      )}
    </figure>
  );
}

/** 横向きの棒グラフ（1種類のデータだけ） */
function BarList({ items, max, color, unit }: { items: { label: string; value: number; text?: string }[]; max: number; color: string; unit: string }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => {
        const text = i.text ?? `${i.value}`;
        return (
          <li key={i.label} title={`${i.label}：${text}${unit}`}>
            <div className="flex justify-between gap-3 text-[13px] mb-1">
              <span>{i.label}</span>
              <span className="font-bold tabular-nums shrink-0">{text}{unit}</span>
            </div>
            <div className="h-3 rounded-full" style={{ background: "var(--bg-soft)" }}>
              <div className="h-3 rounded-full" style={{ width: `${(i.value / max) * 100}%`, background: color }} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

const h2 = "text-xl font-bold text-zinc-800 mb-4";
const th = "text-left p-3 border border-zinc-200 font-semibold";
const td = "p-3 border border-zinc-200 align-top";

export default function TomochocoPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <nav aria-label="パンくずリスト" className="text-sm text-zinc-500 mb-8">
        <ol className="flex flex-wrap gap-1 items-center">
          <li><Link href="/" className="hover:underline">ホーム</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/gyouji/" className="hover:underline">年中行事</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/gyouji/valentine/" className="hover:underline">バレンタイン</Link></li>
          <li aria-hidden="true">/</li>
          <li className="text-zinc-800">{article.title}</li>
        </ol>
      </nav>

      <article>
        <header className="mb-8">
          <span className="w-eyebrow">🍫 バレンタイン</span>
          <h1 className="text-2xl md:text-[28px] font-bold text-zinc-800 mt-1.5 mb-3 leading-snug">{article.title}</h1>
          <div className="flex flex-wrap gap-4 text-xs text-zinc-500">
            <span>公開：<time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time></span>
            <span>更新：<time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time></span>
          </div>
        </header>

        <Image
          src={article.image!.fv}
          alt={article.image!.alt}
          width={1600}
          height={900}
          priority
          sizes="(min-width: 768px) 736px, 100vw"
          className="w-full h-auto rounded-[22px] mb-8"
          style={{ boxShadow: "var(--shadow)" }}
        />

        <div className="summary-box">
          <p className="text-sm font-semibold mb-3" style={{ color: "var(--text-on)" }}>この記事のポイント</p>
          <ul className="space-y-1.5 text-sm text-zinc-600">
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>2027年の2月14日は<strong>日曜日</strong>。友だちに渡すなら、<strong>13日（土）か14日（日）に、約束してから</strong>が動きやすい日です</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>贈り物をした子がいちばん多いのは<strong>7歳で53.7%</strong>。渡さない子も、約半分います</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>渡す人数は<strong>1〜3人が主流</strong>という調査も。クラス全員に配らなくて大丈夫です</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>先に確認したいのは、<strong>学校の決まり</strong>と<strong>相手の家のアレルギー</strong>の2つ</span></li>
          </ul>
        </div>

        <div className="prose-content space-y-10 text-zinc-700 leading-relaxed">
          <section>
            <h2 className={`${h2} mt-2`}>2027年は日曜日。いつ渡す？ 日にち別の早見表</h2>
            <p>
              「友チョコを渡したい」と子どもに言われて、まず迷うのが渡す日。2027年のバレンタインは日曜日で、学校はお休みです。その前の<strong>11日（木）は祝日</strong>なので、作る日と渡す日を分けることもできます。
            </p>

            <ul className="sm:hidden mt-5 space-y-3">
              {days.map((a) => (
                <li key={a.day} className={`c-${a.color} w-card overflow-hidden`}>
                  <p className="c-tag round font-black px-4 py-2.5 flex flex-wrap items-center gap-2">
                    <span aria-hidden="true">{a.icon}</span>
                    {a.day}
                    {a.sub && <span className="text-xs font-bold opacity-80">（{a.sub}）</span>}
                  </p>
                  <dl className="px-4 py-3 text-sm space-y-2">
                    <div><dt className="text-xs font-bold text-zinc-500">向いていること</dt><dd>{a.fit}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">いいところ</dt><dd>{a.good}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">気をつけること</dt><dd>{a.care}</dd></div>
                  </dl>
                </li>
              ))}
            </ul>

            <div className="table-scroll mt-5 hidden sm:block">
              <table className="w-full text-sm border-collapse border border-zinc-200 min-w-[680px]">
                <thead>
                  <tr>
                    <th scope="col" className={`${th} w-[160px]`}>日にち</th>
                    <th scope="col" className={th}>向いていること</th>
                    <th scope="col" className={th}>いいところ</th>
                    <th scope="col" className={th}>気をつけること</th>
                  </tr>
                </thead>
                <tbody>
                  {days.map((a) => (
                    <tr key={a.day}>
                      <th scope="row" className="text-left p-3 border border-zinc-200 align-top font-bold">
                        <span aria-hidden="true">{a.icon}</span> {a.day}
                        {a.sub && <span className="block text-xs font-normal text-zinc-500 mt-0.5">{a.sub}</span>}
                      </th>
                      <td className={td}>{a.fit}</td>
                      <td className={td}>{a.good}</td>
                      <td className={td}>{a.care}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              日付は国立天文台の暦要項をもとにしています。向き・不向きは編集部の目安です。手作りのお菓子は、種類によって保存できる日数がちがいます。
            </p>
            <p className="mt-3">
              チョコの種類別の保存のしかたは、<Link href="/gyouji/valentine/guide/eisei/" className="underline underline-offset-2">手作りチョコの衛生と保存の早見表</Link>にまとめています。
            </p>
          </section>

          <section>
            <h2 className={h2}>友チョコは何歳から？ 7歳で約半分がバレンタインデビュー</h2>
            <p>
              保護者に聞いた調査では、バレンタインに贈り物をした子の割合は<strong>小学校に入るころにふえ、7歳で53.7%</strong>。10歳ではいったん22.7%に下がります。
            </p>
            <Figure title="バレンタインに贈り物をした子の割合（年齢別）" note={SOURCE_IKOYO}>
              <BarList items={gaveByAge} max={60} color="var(--accent)" unit="%" />
            </Figure>
            <p>
              一方で、相手を「友達」と答える子は、学年が上がるとふえるようです。キッザニア東京の調査では、<strong>10〜12歳の87.6%が「友達」に渡す</strong>と答えました。
            </p>
            <Figure title="バレンタインに「友達」へ渡すと答えた子の割合" note={SOURCE_KIDZANIA}>
              <BarList items={toFriends} max={100} color="var(--green)" unit="%" />
            </Figure>
            <p>
              小学館の女の子向け雑誌の読者アンケートでも、<strong>低学年の1位は「家族」、高学年の1位は「お友達」</strong>（52.4%）でした。まずは家族から始めて、友だちへ広がっていく。そんな流れが見えてきます。
            </p>
          </section>

          <section>
            <h2 className={h2}>学年別 友チョコの楽しみ方 早見表</h2>
            <p>
              だれに渡すか、どこまで自分でやるか。学年に合わせて、少しずつまかせていきましょう。
            </p>

            <ul className="sm:hidden mt-5 space-y-3">
              {ages.map((a) => (
                <li key={a.age} className={`c-${a.color} w-card overflow-hidden`}>
                  <p className="c-tag round font-black px-4 py-2.5 flex flex-wrap items-center gap-2">
                    <span aria-hidden="true">{a.icon}</span>
                    {a.age}
                  </p>
                  <dl className="px-4 py-3 text-sm space-y-2">
                    <div><dt className="text-xs font-bold text-zinc-500">渡す相手</dt><dd>{a.who}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">子どもがすること</dt><dd>{a.how}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">親がすること</dt><dd>{a.parent}</dd></div>
                  </dl>
                </li>
              ))}
            </ul>

            <div className="table-scroll mt-5 hidden sm:block">
              <table className="w-full text-sm border-collapse border border-zinc-200 min-w-[680px]">
                <thead>
                  <tr>
                    <th scope="col" className={`${th} w-[160px]`}>学年</th>
                    <th scope="col" className={th}>渡す相手</th>
                    <th scope="col" className={th}>子どもがすること</th>
                    <th scope="col" className={th}>親がすること</th>
                  </tr>
                </thead>
                <tbody>
                  {ages.map((a) => (
                    <tr key={a.age}>
                      <th scope="row" className="text-left p-3 border border-zinc-200 align-top font-bold">
                        <span aria-hidden="true">{a.icon}</span> {a.age}
                      </th>
                      <td className={td}>{a.who}</td>
                      <td className={td}>{a.how}</td>
                      <td className={td}>{a.parent}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              調査の結果を参考に、編集部がまとめた目安です。お子さんの性格や、ご家庭の考え方に合わせてください。
            </p>
          </section>

          <section>
            <h2 className={h2}>何人に渡す？ 「1〜3人」が主流という調査も</h2>
            <p>
              いこーよファミリーラボの調査では、渡す人数は<strong>1〜3人が主流</strong>。20人以上に配るのは、ごく一部でした。
            </p>
            <p className="mt-3">
              ただ、キッザニア東京で子ども本人に聞いた調査では、約半数が<strong>「たくさん渡す予定（5個以上）」</strong>と答えています。聞いた相手や場所がちがうので、単純にはくらべられませんが、<strong>子どもは「たくさん渡したい」と思っている</strong>かもしれません。作りはじめる前に、人数を話し合っておくと安心です。
            </p>
            <h3 className="font-bold text-zinc-800 mt-8 mb-2">渡すまでの 5ステップ</h3>
            <ol className="relative mt-6 ml-3 pl-6 space-y-5" style={{ borderLeft: "3px solid var(--accent-soft)" }}>
              {steps.map((t, i) => (
                <li key={t.t} className="relative">
                  <span
                    className="absolute -left-[35px] top-0.5 grid place-items-center w-5 h-5 rounded-full text-[10px] font-black text-white"
                    style={{ background: i === steps.length - 1 ? "var(--green)" : "var(--accent)" }}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <p className="round font-black text-zinc-800">{t.t}</p>
                  <p className="text-sm mt-0.5 text-zinc-500">{t.d}</p>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className={h2}>学校に持って行っていい？ まず決まりを確認</h2>
            <p>
              お菓子の持ちこみは、学校ごとに決まりがあります。たとえば北海道苫小牧市のある小学校では、<strong>食物アレルギーのある子の安全などを理由に、お菓子などのお土産の持ちこみを禁止</strong>しています。バレンタインについてのお知らせではありませんが、友チョコにも通じる考え方です。
            </p>
            <p className="mt-3">
              学校の決まりがはっきりしないときも、<strong>渡すのは学校の外で</strong>と決めておくと、落とし物やトラブルをさけやすくなります。登下校の道や習い事の教室で渡したいときも、先に確認しておきましょう。
            </p>
          </section>

          <section>
            <h2 className={h2}>手作り？ 市販？ 渡し方くらべ</h2>
            <p>
              キッザニア東京の調査では、<strong>子どもの72.2%が「手作りする」</strong>と答えました。でも、手作りでなくても気持ちは伝わります。準備にかけられる時間で選んでみてください。
            </p>

            <ul className="sm:hidden mt-5 space-y-3">
              {styles.map((a) => (
                <li key={a.name} className={`c-${a.color} w-card overflow-hidden`}>
                  <p className="c-tag round font-black px-4 py-2.5 flex flex-wrap items-center gap-2">
                    <span aria-hidden="true">{a.icon}</span>
                    {a.name}
                  </p>
                  <dl className="px-4 py-3 text-sm space-y-2">
                    <div><dt className="text-xs font-bold text-zinc-500">手間</dt><dd>{a.work}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">いいところ</dt><dd>{a.good}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">気をつけること</dt><dd>{a.care}</dd></div>
                  </dl>
                </li>
              ))}
            </ul>

            <div className="table-scroll mt-5 hidden sm:block">
              <table className="w-full text-sm border-collapse border border-zinc-200 min-w-[680px]">
                <thead>
                  <tr>
                    <th scope="col" className={`${th} w-[160px]`}>渡し方</th>
                    <th scope="col" className={th}>手間</th>
                    <th scope="col" className={th}>いいところ</th>
                    <th scope="col" className={th}>気をつけること</th>
                  </tr>
                </thead>
                <tbody>
                  {styles.map((a) => (
                    <tr key={a.name}>
                      <th scope="row" className="text-left p-3 border border-zinc-200 align-top font-bold">
                        <span aria-hidden="true">{a.icon}</span> {a.name}
                      </th>
                      <td className={td}>{a.work}</td>
                      <td className={td}>{a.good}</td>
                      <td className={td}>{a.care}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              手間の多さは、編集部の目安です。
            </p>
            <p className="mt-3">
              アレルギー表示の見方と、年齢別の手作りの分担は、<Link href="/gyouji/valentine/guide/choco/" className="underline underline-offset-2">子どものチョコとカフェイン、手作りガイド</Link>で紹介しています。
            </p>
          </section>

          <section>
            <h2 className={h2}>そのまま使える 親どうしのひと言メッセージ</h2>
            <p>
              相手の家への連絡は、短くて大丈夫。言いにくい「お返し」や「おことわり」も、先に言葉を用意しておくと気が楽です。
            </p>
            <ul className="mt-5 space-y-3">
              {messages.map((m) => (
                <li key={m.scene} className="w-card p-4">
                  <p className="text-xs font-bold text-zinc-500">{m.scene}</p>
                  <p className="mt-1">{m.text}</p>
                </li>
              ))}
            </ul>
            <p className="text-xs mt-3 text-zinc-500">
              文例は、編集部がまとめたものです。
            </p>
          </section>

          <section>
            <h2 className={h2}>渡す前の 友チョコ安心チェックリスト</h2>
            <ul className="space-y-3 mt-4">
              {checklist.map((c) => (
                <li key={c.t} className="w-card p-4 flex gap-3">
                  <span className="c-red c-tag grid place-items-center w-6 h-6 rounded-full text-xs font-black shrink-0 mt-0.5" aria-hidden="true">✓</span>
                  <div>
                    <p className="font-bold text-zinc-800">{c.t}</p>
                    <p className="text-sm mt-1">{c.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className={h2}>バレンタインまでの準備スケジュール</h2>
            <ol className="relative mt-6 ml-3 pl-6 space-y-5" style={{ borderLeft: "3px solid var(--accent-soft)" }}>
              {schedule.map((t, i) => (
                <li key={t.when} className="relative">
                  <span
                    className="absolute -left-[35px] top-0.5 grid place-items-center w-5 h-5 rounded-full text-[10px] font-black text-white"
                    style={{ background: i === schedule.length - 1 ? "var(--green)" : "var(--accent)" }}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <p className="round font-black text-zinc-800">{t.when}</p>
                  <p className="font-semibold mt-0.5">{t.what}</p>
                  <p className="text-sm mt-0.5 text-zinc-500">{t.note}</p>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className={h2}>よくある質問</h2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="w-card p-4 group">
                  <summary className="font-bold text-zinc-800 cursor-pointer list-none flex justify-between gap-3">
                    Q. {f.q}
                    <span className="c-red c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                  </summary>
                  <p className="text-sm mt-3">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section>
            <h2 className={h2}>まとめ</h2>
            <p>
              友チョコは、たくさん配ることより「ありがとう」を伝える練習。人数も、手作りかどうかも、おうちに合った形で大丈夫です。2027年は日曜日のバレンタイン。親子で相談しながら、のんびり準備を楽しんでくださいね。
            </p>
          </section>

          <section>
            <h2 className={h2}>参考にした情報</h2>
            <ul className="space-y-2 text-sm">
              {sources.map((s) => (
                <li key={s.url} className="flex gap-2">
                  <span className="shrink-0" aria-hidden="true">·</span>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:opacity-80 break-all">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-xs mt-3 text-zinc-500">
              この記事は、子どもとの行事の楽しみ方についての一般的な情報です。学校や園の決まりは、それぞれの学校・園に確認してください。アレルギーのことで心配なときは、かかりつけの医師に相談してください。
            </p>
          </section>
        </div>

        <div className="mt-10 pt-6" style={{ borderTop: "1px solid var(--border)" }}>
          <Link href="/gyouji/valentine/" className="text-sm hover:underline" style={{ color: "var(--text-dim)" }}>
            ← バレンタイントップへ戻る
          </Link>
        </div>
      </article>
    </div>
  );
}
