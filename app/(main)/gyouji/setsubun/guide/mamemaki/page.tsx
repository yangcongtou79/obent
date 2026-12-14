import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { getArticle } from "@/content/articles";

const article = getArticle("mamemaki")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  openGraph: {
    title: `${article.title} | ${site.name}`,
    description: article.description,
    url: `${site.url}/gyouji/setsubun/guide/mamemaki/`,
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

const SOURCE_2021 =
  "出典：消費者庁「食品による子どもの窒息・誤嚥（ごえん）事故に注意！」（2021年1月）をもとに作成。元データは厚生労働省「人口動態調査」（2014〜2019年）";

// 2014〜2019年の6年間、食品の誤嚥による窒息で亡くなった14歳以下の子ども
const deathsTotal = 80;
const deathsKeys = [
  { key: "under6", label: "5歳以下", value: 73, color: "var(--accent)" },
  { key: "over6", label: "6〜14歳", value: 7, color: "var(--border)" },
] as const;

// 年齢別の早見表（消費者庁の注意喚起をもとに、編集部がまとめた目安）
const ages = [
  {
    age: "0〜2歳",
    icon: "🍼",
    color: "red",
    eat: "食べさせない",
    play: "豆は使わない。鬼のお面や、ちぎった紙を丸めた「紙の豆」で雰囲気を楽しむ",
    watch: "床に落ちた豆を拾って口に入れやすい時期。上の子が豆まきをしたら、すぐに片づける",
  },
  {
    age: "3〜5歳",
    icon: "🎒",
    color: "yellow",
    eat: "食べさせない",
    play: "個包装（小袋）の豆や、紙・新聞紙を丸めた豆で、投げる役を楽しむ",
    watch: "鼻や耳に豆を入れる事故も。お面をかぶったまま走らせない",
  },
  {
    age: "6歳〜",
    icon: "✏️",
    color: "green",
    eat: "座って少しずつ",
    play: "炒り豆で豆まきOK。年の数だけ食べる風習も、座ってよくかんで",
    watch: "小学生でも丸のみして咳きこんだ事例あり。口に入れたまま走らない・笑わない",
  },
];

// 成長の目安（消費者庁）
const growth = [
  { when: "3歳ごろ", text: "「飲みこむ力・吐き出す力」が十分に育つ" },
  { when: "6歳ごろ", text: "かむことと飲みこむことを、うまく合わせてできるようになる" },
];

// 消費者庁に寄せられた事例（医療機関ネットワーク）
const cases = [
  { age: "1歳", icon: "🫘", text: "炒り豆をほおばったままいすから落ちて泣き、せきこんだ。気管支に豆が入っていて、手術で取りのぞき6日間入院した。", src: "2024年1月" },
  { age: "3歳", icon: "👹", text: "鬼のお面をかぶったまま遊んでいて、つまずいて家具に口元をぶつけ、出血した。", src: "2026年1月" },
  { age: "4歳", icon: "👃", text: "片方の鼻の穴に乾燥大豆を入れてしまい、取れなくなった。", src: "2026年1月" },
  { age: "9歳", icon: "😮", text: "豆まきの豆を丸のみ。直後にせきこみ、夕食後も「豆がのどにある感じがする」とうったえた。", src: "2026年1月" },
];

// 豆のかわりに使えるもの（編集部）
const alternatives = [
  { name: "個包装（小袋）の豆", good: "拾いやすく、床に豆が散らばらない", note: "5歳以下の子には、袋をあけて食べさせない" },
  { name: "紙を丸めた「紙の豆」", good: "口に入れても豆より安全。くり返し使える", note: "小さすぎると口に入るので、大きめに丸める" },
  { name: "新聞紙のボール", good: "大きくて口に入らない。鬼に当てても痛くない", note: "テープでしっかり留める" },
  { name: "毛糸のポンポン", good: "やわらかく、色を選べて楽しい", note: "ほつれた毛糸を口に入れないよう見守る" },
];

const checklist = [
  { t: "5歳以下の子には、豆を食べさせない", d: "上の子が食べていて欲しがっても、あげないようにします。小さくくだいた豆も、気管に入ると肺炎などの原因になることがあります。" },
  { t: "豆まきは、個包装の豆か、豆のかわりになるもので", d: "床に豆が散らばらないので、片づけもかんたんです。" },
  { t: "家具をよけて、まく場所を広くあける", d: "お面をかぶると前が見えにくくなります。つまずきやすい物は先に片づけておきます。" },
  { t: "終わったら、すぐに豆を数えて片づける", d: "ソファの下やすき間に入りこんだ豆も、あとで小さな子が見つけて口に入れることがあります。" },
  { t: "食べるときは座って、少しずつ", d: "6歳以上でも、口に入れたまま走ったり笑ったりしないように声をかけます。" },
];

const timeline = [
  { when: "1月中旬", what: "豆まきのやり方を家族で決める", note: "炒り豆を使うか、個包装の豆や紙の豆にするかを決めておく" },
  { when: "1月下旬", what: "豆・お面・恵方巻きの準備", note: "小さな子がいるなら、個包装の豆を選ぶ。お面は目の穴が大きいものを" },
  { when: "2月3日 前", what: "まく部屋を片づける", note: "床の物や角のある家具をよけて、広いスペースをつくる" },
  { when: "2月3日 当日", what: "豆まき → すぐに片づけ", note: "まいた数と拾った数を数えるゲームにすると、子どもも楽しく手伝える" },
];

const sources = [
  { name: "消費者庁「Vol.678 節分を安全に過ごしましょう」（2026年1月30日）", url: "https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20260130" },
  { name: "消費者庁「Vol.644 硬い豆やナッツ類をはじめとする食品での窒息や誤嚥に注意!」（2024年1月22日）", url: "https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20240122/" },
  { name: "鹿児島県「【消費者庁】食品による子どもの窒息・誤嚥！硬い豆やナッツ類等は5歳以下の子どもには食べさせない」（消費者庁 2021年1月の注意喚起の紹介）", url: "https://www.pref.kagoshima.jp/ab11/kurashi-kankyo/syohi/kinkyu/shouhianzen030120.html" },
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

const h2 = "text-xl font-bold text-zinc-800 mb-4";
const h3 = "text-base font-semibold text-zinc-800 mt-6 mb-3";

export default function MamemakiPage() {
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
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>消費者庁は、かたい豆やナッツ類を<strong>5歳以下の子どもには食べさせない</strong>よう呼びかけている</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>食べ物がのどにつまって亡くなった14歳以下の子ども80人のうち、<strong>73人（約9割）が5歳以下</strong>だった（2014〜2019年）</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>小さな子がいる家は、個包装の豆や「紙の豆」で豆まきを楽しめる</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>豆まきのあとは、すぐに片づけ。お面をかぶったまま走らせない</span></li>
          </ul>
        </div>

        <div className="prose-content space-y-10 text-zinc-700 leading-relaxed">
          {/* ===== 結論 ===== */}
          <section>
            <h2 className={`${h2} mt-2`}>節分の豆は、何歳から食べていい？</h2>
            <p>
              消費者庁は、節分の炒り豆のような<strong>かたくて、かみくだく必要のある豆やナッツ類は、5歳以下の子どもには食べさせない</strong>よう、毎年節分の前に呼びかけています。つまり、目安は「6歳から」です。
            </p>
            <p className="mt-3">
              理由は、小さな子は奥歯が生えそろっておらず、かみくだく力や飲みこむ力がまだ十分ではないからです。豆は乾いていて軽いので、飲みこむ準備ができていないときにのどに落ちたり、息を吸ったひょうしに気管に入ったりすることがあります。
            </p>

            <Figure title="かむ力・飲みこむ力が育つ目安" note="出典：消費者庁の注意喚起（2021年1月）より。成長には個人差があります。">
              <ol className="grid gap-3 sm:grid-cols-2">
                {growth.map((g, i) => (
                  <li key={g.when} className={`${i === 0 ? "c-yellow" : "c-green"} c-bg rounded-2xl p-4`}>
                    <p className="round font-black c-tx">{g.when}</p>
                    <p className="text-sm mt-1.5">{g.text}</p>
                  </li>
                ))}
              </ol>
              <p className="text-sm mt-4">
                「かむ」と「飲みこむ」をうまく合わせられるようになるのは6歳ごろ。だから、5歳以下は豆を食べさせないのが目安になっています。
              </p>
            </Figure>
          </section>

          {/* ===== 数字 ===== */}
          <section>
            <h2 className={h2}>食べ物での窒息は、5歳以下の子に多い</h2>
            <p>
              厚生労働省の統計を消費者庁がまとめたところ、2014〜2019年の6年間に、食べ物をのどや気管につまらせて亡くなった14歳以下の子どもは<strong>{deathsTotal}人</strong>。そのうち<strong>73人が5歳以下</strong>で、約9割をしめていました。
            </p>
            <Figure title="食べ物の窒息で亡くなった14歳以下の子ども（2014〜2019年・80人）" note={SOURCE_2021}>
              <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs mb-4" aria-label="凡例">
                {deathsKeys.map((k) => (
                  <li key={k.key} className="flex items-center gap-1.5">
                    <span className="inline-block w-3 h-3 rounded-sm" style={{ background: k.color }} aria-hidden="true" />
                    {k.label}
                  </li>
                ))}
              </ul>
              <div
                className="flex h-6 rounded-full overflow-hidden"
                style={{ gap: 2 }}
                role="img"
                aria-label={`5歳以下 73人（約91%）、6〜14歳 7人（約9%）`}
              >
                {deathsKeys.map((k) => (
                  <div key={k.key} style={{ width: `${(k.value / deathsTotal) * 100}%`, background: k.color }} title={`${k.label}：${k.value}人`} />
                ))}
              </div>
              <p className="text-sm mt-2 tabular-nums text-zinc-600">
                5歳以下 <strong>73人</strong>（約91%）・6〜14歳 7人（約9%）
              </p>
            </Figure>
            <p>
              これは豆だけでなく、すべての食べ物をふくむ数字です。また、消費者庁の2024年の呼びかけでは、2018〜2022年の5年間に<strong>5歳未満の子どもが43人</strong>、食べ物などの窒息・誤嚥で亡くなっていると伝えています。
            </p>
          </section>

          {/* ===== 年齢別早見表 ===== */}
          <section>
            <h2 className={h2}>年齢別 豆まきの楽しみ方 早見表</h2>
            <p>
              「食べさせない」といっても、豆まきそのものをやめる必要はありません。年齢に合わせて、使う豆とやり方を変えれば、小さな子も楽しく参加できます。
            </p>

            {/* スマホではカード、タブレット以上では表 */}
            <ul className="sm:hidden mt-5 space-y-3">
              {ages.map((a) => (
                <li key={a.age} className={`c-${a.color} w-card overflow-hidden`}>
                  <p className="c-tag round font-black px-4 py-2.5 flex items-center gap-2">
                    <span aria-hidden="true">{a.icon}</span>
                    {a.age}
                  </p>
                  <dl className="px-4 py-3 text-sm space-y-2">
                    <div><dt className="text-xs font-bold text-zinc-500">豆を食べる？</dt><dd className="font-semibold">{a.eat}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">豆まきのしかた</dt><dd>{a.play}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">気をつけること</dt><dd>{a.watch}</dd></div>
                  </dl>
                </li>
              ))}
            </ul>

            <div className="table-scroll mt-5 hidden sm:block">
              <table className="w-full text-sm border-collapse border border-zinc-200 min-w-[600px]">
                <thead>
                  <tr>
                    <th className="text-left p-3 border border-zinc-200 font-semibold w-[110px]">年齢</th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold w-[120px]">豆を食べる？</th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">豆まきのしかた</th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">気をつけること</th>
                  </tr>
                </thead>
                <tbody>
                  {ages.map((a) => (
                    <tr key={a.age}>
                      <th scope="row" className={`c-${a.color} text-left p-3 border border-zinc-200 align-top`}>
                        <span className="round c-tag inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[13px] font-bold whitespace-nowrap">
                          <span aria-hidden="true">{a.icon}</span>
                          {a.age}
                        </span>
                      </th>
                      <td className="p-3 border border-zinc-200 align-top font-semibold">{a.eat}</td>
                      <td className="p-3 border border-zinc-200 align-top">{a.play}</td>
                      <td className="p-3 border border-zinc-200 align-top">{a.watch}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              「5歳以下は食べさせない」は消費者庁の呼びかけによるものです。豆まきのしかたは編集部による目安です。
            </p>
          </section>

          {/* ===== 事例 ===== */}
          <section>
            <h2 className={h2}>節分のころに、実際にあった事故</h2>
            <p>
              消費者庁には、病院から子どもの事故の情報が寄せられています。豆を食べたときだけでなく、豆を鼻に入れたり、お面で前が見えずに転んだりする事故もありました。
            </p>
            <ul className="space-y-3 mt-5">
              {cases.map((c) => (
                <li key={c.age + c.icon} className="w-card p-4 flex gap-3">
                  <span className="c-purple c-tag grid place-items-center w-10 h-10 rounded-full text-lg shrink-0" aria-hidden="true">{c.icon}</span>
                  <div>
                    <p className="font-bold text-zinc-800">{c.age}</p>
                    <p className="text-sm mt-1">{c.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="text-xs mt-3 text-zinc-500">
              出典：消費者庁「Vol.644」（2024年1月）、「Vol.678 節分を安全に過ごしましょう」（2026年1月）の事例を、わかりやすい言葉に言いかえて紹介しています。
            </p>
          </section>

          {/* ===== 豆のかわり ===== */}
          <section>
            <h2 className={h2}>小さな子がいる家の「豆のかわり」比べ</h2>
            <p>
              小さな子がいる家では、豆のかわりになるものを使うと安心です。家にあるもので「豆のかわり」を作れます。
            </p>
            <div className="grid gap-3 sm:grid-cols-2 mt-5">
              {alternatives.map((a) => (
                <div key={a.name} className="w-card p-4">
                  <p className="round font-black text-zinc-800">{a.name}</p>
                  <p className="text-sm mt-2"><span className="c-green c-tag text-xs px-2 py-0.5 rounded-full mr-1.5">よいところ</span>{a.good}</p>
                  <p className="text-sm mt-1.5"><span className="c-yellow c-tag text-xs px-2 py-0.5 rounded-full mr-1.5">注意</span>{a.note}</p>
                </div>
              ))}
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              豆のかわりは編集部のアイデアです。消費者庁は、まいた豆が床に残っていないか確かめるよう呼びかけています。
            </p>

            <h3 className={h3}>恵方巻きも、小さく切って</h3>
            <p>
              消費者庁は、恵方巻きやおもちも、のりやおもちがかみ切りにくく、のどにはりつきやすい食べ物だと伝えています。子どもには小さく切り分けて、口につめこまず、よくかんで食べるように声をかけましょう。
            </p>
          </section>

          {/* ===== チェックリスト ===== */}
          <section>
            <h2 className={h2}>豆まきの日の 安全チェックリスト</h2>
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
          </section>

          {/* ===== スケジュール ===== */}
          <section>
            <h2 className={h2}>節分までの準備スケジュール</h2>
            <p>2027年の節分は2月3日（水）。平日なので、前もって準備しておくと当日があわただしくなりません。</p>
            <ol className="relative mt-6 ml-3 pl-6 space-y-5" style={{ borderLeft: "3px solid var(--accent-soft)" }}>
              {timeline.map((t, i) => (
                <li key={t.when} className="relative">
                  <span
                    className="absolute -left-[35px] top-0.5 grid place-items-center w-5 h-5 rounded-full text-[10px] font-black text-white"
                    style={{ background: i === timeline.length - 1 ? "var(--green)" : "var(--accent)" }}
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

          {/* ===== もしものとき ===== */}
          <section>
            <h2 className={h2}>もし、のどにつまったら</h2>
            <div className="w-card p-5 c-red c-bg">
              <p>
                声が出ない、苦しそうな息をしている、顔色が急に青くなる。そんな様子があったら、窒息のおそれがあります。<strong>すぐに119番に電話して、指示にしたがってください。</strong>
              </p>
              <p className="text-sm mt-3">
                消費者庁は、背中をたたく「背部叩打法（はいぶこうだほう）」などの応急手当をすぐに行うよう呼びかけています。やり方は、日本医師会や政府広報オンラインのページで、絵や動画で確認できます。消防署の救命講習を受けておくのもおすすめです。
              </p>
            </div>
          </section>

          {/* ===== FAQ ===== */}
          <section>
            <h2 className={h2}>よくある質問</h2>
            <div className="space-y-3">
              <details className="w-card p-4 group">
                <summary className="font-bold text-zinc-800 cursor-pointer list-none flex justify-between gap-3">
                  Q. 細かくくだけば、5歳以下でも食べていい？
                  <span className="c-yellow c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                </summary>
                <p className="text-sm mt-3">
                  消費者庁は、小さくくだいた豆でも、気管に入ると肺炎や気管支炎の原因になることがあると伝えています。5歳以下の子には、くだいても食べさせないのが安心です。
                </p>
              </details>

              <details className="w-card p-4 group">
                <summary className="font-bold text-zinc-800 cursor-pointer list-none flex justify-between gap-3">
                  Q. 上の子は6歳以上。下の子がいるときは？
                  <span className="c-yellow c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                </summary>
                <p className="text-sm mt-3">
                  上の子が食べていると、下の子も欲しがります。上の子が豆を食べるのは、下の子が寝たあとや別の部屋にするなど、目に入らない工夫を。豆まきは個包装の豆や紙の豆にすると、みんなで同じように楽しめます。
                </p>
              </details>

              <details className="w-card p-4 group">
                <summary className="font-bold text-zinc-800 cursor-pointer list-none flex justify-between gap-3">
                  Q. 保育園や幼稚園の節分は、どうしている？
                  <span className="c-yellow c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                </summary>
                <p className="text-sm mt-3">
                  園によってちがいます。気になるときは、豆を使うか、食べる時間があるかを先生に聞いてみましょう。家で豆まきをするときも、園と同じやり方にすると子どもがとまどいにくくなります。
                </p>
              </details>
            </div>
          </section>

          {/* ===== まとめ ===== */}
          <section>
            <h2 className={h2}>まとめ</h2>
            <p>
              節分の豆は、5歳以下の子には食べさせないのが目安です。でも、個包装の豆や紙の豆を使えば、小さな子も「鬼は外！」を楽しめます。豆まきのあとはすぐに片づけて、お面での転倒にも気をつけながら、家族で安心して節分を迎えましょう。
            </p>
          </section>

          {/* ===== 出典 ===== */}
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
              この記事は、子どもの安全についての一般的な情報です。体調や食事のことで心配なときは、かかりつけの医師に相談してください。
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
