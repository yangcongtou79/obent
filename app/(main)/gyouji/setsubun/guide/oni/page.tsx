import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { getArticle } from "@/content/articles";

const article = getArticle("oni")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  openGraph: {
    title: `${article.title} | ${site.name}`,
    description: article.description,
    url: `${site.url}/gyouji/setsubun/guide/oni/`,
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

const SOURCE_SURVEY =
  "出典：いこーよファミリーラボ「発表！節分・豆まきランキング2026」（全国の子育て世帯へのインターネットアンケート、2025年12月）。";
const SOURCE_GHOST =
  "出典：富田昌平・小澤瑞希「幼児はお化けをどのように認識しているのか？」三重大学教育学部研究紀要 第71巻（2020年）。津市内の幼稚園1園の59名（年少17名・年中22名・年長20名）に聞いた結果。人数が少ないため、全国の割合ではありません。";
const SOURCE_FEAR =
  "出典：富田昌平「幼児期における恐怖対象の発達的変化」三重大学教育学部研究紀要 第68巻（2017年）。保育園の年中・年長児55名に、5つのものが「怖いか」を1つずつ聞いた結果。鬼については聞いていません。";

// 豆まきのときの子どもの反応（いこーよファミリーラボ 2026年版）
const reactions = [
  { label: "楽しんでいた", value: 56.28 },
  { label: "少し怖がりつつも立ち向かっていた", value: 5.93 },
  { label: "怖がって泣いてしまった", value: 5.93 },
  { label: "特に関心がなさそうだった", value: 3.86 },
];

// 家庭での鬼役（同上。上位と、鬼に関する回答だけを抜き出し）
const roles = [
  { label: "パパが鬼役", value: 35.17 },
  { label: "鬼役は立てず、形だけ豆をまく", value: 25.79 },
  { label: "子ども自身が鬼のお面をかぶる", value: 4.41 },
  { label: "ママが鬼役をすることが多い", value: 4.14 },
  { label: "壁に鬼の絵やお面を貼って豆をまく", value: 3.17 },
];

// 「お化けに会ったことがある」と答えた子（富田・小澤 2020）
const ghosts = [
  { label: "年少児（平均4歳2か月）", value: 47 },
  { label: "年中児（平均5歳0か月）", value: 23 },
  { label: "年長児（平均5歳11か月）", value: 15 },
];

// 「怖い」と答えた子の割合（富田 2017）
const fears = [
  { label: "お化け", value: 69 },
  { label: "幽霊", value: 69 },
  { label: "動物・虫", value: 51 },
  { label: "暗闇", value: 51 },
  { label: "注射", value: 51 },
];

// 年齢別の鬼の出し方（研究の結果を参考に、編集部がまとめた目安）
const ages = [
  {
    age: "0〜1歳",
    sub: "知らない人が苦手な時期",
    icon: "🍼",
    color: "green",
    oni: "鬼は出さない。笑顔の鬼の絵を見るくらいで",
    play: "だっこで、大人の「福は内」をながめる",
    word: "「まめまき、たのしいね」",
  },
  {
    age: "2〜3歳",
    sub: "想像のものが怖くなるころ",
    icon: "🧸",
    color: "yellow",
    oni: "壁に貼った鬼の絵。お面は、顔につけず手に持って見せる",
    play: "紙のボールを、絵に向かってぽいっと投げる",
    word: "「これは紙でつくったお面だよ」",
  },
  {
    age: "4〜5歳",
    sub: "本物かどうか、考えはじめるころ",
    icon: "🖍️",
    color: "red",
    oni: "目の前でお面をつける。やさしい鬼が、すぐ退場",
    play: "お面を自分で作る。鬼役と豆まき役を交代する",
    word: "「だれが鬼をやる？ 先にきめよう」",
  },
  {
    age: "小学生",
    sub: "",
    icon: "🎒",
    color: "blue",
    oni: "本人と相談して決める。怖いのが苦手なら無理にしない",
    play: "鬼役や進行役をまかせる。下の子を助ける係もおすすめ",
    word: "「小さい子が泣かない鬼って、どんな鬼かな」",
  },
];

// 鬼の出し方くらべ（編集部）
const styles = [
  { name: "絵を壁に貼る", icon: "🖼️", color: "green", scary: "ひかえめ", good: "動かない・声を出さないので、自分のペースで近づける", care: "子どもが描いた絵なら、なお親しみやすい" },
  { name: "ぬいぐるみが鬼", icon: "🧸", color: "yellow", scary: "ひかえめ", good: "いつもの友だちが鬼役。角をつけるだけで準備できる", care: "お気に入りの子に投げるのをいやがるときは、別の物で" },
  { name: "子どもが鬼", icon: "👦", color: "blue", scary: "ひかえめ", good: "追いかけられる側ではなく、鬼になりきる側になれる", care: "お面で前が見えにくい。走らない・家具のそばをさける" },
  { name: "目の前で変身するパパ・ママ", icon: "🎭", color: "red", scary: "ふつう", good: "「中の人」がわかったまま遊べる", care: "とちゅうで怖がったら、すぐお面を外して顔を見せる" },
  { name: "とつぜん現れる本格的な鬼", icon: "👹", color: "purple", scary: "強め", good: "もり上がるのは、怖いのを楽しめる子だけ", care: "小さい子や怖がりの子がいる家では見送るのが無難" },
];

const steps = [
  { t: "鬼をストップ", d: "すぐにお面を外して、鬼の声や音も止めます。「もう少しだから」と続けないのがポイント。" },
  { t: "だっこして、気持ちを言葉にする", d: "「こわかったね」「びっくりしたね」と、そのまま受けとめます。" },
  { t: "タネあかしをする", d: "お面の表とうらを見せて「紙のお面だよ」「パパだったよ」。さわりたがったら、さわらせてあげて。" },
  { t: "「福は内」で終わる", d: "落ち着いたら「もう鬼は帰ったよ。福がきたね」。好きなおやつや恵方巻きで、楽しい気持ちでしめくくります。" },
];

const words = [
  { ng: "「泣いたら鬼が来るよ」", ok: "「泣いてもいいよ。ママがいるよ」" },
  { ng: "「言うことを聞かないと、鬼に電話するよ」", ok: "「おもちゃを片づけたら、いっしょに豆まきしよう」" },
  { ng: "「お兄ちゃんなのに、こわいの？」", ok: "「こわいよね。ここから見ていようか」" },
  { ng: "「ほら、鬼に豆を投げておいで！」", ok: "「投げる？ それとも、ママが投げるのを見る？」" },
];

const checklist = [
  { t: "鬼を出すか、子どもに聞いた", d: "「鬼さん、来てもいい？ 絵だけにする？」と先に聞くと、心の準備ができます。" },
  { t: "鬼役の大人と、やめる合図を決めた", d: "泣いたらすぐお面を外す、と先に話しておくと、当日あわてません。" },
  { t: "部屋は明るいままにした", d: "暗い部屋を怖がる子は少なくありません。電気を消す演出は、なしでも十分楽しめます。" },
  { t: "お面で走らないと約束した", d: "消費者庁には、鬼のお面をかぶったまま遊んでいた3歳の子が、つまずいて家具に口元をぶつけた事例が寄せられています。" },
  { t: "投げる物は、紙のボールか小袋の豆にした", d: "消費者庁は、かたい豆やナッツ類を5歳以下の子に食べさせないよう呼びかけています。まいた豆は、すぐに片づけましょう。" },
  { t: "園の豆まきのことを、先生に伝えた", d: "とても怖がる子なら、「離れて見ていてもいいですか」と前もって相談しておくと安心です。" },
];

const schedule = [
  { when: "1月中旬", what: "鬼の絵本や歌で、鬼と「顔見知り」に", note: "怖がったら、そのページはとばして大丈夫。笑っている鬼が出てくるものから" },
  { when: "1月下旬", what: "お面や鬼の絵を、親子で作る", note: "色や顔は子どもにおまかせ。にっこり顔の鬼にすると、怖さがやわらぎます" },
  { when: "2月1日〜2日", what: "当日のやり方を、子どもに話しておく", note: "だれが鬼をするか、いつ終わるかまで伝えて、びっくりをへらします" },
  { when: "2月3日（水）節分", what: "明るい部屋で、短く豆まき", note: "園で豆まきをしてきた日は、つかれていることも。家では「福は内」だけでも" },
];

const faqs = [
  {
    q: "怖がるのは何歳まで？",
    a: "「何歳まで」とは言いきれません。三重大学の研究では、保育園の年長児でも、怖いものが「ある」と答えた子は25名中18名いました（年中児は25名中24名）。怖いものの中身は、年齢とともに変わっていくとされています。お子さんのペースで大丈夫です。",
  },
  {
    q: "鬼役なしの豆まきでも、節分になる？",
    a: "なります。いこーよファミリーラボの調査では、「鬼役は立てず、形だけ豆をまく」という家庭が25.79%で、「パパが鬼役」（35.17%）の次に多い答えでした。窓や玄関に向かって「鬼は外、福は内」と言うだけでも、りっぱな豆まきです。",
  },
  {
    q: "園の豆まきで大泣きしたみたい。どうすればいい？",
    a: "「こわかったね。よく帰ってきたね」と受けとめて、家では鬼を出さずにすごすのがおすすめです。鬼の話をしたがったら、聞いてあげてください。眠れない、園に行きたがらないなどが続くときは、園の先生や、かかりつけの小児科に相談してみましょう。",
  },
  {
    q: "きょうだいで、上の子は鬼を楽しみたいときは？",
    a: "上の子に鬼役をお願いするか、下の子が別の部屋にいる間に、短く鬼を出す方法があります。下の子には「見る・見ない」を選ばせてあげると、どちらもがまんせずにすみます。",
  },
  {
    q: "2027年の節分はいつ？",
    a: "2月3日（水）です（国立天文台）。平日なので、夕ごはんの前後に10分だけ、と決めておくと、小さな子もつかれにくくなります。",
  },
];

const sources = [
  { name: "いこーよファミリーラボ「発表！節分・豆まきランキング2026」", url: "https://iko-yo.net/articles/21656" },
  { name: "富田昌平「幼児期における恐怖対象の発達的変化」三重大学教育学部研究紀要 第68巻（2017年）", url: "https://mie-u.repo.nii.ac.jp/record/11188/files/20C17997.pdf" },
  { name: "富田昌平・小澤瑞希「幼児はお化けをどのように認識しているのか？」三重大学教育学部研究紀要 第71巻（2020年）", url: "https://mie-u.repo.nii.ac.jp/record/13735/files/2020BS0038.pdf" },
  { name: "消費者庁「Vol.678 節分を安全に過ごしましょう」（2026年1月30日）", url: "https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20260130" },
  { name: "奈良市の園のおたより「おにはそと！ふくはうち！」（令和8年2月）", url: "https://www.city.nara.lg.jp/uploaded/attachment/205955.pdf" },
  { name: "国立天文台 暦計算室「令和9年（2027）暦要項 二十四節気および雑節」", url: "https://eco.mtk.nao.ac.jp/koyomi/yoko/2027/rekiyou272.html" },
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

export default function OniPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <nav aria-label="パンくずリスト" className="text-sm text-zinc-500 mb-8">
        <ol className="flex flex-wrap gap-1 items-center">
          <li><Link href="/" className="hover:underline">ホーム</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/gyouji/" className="hover:underline">年中行事</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/gyouji/setsubun/" className="hover:underline">節分</Link></li>
          <li aria-hidden="true">/</li>
          <li className="text-zinc-800">{article.title}</li>
        </ol>
      </nav>

      <article>
        <header className="mb-8">
          <span className="w-eyebrow">👹 節分</span>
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
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>鬼を怖がるのは、めずらしいことではありません。<strong>想像と現実の区別は、育っていくとちゅう</strong>です</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span><strong>2〜3歳は「壁に貼った鬼の絵」、4〜5歳は「目の前でお面をつける鬼」</strong>から始めるのがおすすめ</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span><strong>鬼役を立てない家庭は25.79%</strong>。「パパが鬼役」の次に多い答えでした</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>泣いてしまったら、<strong>鬼をストップ → だっこ → タネあかし → 「福は内」</strong>の順で</span></li>
          </ul>
        </div>

        <div className="prose-content space-y-10 text-zinc-700 leading-relaxed">
          <section>
            <h2 className={`${h2} mt-2`}>年齢別 「鬼の出し方」早見表</h2>
            <p className="">
              「パパが鬼のお面で登場したら、大泣きされた」「園の豆まきのあと、鬼の話をするだけで涙目に」。節分の時期の、子育て家庭のあるあるです。楽しい思い出にしたいから、<strong>お子さんの年齢に合わせて、鬼の出し方を変えてみませんか</strong>。
            </p>

            <ul className="sm:hidden mt-5 space-y-3">
              {ages.map((a) => (
                <li key={a.age} className={`c-${a.color} w-card overflow-hidden`}>
                  <p className="c-tag round font-black px-4 py-2.5 flex flex-wrap items-center gap-2">
                    <span aria-hidden="true">{a.icon}</span>
                    {a.age}
                    {a.sub && <span className="text-xs font-bold opacity-80">（{a.sub}）</span>}
                  </p>
                  <dl className="px-4 py-3 text-sm space-y-2">
                    <div><dt className="text-xs font-bold text-zinc-500">鬼の出し方</dt><dd>{a.oni}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">遊び方</dt><dd>{a.play}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">声かけの例</dt><dd>{a.word}</dd></div>
                  </dl>
                </li>
              ))}
            </ul>

            <div className="table-scroll mt-5 hidden sm:block">
              <table className="w-full text-sm border-collapse border border-zinc-200 min-w-[680px]">
                <thead>
                  <tr>
                    <th scope="col" className={`${th} w-[150px]`}>年齢</th>
                    <th scope="col" className={th}>鬼の出し方</th>
                    <th scope="col" className={th}>遊び方</th>
                    <th scope="col" className={th}>声かけの例</th>
                  </tr>
                </thead>
                <tbody>
                  {ages.map((a) => (
                    <tr key={a.age}>
                      <th scope="row" className="text-left p-3 border border-zinc-200 align-top font-bold">
                        <span aria-hidden="true">{a.icon}</span> {a.age}
                        {a.sub && <span className="block text-xs font-normal text-zinc-500 mt-0.5">{a.sub}</span>}
                      </th>
                      <td className={td}>{a.oni}</td>
                      <td className={td}>{a.play}</td>
                      <td className={td}>{a.word}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              幼児の「怖いもの」についての研究を参考に、編集部がまとめた目安です。怖がり方には個人差があります。年齢より、お子さんの様子を優先してください。
            </p>
          </section>

          <section>
            <h2 className={h2}>なぜ怖がる？ 小さな子には「本物」に近いから</h2>
            <p className="">
              大人には「お面をつけたパパ」でも、小さな子には本物の鬼に見えていることがあります。三重大学の研究グループが幼稚園児に「お化けに会ったことある？」と聞いたところ、<strong>年少児では約半数が「会ったことがある」</strong>と答えました。
            </p>
            <Figure title="「お化けに会ったことがある」と答えた子の割合" note={SOURCE_GHOST}>
              <BarList items={ghosts} max={60} color="var(--accent)" unit="%" />
            </Figure>
            <p className="">
              研究では、この時期は夢や想像と現実の区別がまだはっきりしておらず、<strong>感じた怖さは本人にとって現実の怖さと変わらないだろう</strong>と考えられています。「本物じゃないよ」と言うだけでは、すぐに安心できないのも自然なことです。
            </p>
            <p className="mt-3">
              別の研究では、年中・年長児に5つのものについて「怖い？」とたずねています。お化けは約7割、暗闇も約半数の子が「怖い」と答えました。鬼について聞いた数字ではありませんが、<strong>暗い部屋から、とつぜん鬼が出てくる演出</strong>が苦手な子がいるのも、うなずけます。
            </p>
            <Figure title="「怖い」と答えた年中・年長児の割合" note={SOURCE_FEAR}>
              <BarList items={fears} max={100} color="var(--accent)" unit="%" />
            </Figure>
            <p className="">
              同じ研究の保護者への調査では、着ぐるみなどの<strong>「被り物・動く人形」を怖がるという答えは、年少・年中児だけ</strong>に見られました。お面の鬼も、少し大きくなると「中に人がいる」とわかって楽しめる子がふえていきそうです。
            </p>
          </section>

          <section>
            <h2 className={h2}>ほかの家はどうしてる？ 「鬼なし」も4軒に1軒</h2>
            <p className="">
              子育て世帯への調査で、家庭での鬼役をたずねた結果がこちらです。いちばん多いのはパパ。でも、<strong>鬼役を立てない家庭も25.79%</strong>ありました。
            </p>
            <Figure title="家庭での豆まき、鬼役はだれ？" note={SOURCE_SURVEY + "鬼の出し方に関する答えだけをのせています。ほかに「家庭で豆まきはやらない」22.62%、「その他」4.55%。"}>
              <BarList items={roles} max={50} color="var(--green)" unit="%" />
            </Figure>
            <p className="">
              豆まきのときの子どもの様子は、「楽しんでいた」が半分以上。一方で、「怖がって泣いてしまった」「少し怖がりつつも立ち向かっていた」という答えも、それぞれ5.93%ありました。
            </p>
            <Figure title="豆まきのときの子どもの反応" note={SOURCE_SURVEY + "年齢別の数字ではありません。ほかに「家庭で豆まきはやらない」26.21%、「その他」1.79%。"}>
              <BarList items={reactions} max={70} color="var(--green)" unit="%" />
            </Figure>
          </section>

          <section>
            <h2 className={h2}>怖さで選ぶ 鬼の出し方くらべ</h2>
            <p className="">
              鬼は「出す・出さない」の2つだけではありません。<strong>上にあるものほど、怖さはひかえめ</strong>です。はじめての年は、いちばん上から試してみてください。
            </p>

            <ul className="sm:hidden mt-5 space-y-3">
              {styles.map((s) => (
                <li key={s.name} className={`c-${s.color} w-card overflow-hidden`}>
                  <p className="c-tag round font-black px-4 py-2.5 flex flex-wrap items-center gap-2">
                    <span aria-hidden="true">{s.icon}</span>
                    {s.name}
                    
                  </p>
                  <dl className="px-4 py-3 text-sm space-y-2">
                    <div><dt className="text-xs font-bold text-zinc-500">怖さ</dt><dd>{s.scary}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">いいところ</dt><dd>{s.good}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">気をつけること</dt><dd>{s.care}</dd></div>
                  </dl>
                </li>
              ))}
            </ul>

            <div className="table-scroll mt-5 hidden sm:block">
              <table className="w-full text-sm border-collapse border border-zinc-200 min-w-[680px]">
                <thead>
                  <tr>
                    <th scope="col" className={`${th} w-[150px]`}>出し方</th>
                    <th scope="col" className={th}>怖さ</th>
                    <th scope="col" className={th}>いいところ</th>
                    <th scope="col" className={th}>気をつけること</th>
                  </tr>
                </thead>
                <tbody>
                  {styles.map((s) => (
                    <tr key={s.name}>
                      <th scope="row" className="text-left p-3 border border-zinc-200 align-top font-bold">
                        <span aria-hidden="true">{s.icon}</span> {s.name}
                        
                      </th>
                      <td className={td}>{s.scary}</td>
                      <td className={td}>{s.good}</td>
                      <td className={td}>{s.care}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              怖さの度合いは、編集部の目安です。
            </p>
            <p className="mt-3">
              保育の現場でも、工夫が見られます。奈良市の園のおたよりでは、子どもたちが自分でお面を作り、<strong>先生のあとに子どもたちも交代で鬼役</strong>になって、「やられた〜」「にげろ〜」と豆まきを楽しむ様子が紹介されていました。
            </p>
          </section>

          <section>
            <h2 className={h2}>泣いてしまったときの 4ステップ</h2>
            <p className="">
              準備をしていても、泣くときは泣きます。そんなときは、この順番で。
            </p>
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
            <h2 className={h2}>言いかえると安心 声かけ早見表</h2>
            <p className="">
              「言うことを聞かないと鬼が来るよ」。つい言いたくなりますが、鬼を本物だと思っている子には、<strong>大人が思うより重くひびく</strong>かもしれません。節分の鬼は「悪いものを追いはらう行事の役」と考えて、しつけとは分けておくのがおすすめです。
            </p>
            <ul className="mt-5 space-y-3">
              {words.map((w) => (
                <li key={w.ng} className="w-card p-4 grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-bold text-zinc-500">つい言いがち</p>
                    <p className="mt-0.5">{w.ng}</p>
                  </div>
                  <div className="c-green">
                    <p className="text-xs font-bold text-zinc-500">
                      <span aria-hidden="true">→ </span>こう言いかえる
                    </p>
                    <p className="mt-0.5 font-bold text-zinc-800">{w.ok}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="text-xs mt-3 text-zinc-500">
              声かけの例は、編集部がまとめたものです。
            </p>
          </section>

          <section>
            <h2 className={h2}>豆まきの前の 安心チェックリスト</h2>
            <ul className="space-y-3 mt-4">
              {checklist.map((c) => (
                <li key={c.t} className="w-card p-4 flex gap-3">
                  <span className="c-yellow c-tag grid place-items-center w-6 h-6 rounded-full text-xs font-black shrink-0 mt-0.5" aria-hidden="true">✓</span>
                  <div>
                    <p className="font-bold text-zinc-800">{c.t}</p>
                    <p className="text-sm mt-1">{c.d}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4">
              豆の年齢の目安や、紙のボールなど「豆のかわり」は、<Link href="/gyouji/setsubun/guide/mamemaki/" className="underline underline-offset-2">節分の豆は何歳から？年齢別の豆まき早見表</Link>で、恵方巻きの切り方は<Link href="/gyouji/setsubun/guide/ehomaki/" className="underline underline-offset-2">子どもの恵方巻き 年齢別の切り方早見表</Link>で紹介しています。
            </p>
          </section>

          <section>
            <h2 className={h2}>節分までの準備スケジュール</h2>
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
                    <span className="c-yellow c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                  </summary>
                  <p className="text-sm mt-3">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section>
            <h2 className={h2}>まとめ</h2>
            <p>
              鬼を怖がるのは、想像する力が育っているからこそ。「鬼は絵だけ」でも「福は内だけ」でも、家族で笑って終われたら、それがわが家の節分です。来年、再来年と、少しずつ鬼との距離がちぢまっていくのも楽しみにしてみてくださいね。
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
              この記事は、子どもとの行事の楽しみ方についての一般的な情報です。怖がり方が強く、眠れないなど生活にこまりごとが続くときは、園の先生や小児科、自治体の子育て相談に相談してください。
            </p>
          </section>
        </div>

        <div className="mt-10 pt-6" style={{ borderTop: "1px solid var(--border)" }}>
          <Link href="/gyouji/setsubun/" className="text-sm hover:underline" style={{ color: "var(--text-dim)" }}>
            ← 節分トップへ戻る
          </Link>
        </div>
      </article>
    </div>
  );
}
