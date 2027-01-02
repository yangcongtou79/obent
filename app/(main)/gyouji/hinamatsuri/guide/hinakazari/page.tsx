import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { getArticle } from "@/content/articles";

const article = getArticle("hinakazari")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  openGraph: {
    title: `${article.title} | ${site.name}`,
    description: article.description,
    url: `${site.url}/gyouji/hinamatsuri/guide/hinakazari/`,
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

const SOURCE_KYOKAI = "出典：日本人形協会「上巳の節句（桃の節句）」「よくある質問」「ひな人形の飾り方・しまい方」。";
const SOURCE_JMA = "出典：気象庁「過去の気象データ検索」東京・大阪の相対湿度の平年値（1991〜2020年の平均）。";
const SOURCE_SURVEY =
  "出典：いこーよファミリーラボ「ママパパの声！ひな祭り」（2025年1月、いこーよアンケートモニター325人に調査）。記事にのっている主な答え。";

const dates = [
  { head: "2月4日（木）立春", icon: "🌱", color: "green", cells: ["飾りはじめの目安", "春のはじまりの日。ここから飾る家庭が多いです"] },
  { head: "2月6日（土）・7日（日）", icon: "🎎", color: "red", cells: ["立春のあとの、最初の週末", "家族でゆっくり飾りたい人に。11日（木・祝）や13日・14日の週末でも間に合います"] },
  { head: "2月19日（金）雨水", icon: "💧", color: "blue", cells: ["このころまでに飾れると安心", "雪が雨にかわるころとされる日。協会の冊子では、立春から雨水のころまでがすすめられています"] },
  { head: "2月24日（水）", icon: "⏰", color: "yellow", cells: ["おそくとも、この日までに", "ひな祭りの1週間前。平日なので、20日・21日の週末か23日（火・祝）が実際のラストチャンス"] },
  { head: "3月3日（水）ひな祭り", icon: "🌸", color: "red", cells: ["お祝いの日", "平日なので、前の晩の「宵節句」や、2月28日（日）に祝うのも手です"] },
  { head: "3月4日（木）〜4月上旬", icon: "📦", color: "green", cells: ["晴れて乾いた日にしまう", "急がなくて大丈夫。週末なら3月6日・7日、13日・14日、20日〜22日の3連休など"] },
];

// 月のカレンダー（2027年の2月1日・3月1日は、どちらも月曜日）
type Kind = "out" | "day" | "in" | "last";
const months: { name: string; days: number; kind: (d: number) => Kind | null; marks: Record<number, string> }[] = [
  {
    name: "2月",
    days: 28,
    kind: (d) => (d >= 4 && d <= 19 ? "out" : d >= 20 && d <= 24 ? "last" : null),
    marks: { 4: "立春", 11: "祝日", 19: "雨水", 23: "祝日", 24: "1週前" },
  },
  {
    name: "3月",
    days: 31,
    kind: (d) => (d === 3 ? "day" : d >= 4 ? "in" : null),
    marks: { 3: "ひな祭", 21: "春分", 22: "休日" },
  },
];
const kindStyle: Record<Kind, { bg: string; label: string }> = {
  out: { bg: "var(--accent-soft)", label: "飾りはじめにおすすめ" },
  last: { bg: "var(--yellow-soft)", label: "まだ間に合う（24日まで）" },
  day: { bg: "var(--accent)", label: "ひな祭り" },
  in: { bg: "var(--green-soft)", label: "晴れた日にしまう（4月上旬まで）" },
};

// 気象庁の平年値（1991〜2020年）相対湿度 %
const humidity = [
  { m: "2月", tokyo: 52, osaka: 60 },
  { m: "3月", tokyo: 57, osaka: 59 },
  { m: "4月", tokyo: 62, osaka: 58 },
  { m: "5月", tokyo: 68, osaka: 61 },
  { m: "6月", tokyo: 75, osaka: 68 },
  { m: "7月", tokyo: 76, osaka: 70 },
];

const troubles = [
  { head: "3月に入ってしまった", icon: "😣", color: "red", cells: ["今からでも飾ってOK", "協会の目安は1週間前ですが、飾る期間は家庭で決めて大丈夫。男雛と女雛だけでも、ぐっとひな祭りらしくなります"] },
  { head: "3月3日のあと、雨が続く", icon: "☔", color: "blue", cells: ["晴れるまで、そのまま待つ", "早さよりも「乾いた日」を優先。しめった日にしまうと、カビの心配がふえます"] },
  { head: "週末まで片づけられない", icon: "🗓️", color: "yellow", cells: ["次の晴れた週末でOK", "4月上旬までが目安なので、3月のうちに晴れた休日を1日見つければ十分です"] },
  { head: "遅れると言われて気になる", icon: "👵", color: "purple", cells: ["「晴れた日を待っているの」でOK", "「カビをふせぐには、乾いた日にしまうのが大切なんだって」と伝えれば、角が立ちにくいです"] },
  { head: "4月まで飾っておきたい", icon: "🌸", color: "green", cells: ["旧暦のひな祭りまで楽しめる", "地域によっては旧暦でお祝いします。2027年の旧暦3月3日は、4月9日（金）にあたります"] },
];

const ages = [
  { head: "0〜2歳", icon: "🍼", color: "yellow", cells: ["ママが手をとって、お人形をそっとなでる", "小さなお道具は、手の届かない高さに。扇や刀、ぼんぼりの部品は目を離さないで"] },
  { head: "3〜5歳", icon: "🖍️", color: "red", cells: ["手を洗って、お花やひし餅を並べる", "「やさしく、そっとね」と先にお手本を。お顔はさわらず、着物の部分を両手で持つ"] },
  { head: "小学生", icon: "🎒", color: "green", cells: ["写真を見ながら、持ち物をつける・箱にもどす", "「しまう係」もまかせてみて。ほこりをはらう役や、写真をとる役も人気です"] },
];

const putAway = [
  { when: "ほこりをはらう", what: "毛ばたきで、上からやさしく", note: "飾り台などの塗りの部分は、やわらかい布で指のあとをふきとります" },
  { when: "持ち物をはずす", what: "扇・刀・冠などを、元の袋や箱へ", note: "小さい物から先に。子どもの手の届かない場所で作業すると安心です" },
  { when: "お顔と手を包む", what: "やわらかいティッシュなどで、ふんわり", note: "素手でお顔をさわると、シミの原因に。白い手袋があると便利です" },
  { when: "元の箱に入れる", what: "すき間に紙を軽くつめる", note: "飾る前にとった「箱の中の写真」が、ここで役に立ちます" },
  { when: "防虫剤を入れる", what: "人形用のものを、決められた量だけ", note: "お人形やお道具に、直接ふれないように。ちがう種類をまぜないことも大切です" },
  { when: "高い場所にしまう", what: "押し入れの上の段など、湿気の少ない所へ", note: "湿気がこもりやすい家では、シリカゲルなどの乾燥剤も。防虫剤といっしょに使えます" },
];

const types = [
  { label: "小型・一段タイプ", value: 66.43 },
  { label: "壁かけ・卓上タイプ", value: 16.78 },
  { label: "三〜五段の中型", value: 13.99 },
];

const checklist = [
  { t: "箱をあけたら、まず写真をとった", d: "どの箱に、何が、どう入っていたか。スマホで1枚とるだけで、しまう日がぐっと楽になります。" },
  { t: "直射日光と暖房の風が当たらない場所にした", d: "昔は南向きや東向きがよいと言われましたが、今は方角にこだわらなくて大丈夫です。" },
  { t: "小さなお道具は、子どもの手が届かない高さにある", d: "消費者庁によると、3歳児の口の大きさは約4cm。それより小さい物は口に入ります。" },
  { t: "ぼんぼりの電池のふたが、しっかりしまっている", d: "電池を使うタイプは、ふたのゆるみを確認。しまうときは電池をぬいておきましょう。" },
  { t: "しまう候補の日を、2つ決めた", d: "1日だけだと雨でずれこみがち。「3月7日、だめなら14日」のように予備日をつけておくと安心です。" },
];

const faqs = [
  { q: "早くしまわないと、お嫁に行くのが遅れる？", a: "日本人形協会は「あまり気にする必要はありません」と説明しています。だらだらせずに片づけようという、しつけの意味の言葉だそうです。" },
  { q: "1月から飾ったら早すぎる？", a: "早すぎることはありません。はじめての節句で、1月上旬から飾る家庭もあります。お正月かざりを片づけてからだと、置き場所も作りやすいです。" },
  { q: "男雛と女雛は、どちらが右？", a: "向かって左に男雛、右に女雛が一般的です。京都などでは反対に飾ることもあり、どちらもまちがいではありません。" },
  { q: "子どもがさわってもいいの？", a: "はい。協会は、お人形は子どもの災いを引き受けてくれるお守りなので、さわることに意味があると説明しています。3歳ぐらいになったら、手を洗って、いっしょに飾ってみてください。" },
  { q: "ママのひな人形を、娘にゆずってもいい？", a: "協会の考え方では、お人形は一人ひとりのお守りなので、基本はその子のためのものを用意します。とはいえ受けとめ方は家庭によってさまざま。家族で話して決めて大丈夫です。" },
  { q: "防虫剤は何でもいい？", a: "人形用のものを選び、パッケージの量を守りましょう。パラジクロルベンゼン、ナフタリン、しょうのうは、まぜて使うと薬がとけて、シミになることがあります。" },
];

const sources = [
  { name: "日本人形協会「上巳の節句（桃の節句）」", url: "https://www.ningyo-kyokai.or.jp/sekku/momo/" },
  { name: "日本人形協会「よくある質問」", url: "https://www.ningyo-kyokai.or.jp/mamechishiki/qa/" },
  { name: "日本人形協会「ひな人形の飾り方・しまい方」", url: "https://www.ningyo-kyokai.or.jp/display/hina/" },
  { name: "国立天文台 暦計算室「令和9年（2027）暦要項 二十四節気および雑節」", url: "https://eco.mtk.nao.ac.jp/koyomi/yoko/2027/rekiyou272.html" },
  { name: "国立天文台 暦計算室「令和9年（2027）暦要項 朔弦望」（旧暦の日にちの計算に使用）", url: "https://eco.mtk.nao.ac.jp/koyomi/yoko/2027/rekiyou273.html" },
  { name: "気象庁「東京 平年値（年・月ごとの値）」", url: "https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=44&block_no=47662" },
  { name: "気象庁「大阪 平年値（年・月ごとの値）」", url: "https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=62&block_no=47772" },
  { name: "いこーよファミリーラボ「ママパパの声！ひな祭り『これが楽しい!』楽しみ方＆過ごし方」", url: "https://iko-yo.net/articles/15127" },
  { name: "消費者庁「『磁石』や『吸水樹脂ボール』の誤飲に注意!」（3歳児の口の大きさ）", url: "https://www.caa.go.jp/policies/policy/consumer_safety/caution/caution_058/" },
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
function BarList({ items, max, color, unit }: { items: { label: string; value: number }[]; max: number; color: string; unit: string }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i.label} title={`${i.label}：${i.value}${unit}`}>
          <div className="flex justify-between gap-3 text-[13px] mb-1">
            <span>{i.label}</span>
            <span className="font-bold tabular-nums shrink-0">{i.value}{unit}</span>
          </div>
          <div className="h-3 rounded-full" style={{ background: "var(--bg-soft)" }}>
            <div className="h-3 rounded-full" style={{ width: `${(i.value / max) * 100}%`, background: color }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** 2027年2月・3月のカレンダー */
function MonthCalendars() {
  const week = ["日", "月", "火", "水", "木", "金", "土"];
  return (
    <div>
      <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs mb-4">
        {(Object.keys(kindStyle) as Kind[]).map((k) => (
          <li key={k} className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded" style={{ background: kindStyle[k].bg, border: "1px solid var(--border)" }} aria-hidden="true" />
            {kindStyle[k].label}
          </li>
        ))}
      </ul>
      <div className="grid gap-6 sm:grid-cols-2">
        {months.map((mo) => (
          <div key={mo.name}>
            <p className="round font-black text-center mb-2">{mo.name}</p>
            <ol className="grid grid-cols-7 gap-1 text-center">
              {week.map((w) => (
                <li key={w} className="text-[11px] font-bold" style={{ color: "var(--text-dim)" }} aria-hidden="true">{w}</li>
              ))}
              {Array.from({ length: mo.days }, (_, i) => i + 1).map((d) => {
                const k = mo.kind(d);
                return (
                  <li
                    key={d}
                    className="rounded-lg h-11 flex flex-col items-center justify-center leading-none"
                    style={{
                      gridColumnStart: d === 1 ? 2 : undefined,
                      background: k ? kindStyle[k].bg : undefined,
                      color: k === "day" ? "#fff" : "var(--text-on)",
                    }}
                    title={`${mo.name}${d}日${mo.marks[d] ? `（${mo.marks[d]}）` : ""}${k ? `：${kindStyle[k].label}` : ""}`}
                  >
                    <span className={`text-[13px] tabular-nums ${mo.marks[d] ? "font-black" : ""}`}>{d}</span>
                    {mo.marks[d] && <span className="text-[9px] mt-1 font-bold whitespace-nowrap">{mo.marks[d]}</span>}
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}

/** 湿度の折れ線（東京・大阪） */
function HumidityChart() {
  const W = 360;
  const H = 230;
  const left = 38;
  const right = 46;
  const top = 14;
  const bottom = 28;
  const min = 50;
  const max = 80;
  const x = (i: number) => left + 10 + (i * (W - left - right - 20)) / (humidity.length - 1);
  const y = (v: number) => top + ((max - v) / (max - min)) * (H - top - bottom);
  const series = [
    { key: "tokyo" as const, name: "東京", color: "var(--accent)" },
    { key: "osaka" as const, name: "大阪", color: "var(--blue)" },
  ];
  return (
    <div>
      <ul className="flex gap-5 text-xs mb-3">
        {series.map((s) => (
          <li key={s.key} className="flex items-center gap-1.5">
            <span className="w-4 h-0.5" style={{ background: s.color }} aria-hidden="true" />
            {s.name}
          </li>
        ))}
      </ul>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-w-[560px] mx-auto block" role="img" aria-label={`月ごとの平均の湿度。${humidity.map((h) => `${h.m}は東京${h.tokyo}%、大阪${h.osaka}%`).join("。")}。`}>
        {[50, 60, 70, 80].map((v) => (
          <g key={v}>
            <line x1={left} x2={W - right} y1={y(v)} y2={y(v)} stroke="var(--border)" strokeWidth="1" />
            <text x={left - 6} y={y(v) + 3.5} textAnchor="end" fontSize="10" fill="var(--text-dim)">{v}%</text>
          </g>
        ))}
        {series.map((s) => (
          <g key={s.key}>
            <polyline points={humidity.map((h, i) => `${x(i)},${y(h[s.key])}`).join(" ")} fill="none" stroke={s.color} strokeWidth="2" strokeLinejoin="round" />
            {humidity.map((h, i) => (
              <g key={h.m}>
                <title>{`${h.m} ${s.name}：${h[s.key]}%`}</title>
                <circle cx={x(i)} cy={y(h[s.key])} r="12" fill="transparent" />
                <circle cx={x(i)} cy={y(h[s.key])} r="4.5" fill={s.color} stroke="var(--bg-surface)" strokeWidth="2" />
              </g>
            ))}
            <text x={x(humidity.length - 1) + 9} y={y(humidity[humidity.length - 1][s.key]) + 4} fontSize="10" fontWeight="700" fill="var(--text-on)">
              {s.name}{humidity[humidity.length - 1][s.key]}
            </text>
          </g>
        ))}
        {humidity.map((h, i) => (
          <text key={h.m} x={x(i)} y={H - 10} textAnchor="middle" fontSize="10" fill="var(--text-on)">{h.m}</text>
        ))}
      </svg>
    </div>
  );
}

const h2 = "text-xl font-bold text-zinc-800 mb-4";
const th = "text-left p-3 border border-zinc-200 font-semibold";
const td = "p-3 border border-zinc-200 align-top";

/** スマホではカード、広い画面では表 */
function CardTable({ cols, rows }: { cols: [string, string, string]; rows: { head: string; icon: string; color: string; cells: string[] }[] }) {
  return (
    <>
      <ul className="sm:hidden mt-5 space-y-3">
        {rows.map((r) => (
          <li key={r.head} className={`c-${r.color} w-card overflow-hidden`}>
            <p className="c-tag round font-black px-4 py-2.5 flex items-center gap-2">
              <span aria-hidden="true">{r.icon}</span>
              {r.head}
            </p>
            <dl className="px-4 py-3 text-sm space-y-2">
              {r.cells.map((c, i) => (
                <div key={cols[i + 1]}>
                  <dt className="text-xs font-bold text-zinc-500">{cols[i + 1]}</dt>
                  <dd className={i === 0 ? "font-bold text-zinc-800" : undefined}>{c}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
      <div className="table-scroll mt-5 hidden sm:block">
        <table className="w-full text-sm border-collapse border border-zinc-200 min-w-[620px]">
          <thead>
            <tr>
              {cols.map((c, i) => (
                <th key={c} scope="col" className={i === 0 ? `${th} w-[170px]` : th}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.head}>
                <th scope="row" className="text-left p-3 border border-zinc-200 align-top font-bold">
                  <span aria-hidden="true">{r.icon}</span> {r.head}
                </th>
                {r.cells.map((c, i) => (
                  <td key={cols[i + 1]} className={td}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Steps({ items }: { items: { when: string; what: string; note: string }[] }) {
  return (
    <ol className="relative mt-6 ml-3 pl-6 space-y-5" style={{ borderLeft: "3px solid var(--accent-soft)" }}>
      {items.map((t, i) => (
        <li key={t.when} className="relative">
          <span
            className="absolute -left-[35px] top-0.5 grid place-items-center w-5 h-5 rounded-full text-[10px] font-black text-white"
            style={{ background: i === items.length - 1 ? "var(--green)" : "var(--accent)" }}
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
  );
}

export default function HinakazariPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <nav aria-label="パンくずリスト" className="text-sm text-zinc-500 mb-8">
        <ol className="flex flex-wrap gap-1 items-center">
          <li><Link href="/" className="hover:underline">ホーム</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/gyouji/" className="hover:underline">年中行事</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/gyouji/hinamatsuri/" className="hover:underline">ひな祭り</Link></li>
          <li aria-hidden="true">/</li>
          <li className="text-zinc-800">{article.title}</li>
        </ol>
      </nav>

      <article>
        <header className="mb-8">
          <span className="w-eyebrow">🎎 ひな祭り</span>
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
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>出すのは<strong>2月4日（木）の立春から、19日（金）ごろまで</strong>がおすすめ</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>おそくとも、ひな祭りの1週間前の<strong>2月24日（水）まで</strong>に</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>しまうのは<strong>3月4日から4月上旬の、晴れて乾いた日</strong>。急がなくて大丈夫</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>「しまい遅れるとお嫁に行けない」は、<strong>しつけの言葉。気にしなくてOK</strong></span></li>
          </ul>
        </div>

        <div className="prose-content space-y-10 text-zinc-700 leading-relaxed">
          <section>
            <h2 className={h2}>いつ出す？いつしまう？ 2027年の早見カレンダー</h2>
            <p>
              「そろそろ出さなきゃ」と思いながら、気づけば2月の終わり。そんなママのために、<strong>2027年の曜日に合わせて</strong>、飾る日としまう日をカレンダーにしました。
            </p>
            <Figure title="2027年 ひな人形カレンダー" note="日本人形協会の目安と、国立天文台「令和9年（2027）暦要項」の立春・雨水・春分の日をもとに編集部が作成。">
              <MonthCalendars />
            </Figure>
            <p>
              くわしい日にちと、週末のねらい目はこちらです。
            </p>
            <CardTable cols={["日にち", "何をする日？", "ポイント"]} rows={dates} />
            <p className="text-xs mt-3 text-zinc-500">
              出典：日本人形協会、国立天文台 暦計算室。週末の候補は編集部がえらんだものです。
            </p>
            <p className="mt-3">
              これは目安で、決まりではありません。<strong>1月上旬から飾る家庭もある</strong>ので、家族の都合のよい日で大丈夫です。
            </p>
          </section>

          <section>
            <h2 className={h2}>「しまい遅れるとお嫁に行けない」は本当？</h2>
            <p>
              3月3日をすぎると、気になるのがこの言い伝え。日本人形協会は、<strong>「片づけをきちんとしようね」という、しつけから生まれた言葉</strong>なので、慌ててしまう必要はないと説明しています。
            </p>
            <p className="mt-3">
              むしろ大切なのは、早さより<strong>お天気</strong>です。協会も、カビをふせぐために、早く片づけることよりも「天気が良く、湿気の少ない日」を待つようすすめています。
            </p>
          </section>

          <section>
            <h2 className={h2}>なぜ4月上旬まで？ 湿度のグラフで見てみよう</h2>
            <p>
              しまう時期を考えるときに見ておきたいのが、空気のしめりぐあい。<strong>東京では、2月から6月にかけて湿度がどんどん上がります</strong>。
            </p>
            <Figure title="月ごとの平均の湿度（平年値）" note={`${SOURCE_JMA}たての目もりは50%から始まっています。`}>
              <HumidityChart />
            </Figure>
            <p>
              東京の平均は3月が57%、4月が62%、6月は75%。大阪は4月まで60%前後であまり変わりませんが、6月には68%に上がります。どちらも<strong>梅雨の前、できれば4月上旬までに</strong>しまっておくと安心です。
            </p>
            <p className="mt-3">
              平均が低い月でも、雨の日はしめっています。前の日も晴れていて、よく乾いた日の日中をえらびましょう。
            </p>
          </section>

          <section>
            <h2 className={h2}>こんなときどうする？ 困ったとき早見表</h2>
            <p>
              予定どおりにいかないのが、子育て中の行事。よくある「困った」に答えをならべました。
            </p>
            <CardTable cols={["困ったこと", "答え", "考え方"]} rows={troubles} />
            <p className="text-xs mt-3 text-zinc-500">
              日本人形協会の説明をもとに、編集部がまとめました。旧暦の日にちは、国立天文台の新月の日（4月7日）から数えたものです。
            </p>
          </section>

          <section>
            <h2 className={h2}>年齢別 子どもといっしょに飾るコツ</h2>
            <p>
              「こわされそうで、さわらせられない」と思いがちですが、ひな人形は<strong>子どもの災いを引き受けてくれるお守り</strong>。協会は、さわることにも意味があるとしています。
            </p>
            <CardTable cols={["年齢", "できること", "気をつけること"]} rows={ages} />
            <p className="text-xs mt-3 text-zinc-500">
              3歳ぐらいからいっしょに飾る、それまでは手をとってなでる、という目安は日本人形協会の冊子より。そのほかは編集部の提案です。
            </p>
            <p className="mt-3">
              小さなお道具は、赤ちゃんの誤飲に注意が必要です。飾りの置き場所の考え方は、<Link href="/gyouji/christmas/guide/kazari/" className="underline underline-offset-2">小さな子の誤飲をふせぐ早見表</Link>も参考にしてください。
            </p>
          </section>

          <section>
            <h2 className={h2}>しまい方 6つのステップ</h2>
            <p>
              用意するのは、<strong>毛ばたき・やわらかい布・ティッシュ・人形用の防虫剤</strong>の4つ。お人形の種類によって手順がちがうこともあるので、説明書があれば先に見ておきましょう。
            </p>
            <Steps items={putAway} />
            <p className="text-xs mt-4 text-zinc-500">{SOURCE_KYOKAI}</p>
          </section>

          <section>
            <h2 className={h2}>今どきのひな人形は「小さめ」が人気</h2>
            <p>
              「出すのも、しまうのも大変そう」と迷っているなら、小さめを選ぶのもひとつの方法です。子育て世帯への調査では、<strong>小型・一段タイプが約66%</strong>。七段飾りを買う家庭はいませんでした。
            </p>
            <Figure title="えらんだひな人形のタイプ" note={SOURCE_SURVEY}>
              <BarList items={types} max={100} color="var(--accent)" unit="%" />
            </Figure>
            <p>
              これから買うなら、1月上旬から2月中旬が目安。<strong>しまう場所の大きさをはかってから</strong>お店に行くと、えらびやすくなります。
            </p>
          </section>

          <section>
            <h2 className={h2}>飾る日・しまう日の チェックリスト</h2>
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
              2027年は<strong>立春の2月4日から19日ごろまでに出して、3月4日から4月上旬の晴れた日にしまう</strong>。これだけ覚えておけば大丈夫です。2月3日の<Link href="/gyouji/setsubun/guide/yurai/" className="underline underline-offset-2">節分</Link>が終わったら、次の週末は「おひなさま、出そうか」と声をかけてみてください。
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
          </section>
        </div>

        <div className="mt-10 pt-6" style={{ borderTop: "1px solid var(--border)" }}>
          <Link href="/gyouji/hinamatsuri/" className="text-sm hover:underline" style={{ color: "var(--text-dim)" }}>
            ← ひな祭りトップへ戻る
          </Link>
        </div>
      </article>
    </div>
  );
}
