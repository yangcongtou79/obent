import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { getArticle } from "@/content/articles";

const article = getArticle("osechi")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  openGraph: {
    title: `${article.title} | ${site.name}`,
    description: article.description,
    url: `${site.url}/gyouji/shogatsu/guide/osechi/`,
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

const SOURCE_TABLE =
  "出典：「教育・保育施設等における誤嚥事故防止のための食材整理表」（令和6年度 子ども・子育て支援調査研究事業。和歌山県のページで公開）。園や保育施設の給食向けの資料です。";
const SOURCE_FOOD =
  "出典：文部科学省「日本食品標準成分表（八訂）増補2023年」。かまぼこは「蒸しかまぼこ」、豆の甘煮は「ぶどう豆」（大豆の煮豆）、数の子は「塩蔵・水戻し」（味つけ前）の数字。筑前煮と紅白なますは推定値。商品や家庭の味つけによって変わります。";
const SOURCE_GOAL =
  "出典：厚生労働省「日本人の食事摂取基準（2025年版）の策定ポイント」。1〜2歳は男の子3.0g未満、女の子2.5g未満。3〜11歳は男女とも同じ。";

// 食塩相当量（100gあたり、g）
const salt = [
  { label: "かまぼこ", value: 2.5 },
  { label: "田作り", value: 1.8 },
  { label: "豆の甘煮", value: 1.6 },
  { label: "数の子（味つけ前）", value: 1.2 },
  { label: "筑前煮（煮しめ）", value: 1.1 },
  { label: "伊達巻", value: 0.9 },
  { label: "紅白なます", value: 0.6 },
];

// 1日の食塩の目標量（g未満）
const goal = [
  { label: "1〜2歳", value: 3.0, text: "2.5〜3.0g未満" },
  { label: "3〜5歳", value: 3.5, text: "3.5g未満" },
  { label: "6〜7歳", value: 4.5, text: "4.5g未満" },
  { label: "8〜9歳", value: 5.0, text: "5.0g未満" },
  { label: "10〜11歳", value: 6.0, text: "6.0g未満" },
];

// 子どもの1皿の例（成分表の数字 × 量）
const plate = [
  { name: "筑前煮", amount: "30g", salt: "0.33g" },
  { name: "伊達巻", amount: "20g", salt: "0.18g" },
  { name: "紅白なます", amount: "20g", salt: "0.12g" },
  { name: "かまぼこ", amount: "10g", salt: "0.25g" },
  { name: "豆の甘煮（つぶす）", amount: "10g", salt: "0.16g" },
];

// 料理別の早見表（食材整理表をもとに編集部がまとめた目安）
const foods = [
  { name: "栗きんとん", icon: "🌰", color: "yellow", baby: "さつまいもだけを、味つけ前にとりわけ", toddler: "いもの部分を少し。栗は小さくくずす", big: "量を決めて少しずつ", care: "はちみつ入りは1歳未満にあげない" },
  { name: "伊達巻", icon: "🍥", color: "yellow", baby: "急がなくてOK。味がこいめ", toddler: "1cmくらいに切って少し", big: "食べやすく切って", care: "卵・小麦などの表示を確認" },
  { name: "煮しめ（筑前煮）", icon: "🥕", color: "green", baby: "いも・にんじん・大根を、味つけ前にとりわけ", toddler: "やわらかい根菜を1cmくらいに", big: "れんこん・ごぼうは小さめに", care: "こんにゃくは入れない・よける" },
  { name: "紅白なます", icon: "🥢", color: "green", baby: "味つけ前の野菜を、やわらかくゆでて", toddler: "短く切る。すっぱければ無理をしない", big: "短めに切って", care: "生の野菜は、かみにくいことも" },
  { name: "かまぼこ", icon: "🎏", color: "red", baby: "急がなくてOK。塩分が多め", toddler: "うすく切ってから、さらに小さく", big: "うすめに切って、数切れまで", care: "弾力がある。卵などの表示を確認" },
  { name: "黒豆", icon: "🫘", color: "purple", baby: "急がなくてOK。あまい味つけ", toddler: "皮をとって、1つぶずつつぶす", big: "ふっくらやわらかい豆を、1つぶずつ", care: "かたい豆はさける。まとめて口に入れない" },
  { name: "えび", icon: "🦐", color: "red", baby: "離乳期はさける", toddler: "食べたことがある子だけ。からをむいて細かく", big: "からをむいて小さめに", care: "アレルギー表示が義務の食材" },
  { name: "数の子・田作り・昆布巻き", icon: "🐟", color: "blue", baby: "見送る", toddler: "見送ってOK", big: "ほしがったら少しだけ味見", care: "かたい・かみ切りにくい。くるみ入りの田作りは5歳以下にあげない" },
  { name: "おもち・お雑煮", icon: "🍲", color: "purple", baby: "あげない", toddler: "もちは入れず、野菜や汁だけで", big: "園の給食では使わない食材。急がなくてOK", care: "もちのかわりに、やわらかいうどんやごはんを" },
];

// 園の給食で「使用を避ける食材」
const avoid = [
  { why: "ねばりが強く、飲みこみにくい", items: ["もち", "白玉団子"], color: "red" },
  { why: "丸い形や大きさで、のどにつまりやすい", items: ["乾いた豆・ナッツ", "うずらの卵", "ミニトマト", "ぶどう", "個装チーズ", "アメ・ラムネ"], color: "yellow" },
  { why: "弾力があって、かみ切りにくい", items: ["いか", "こんにゃく"], color: "blue" },
];

const checklist = [
  { t: "子どもの分は、先に小皿へとりわける", d: "お重から自由に取ると、食べた量がわかりにくくなります。はじめに「きょうの分」を決めておくと安心です。" },
  { t: "1cmくらいの大きさから", d: "食材整理表では、1歳半〜3歳ごろは「大人よりやわらかめ、大きさは1cm程度から」が目安。かむ力に合わせて少しずつ大きくします。" },
  { t: "すわって、食べることに集中", d: "遊びながら、寝ころびながら、泣いているときは食べさせないように。テレビも食事の間だけはお休みに。" },
  { t: "ひと口ずつ、飲みこんでから次を", d: "小さく切っても、一度にたくさん口に入れるとつまりやすくなります。そばで見守りましょう。" },
  { t: "はじめての食材は、お正月に試さない", d: "年末年始は病院がお休みのところが多い時期。えびや卵などがはじめての子は、ふだんの平日に。" },
  { t: "親せきにも「まだ食べられない物」を伝える", d: "おもち・豆・ナッツ・はちみつなど。よかれと思ってあげてしまうことがあるので、集まる前にひとこと。" },
];

const schedule = [
  { when: "12月20日〜25日ごろ", what: "原材料とアレルギー表示を確かめる", note: "予約したおせちは、お店のサイトやチラシに載っていることが多いです。見つからなければ問い合わせを" },
  { when: "12月26日〜29日ごろ", what: "子ども用の食材を買っておく", note: "さつまいも・にんじん・うどん・果物など。お正月は休みのお店もあります" },
  { when: "12月30日〜31日", what: "煮しめの野菜を、味つけ前にとりわける", note: "小さく切って冷蔵・冷凍。下の子の分はこれで十分です" },
  { when: "1月1日（金・祝）", what: "小皿にもりつけて「いただきます」", note: "食べなくてもOK。いつものごはんも用意しておくと、親もあせりません" },
];

const faqs = [
  {
    q: "おせちは何歳から食べられる？",
    a: "「何歳から」という決まりは見つかりませんでした。料理ごとに、かたさ・大きさ・味のこさで考えるのがおすすめです。離乳期は味つけ前の野菜やいもをとりわけ、1歳半をすぎたら、やわらかい物を1cmくらいに切って少しずつ、が目安になります。",
  },
  {
    q: "おもちは、小さく切れば2〜3歳でも大丈夫？",
    a: "もちは、小さく切ってもねばりが残ります。園の給食向けの資料でも「使用を避ける食材」に入っていて、ミニトマトのような「切れば使える」という工夫は書かれていません。小さな子のお雑煮は、野菜や、やわらかいうどんで楽しむのが安心です。",
  },
  {
    q: "火を通せば、はちみつ入りでもいい？",
    a: "1歳未満の子には、火を通してもあげないでください。原因になるボツリヌス菌は熱に強く、ふつうの加熱や調理では死なないと厚生労働省が説明しています。栗きんとんや伊達巻にはちみつが使われていないか、原材料を見ておきましょう。",
  },
  {
    q: "お正月に食べすぎて、塩分をとりすぎたかも",
    a: "目標量は、ふだんの食事で目ざす量です。1日こえたからといって、あわてなくて大丈夫。次の食事から、うす味の汁物や野菜、果物などを取り入れて、いつもの食事にもどしていきましょう。",
  },
  {
    q: "子どもがおせちをまったく食べない",
    a: "ふだん食べない味が多いので、めずらしいことではありません。から揚げや卵焼き、果物など、好きな物を小さなお重や仕切り皿に入れて「自分だけのおせち」にすると、行事の気分を味わえます。",
  },
];

const sources = [
  { name: "「教育・保育施設等における誤嚥事故防止のための食材整理表」（令和6年度 子ども・子育て支援調査研究事業、和歌山県のページで公開）", url: "https://www.pref.wakayama.lg.jp/prefg/040200/d00201140_d/fil/goen_syokuzaiseirihyou.pdf" },
  { name: "文部科学省「食品成分データベース」（日本食品標準成分表（八訂）増補2023年）", url: "https://fooddb.mext.go.jp/" },
  { name: "厚生労働省「日本人の食事摂取基準（2025年版）の策定ポイント」（令和7年2月）", url: "https://www.mhlw.go.jp/content/10904750/001734207.pdf" },
  { name: "厚生労働省「ハチミツを与えるのは1歳を過ぎてから。」", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000161461.html" },
  { name: "消費者庁「Vol.644 硬い豆やナッツ類をはじめとする食品での窒息や誤嚥に注意!」（2024年1月22日）", url: "https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20240122/" },
  { name: "消費者庁「アレルギー表示とは」（令和8年4月時点）", url: "https://www.caa.go.jp/policies/policy/food_labeling/food_sanitation/allergy/assets/food_labeling_cms204_260401_01.pdf" },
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
function BarList({ items, max, color }: { items: { label: string; value: number; text?: string }[]; max: number; color: string }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => {
        const text = i.text ?? `${i.value.toFixed(1)}g`;
        return (
          <li key={i.label} title={`${i.label}：${text}`}>
            <div className="flex justify-between gap-3 text-[13px] mb-1">
              <span>{i.label}</span>
              <span className="font-bold tabular-nums shrink-0">{text}</span>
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

export default function OsechiPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <nav aria-label="パンくずリスト" className="text-sm text-zinc-500 mb-8">
        <ol className="flex flex-wrap gap-1 items-center">
          <li><Link href="/" className="hover:underline">ホーム</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/gyouji/" className="hover:underline">年中行事</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/gyouji/shogatsu/" className="hover:underline">お正月</Link></li>
          <li aria-hidden="true">/</li>
          <li className="text-zinc-800">{article.title}</li>
        </ol>
      </nav>

      <article>
        <header className="mb-8">
          <span className="w-eyebrow">🎍 お正月</span>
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
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>離乳期は<strong>味つけ前のいもや野菜</strong>をとりわけ、1歳半ごろからは<strong>1cmくらいに切って少しずつ</strong></span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span><strong>おもち・いか・こんにゃく</strong>は、園の給食でも使用を避ける食材。小さな子には急がなくてOK</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>おせちは味がこいめ。<strong>かまぼこは100gで食塩2.5g</strong>、3〜5歳の1日の目標は3.5g未満</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span><strong>はちみつは1歳未満にあげない</strong>。はじめての食材は、お正月をさけて平日に</span></li>
          </ul>
        </div>

        <div className="prose-content space-y-10 text-zinc-700 leading-relaxed">
          <section>
            <h2 className={`${h2} mt-2`}>料理別・年齢別 おせちの早見表</h2>
            <p>
              家族でおせちを囲むとき、「これ、うちの子にあげていいのかな？」と手が止まりますよね。おせちは日もちするように味つけがこく、かたい物や弾力のある物も入っています。<strong>「何歳から」とひとくくりにせず、料理ごとに見る</strong>のがわかりやすい方法です。
            </p>

            {/* スマホではカード、タブレット以上では表 */}
            <ul className="sm:hidden mt-5 space-y-3">
              {foods.map((f) => (
                <li key={f.name} className={`c-${f.color} w-card overflow-hidden`}>
                  <p className="c-tag round font-black px-4 py-2.5 flex items-center gap-2">
                    <span aria-hidden="true">{f.icon}</span>
                    {f.name}
                  </p>
                  <dl className="px-4 py-3 text-sm space-y-2">
                    <div><dt className="text-xs font-bold text-zinc-500">離乳期（〜1歳半ごろ）</dt><dd>{f.baby}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">1歳半〜3歳ごろ</dt><dd>{f.toddler}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">4〜5歳</dt><dd>{f.big}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">気をつけること</dt><dd className="font-semibold">{f.care}</dd></div>
                  </dl>
                </li>
              ))}
            </ul>

            <div className="table-scroll mt-5 hidden sm:block">
              <table className="w-full text-sm border-collapse border border-zinc-200 min-w-[680px]">
                <thead>
                  <tr>
                    <th scope="col" className={`${th} w-[140px]`}>料理</th>
                    <th scope="col" className={th}>離乳期（〜1歳半ごろ）</th>
                    <th scope="col" className={th}>1歳半〜3歳ごろ</th>
                    <th scope="col" className={th}>4〜5歳</th>
                    <th scope="col" className={th}>気をつけること</th>
                  </tr>
                </thead>
                <tbody>
                  {foods.map((f) => (
                    <tr key={f.name}>
                      <th scope="row" className="text-left p-3 border border-zinc-200 align-top font-bold">
                        <span aria-hidden="true">{f.icon}</span> {f.name}
                      </th>
                      <td className={td}>{f.baby}</td>
                      <td className={td}>{f.toddler}</td>
                      <td className={td}>{f.big}</td>
                      <td className={`${td} font-semibold`}>{f.care}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              園の給食向けの「食材整理表」や、消費者庁・厚生労働省の情報をもとに、編集部がまとめた目安です。歯の生え方やかむ力には個人差があります。食物アレルギーがある子は、主治医の指示を優先してください。
            </p>
            <p className="mt-3">
              小学生は、大人と同じ料理を<strong>少なめの量で</strong>。おもちを食べるときは小さく切り、よくかんで飲みこむまで、そばで見守ると安心です。
            </p>
          </section>

          <section>
            <h2 className={h2}>園の給食でも使わない食材が、お正月には集まりやすい</h2>
            <p>
              保育園やこども園の給食では、のどにつまりやすい食材について「使用を避ける食材」の一覧がつくられています。見てみると、お雑煮のもち、煮しめのこんにゃく、いかの料理など、<strong>お正月の食卓に出やすい物</strong>が入っています。
            </p>
            <Figure title="園の給食で「使用を避ける食材」の例" note={`${SOURCE_TABLE} 一部を抜き出しています。`}>
              <div className="grid gap-4 sm:grid-cols-3">
                {avoid.map((a) => (
                  <div key={a.why} className={`c-${a.color} rounded-2xl p-4`} style={{ background: "var(--cl)" }}>
                    <p className="text-[13px] font-bold mb-3" style={{ color: "var(--text-on)" }}>{a.why}</p>
                    <ul className="flex flex-wrap gap-1.5">
                      {a.items.map((i) => (
                        <li key={i} className="text-[13px] font-semibold px-2.5 py-1 rounded-full bg-white">{i}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Figure>
            <p>
              同じ表では、<strong>えびや貝類は、離乳期に出すことを避ける食材</strong>とされています。かたくて、かみ切りにくいためです。
            </p>
            <p className="mt-3">
              豆については、消費者庁が「かたくて、かみくだく必要のある豆やナッツは、<strong>5歳以下の子には食べさせないで</strong>」と呼びかけています。やわらかく煮た黒豆はこれとは別の物ですが、丸くてつるっとしているので、小さな子には1つぶずつつぶしてあげるのがおすすめです。
            </p>
          </section>

          <section>
            <h2 className={h2}>おせちの塩分はどのくらい？</h2>
            <p>
              つぎに気になるのが味のこさ。国の食品成分表で、おせちによく入る料理の食塩の量をくらべました。
            </p>
            <Figure title="おせち料理の食塩の量（100gあたり）" note={SOURCE_FOOD}>
              <BarList items={salt} max={3} color="var(--accent)" />
            </Figure>
            <p>
              いちばん多いのは<strong>かまぼこの2.5g</strong>。あまい豆の煮物にも、意外と塩分が入っています。では、子どもの1日の目標はどのくらいでしょう。
            </p>
            <Figure title="子どもの1日の食塩の目標量" note={SOURCE_GOAL}>
              <BarList items={goal} max={7} color="var(--green)" />
            </Figure>
            <p>
              大人の目標は男性7.5g未満、女性6.5g未満。<strong>3〜5歳は、その半分くらい</strong>です。「大人の半分の量でも、まだ多いかも」と思っておくと、とりわけの量を決めやすくなります。
            </p>

            <h3 className="font-bold text-zinc-800 mt-6 mb-3">3〜5歳の「おせちプレート」で計算してみると</h3>
            <table className="w-full text-sm border-collapse border border-zinc-200">
              <thead>
                <tr>
                  <th scope="col" className={th}>料理</th>
                  <th scope="col" className={th}>量</th>
                  <th scope="col" className={th}>食塩の量</th>
                </tr>
              </thead>
              <tbody>
                {plate.map((p) => (
                  <tr key={p.name}>
                    <th scope="row" className={th}>{p.name}</th>
                    <td className={`${td} tabular-nums`}>{p.amount}</td>
                    <td className={`${td} tabular-nums`}>{p.salt}</td>
                  </tr>
                ))}
                <tr>
                  <th scope="row" className={`${th} font-black`}>合計</th>
                  <td className={`${td} tabular-nums font-bold`}>90g</td>
                  <td className={`${td} tabular-nums font-bold`}>約1.0g</td>
                </tr>
              </tbody>
            </table>
            <p className="text-xs mt-3 text-zinc-500">
              食品成分表の数字をもとに、編集部が計算した例です。市販のおせちは、パッケージの「食塩相当量」も見てみてください。
            </p>
            <p className="mt-3">
              少しずつの盛り合わせなら、1日の目標3.5gの<strong>3割ほど</strong>。ここにお雑煮の汁やかまぼこのおかわりが重なると、ぐっとふえます。汁は少なめにして、ごはんや果物と組み合わせるとバランスがとりやすくなります。
            </p>
          </section>

          <section>
            <h2 className={h2}>見落としやすい「はちみつ」と「アレルギー」</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="c-yellow w-card overflow-hidden">
                <p className="c-tag round font-black px-4 py-2.5"><span aria-hidden="true">🍯</span> 1歳未満に、はちみつはNG</p>
                <p className="px-4 py-3 text-sm">
                  1歳未満の赤ちゃんは、はちみつで「乳児ボツリヌス症」になることがあります。ふつうの加熱では菌が死なないため、<strong>はちみつ入りの料理やお菓子もあげない</strong>ように、と厚生労働省が呼びかけています。手作りの栗きんとんや伊達巻は、作った人に材料を聞いてみましょう。
                </p>
              </div>
              <div className="c-red w-card overflow-hidden">
                <p className="c-tag round font-black px-4 py-2.5"><span aria-hidden="true">🦐</span> 表示が義務の食材が多い</p>
                <p className="px-4 py-3 text-sm">
                  表示が義務の9品目のうち、<strong>えび・かに・卵・小麦・くるみ</strong>は、おせちで見かけることのある食材。いくら・いか・さけ・大豆なども、表示がすすめられている食材です。伊達巻やかまぼこなど、見た目でわかりにくい物ほど表示を確認しましょう。
                </p>
              </div>
            </div>
            <p className="mt-4">
              表示が義務の9品目については、<Link href="/gyouji/omisoka/guide/soba/" className="underline underline-offset-2">年越しそばの記事</Link>でくわしく紹介しています。年末年始に使える電話相談「#8000」の説明もあります。
            </p>
          </section>

          <section>
            <h2 className={h2}>食べさせるときのチェックリスト</h2>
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
            <div className="w-card p-4 mt-4" style={{ background: "var(--accent-soft)" }}>
              <p className="font-bold text-zinc-800">もし、のどにつまったら</p>
              <p className="text-sm mt-1">
                急に声が出ない、苦しそう、顔色が青い。そんなときは、すぐに119番を呼び、背中を強くたたくなどの応急処置をします。やり方は年齢でちがうので、消防署や自治体の案内を、お正月の前に一度見ておくと落ち着いて動けます。
              </p>
            </div>
          </section>

          <section>
            <h2 className={h2}>元日までの準備スケジュール</h2>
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
              子どものおせちは、「やわらかい物を、小さく、少しずつ」。おもちやこんにゃくは急がず、赤ちゃんには味つけ前のいもや野菜をとりわければ十分です。全部食べられなくても、同じ食卓を囲めば、りっぱなお正月。お子さんのペースで、新しい年のごちそうを楽しんでくださいね。
            </p>
            <p className="mt-3">
              お正月の準備には、<Link href="/gyouji/shogatsu/guide/otoshidama/" className="underline underline-offset-2">学年別のお年玉の金額と管理のしかた</Link>もあわせてどうぞ。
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
              この記事は、子どもの食事についての一般的な情報です。食物アレルギーや食べ方で心配なことがあるときは、小児科などの医療機関や、自治体の栄養相談に相談してください。
            </p>
          </section>
        </div>

        <div className="mt-10 pt-6" style={{ borderTop: "1px solid var(--border)" }}>
          <Link href="/gyouji/shogatsu/" className="text-sm hover:underline" style={{ color: "var(--text-dim)" }}>
            ← お正月トップへ戻る
          </Link>
        </div>
      </article>
    </div>
  );
}
