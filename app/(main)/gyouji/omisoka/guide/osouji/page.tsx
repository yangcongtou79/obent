import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { getArticle } from "@/content/articles";

const article = getArticle("osouji")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  openGraph: {
    title: `${article.title} | ${site.name}`,
    description: article.description,
    url: `${site.url}/gyouji/omisoka/guide/osouji/`,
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

const SOURCE_TFD =
  "出典：東京消防庁「掃除中の事故に注意！」（2026年12月2日更新）。令和3〜7年の5年間に東京消防庁管内で救急搬送された4,494人の月別の人数で、大人もふくみます。労働中の事故も入っています。";
const SOURCE_OXI =
  "オキシクリーン調べ（株式会社グラフィコ、2025年11月、0〜12歳の子をもつ母親へのインターネット調査）。";

// 掃除中の事故で救急搬送された人数（1月〜12月）
const months = [273, 285, 301, 314, 361, 363, 404, 392, 335, 413, 397, 656];
const monthMax = Math.max(...months);

// 子どもがはじめて大掃除を手伝った年齢（n=591。7〜12歳は1歳ごとの割合を足したもの）
const debut = [
  { label: "2歳以下", value: 4.1 },
  { label: "3歳", value: 18.6 },
  { label: "4歳", value: 14.7 },
  { label: "5歳", value: 12.7 },
  { label: "6歳", value: 7.4 },
  { label: "7〜12歳", value: 16.5 },
  { label: "まだ手伝っていない", value: 26.1 },
];
const debutMax = Math.max(...debut.map((d) => d.value));

// 子どもに任せたい・任せたくない掃除（n=661。残りは「わからない」）
const tasks = [
  { label: "洗濯ものをたたむ・片づける", yes: 75.8, no: 17.2 },
  { label: "テーブルや棚の拭き掃除", yes: 72.5, no: 21.5 },
  { label: "床の掃き掃除・掃除機がけ", yes: 69.3, no: 22.4 },
  { label: "お風呂掃除", yes: 55.1, no: 35.7 },
  { label: "窓・網戸・サッシの掃除", yes: 51.0, no: 39.8 },
  { label: "トイレ掃除", yes: 40.7, no: 48.6 },
  { label: "漂白剤や洗剤を使う掃除", yes: 34.6, no: 56.4 },
];

// 年齢別 お手伝い早見表（編集部の目安）
const ages = [
  {
    age: "0〜1歳",
    icon: "👶",
    color: "red",
    task: "お手伝いはまだお休み。掃除する部屋とは別の部屋で、大人がそばにいる",
    tip: "寝ている時間や、家族が見ていられる時間に掃除を進める",
    care: "捨てた乾燥剤や小さなゴミを口に入れることがある。ゴミ袋は床に置かない",
  },
  {
    age: "2〜3歳",
    icon: "🧸",
    color: "yellow",
    task: "おもちゃを箱にもどす。小さなタオルを「どうぞ」と運ぶ",
    tip: "1回5分くらい。「赤いのを集めて」と色で伝えるとわかりやすい",
    care: "洗剤を使う場所には入れない。スプレーボトルもさわらせない",
  },
  {
    age: "4〜5歳",
    icon: "🧽",
    color: "green",
    task: "水でぬらしてしぼったぞうきんで、テーブルや低い棚を拭く。くつをそろえる",
    tip: "「ここからここまで」と範囲を決めて、終わったら一緒に見る",
    care: "ぬれた床はすべりやすい。いすや踏み台に乗る場所は大人がする",
  },
  {
    age: "小学1〜3年生",
    icon: "🧹",
    color: "blue",
    task: "床の掃き掃除・掃除機がけ、洗濯ものをたたむ、自分の机や本棚の整理",
    tip: "やることを紙に書いて、自分で選んでもらう",
    care: "掃除機のコードに足を引っかけないように。窓ふきは手の届く内側だけ",
  },
  {
    age: "小学4〜6年生",
    icon: "🎒",
    color: "purple",
    task: "ゴミの分別、玄関のはき掃除、浴そうをスポンジで洗う",
    tip: "1か所をまるごと任せると、達成感につながる",
    care: "塩素系の洗浄剤・カビ取り剤は大人だけが使う。高い所も大人の仕事",
  },
];

// 消費者庁に寄せられた、掃除中の子どもの事故
const cases = [
  { icon: "🪟", place: "窓", age: "7歳", what: "掃除のために窓を開けて網戸にしていた。よりかかったら網戸が外れて、3階から転落", how: "窓を開けた部屋で子どもだけにしない。窓のそばに、いすや台を置かない" },
  { icon: "🔌", place: "キッチン", age: "0歳5か月", what: "掃除機をかけるために動かしたいすを、もどし忘れた。電気ケトルのコードに手が届き、熱湯でやけど", how: "動かした家具は、その場ですぐもどす。ケトルは空にしておく" },
  { icon: "🧴", place: "洗面台", age: "1歳", what: "浴室の掃除中、洗面台に洗剤を置いて離れた。洗剤が床に落ち、子どもが目をこすっていた", how: "使ったら、そのつどふたをして、手の届かない場所へ" },
  { icon: "🗑️", place: "ゴミ袋", age: "0歳8か月", what: "ビニール袋に捨てた乾燥剤を、子どもが口に入れた", how: "ゴミ袋はこまめに口をしばり、子どもの手が届かない所へ" },
  { icon: "🛋️", place: "リビング", age: "4歳", what: "ソファを持ち上げて掃除中、下にもぐりこんだのに気づかず下ろして、頭をぶつけた", how: "大きな家具を動かすときは、子どもがどこにいるか声に出して確かめる" },
];

const mix = [
  { icon: "🚽", name: "酸性の洗剤", ex: "「酸性タイプ」のトイレ用洗剤など" },
  { icon: "🍋", name: "クエン酸", ex: "水あか掃除に使う粉やスプレー" },
  { icon: "🧻", name: "アルコール", ex: "除菌用のウエットティッシュなど" },
];

const checklist = [
  { t: "洗剤を使う掃除は、子どもがいない時間にする", d: "寝ている間や、家族とお出かけしている間に。掃除中は換気扇を回し、窓を開けて空気を入れかえます。" },
  { t: "塩素系の洗浄剤は、1日に1種類だけ使う", d: "国民生活センターは、必ず単独で使い、ほかの洗浄剤を続けて使わないよう呼びかけています。「1日1種類」と決めておくと迷いません（編集部）。" },
  { t: "使ったあとは、水をたっぷり流す", d: "流す水が少ないと、排水口の中に洗浄剤が残ることがあります。" },
  { t: "洗剤を、ペットボトルやコップに移さない", d: "東京都は、食器や飲み物の容器に移しかえると誤飲のもとになると注意しています。" },
  { t: "高い所に置くだけで安心しない", d: "いすを台にして手に取ることがあります。消費者庁は、鍵のかかる場所にしまうなど、いくつかの対策を組み合わせるようすすめています。" },
  { t: "終わったら「3つの忘れ」を見て回る", d: "窓の閉め忘れ、家具のもどし忘れ、洗剤の置き忘れ。消費者庁も、掃除のあとに注意するよう呼びかけています。" },
];

const timeline = [
  { when: "12月26日（土）・27日（日）", what: "洗剤を使う場所を、大人だけで", note: "お風呂・トイレ・キッチン。片方が子どもと公園へ行く間に進めるとスムーズ" },
  { when: "12月28日（月）・29日（火）", what: "子どもと一緒に、水ぶきとおもちゃの整理", note: "早見表から1人1〜2個。長くても30分くらいで切り上げる" },
  { when: "12月30日（水）", what: "ゴミ出しと、床の仕上げ", note: "年内最後のゴミの日は地域でちがうので、早めに確認" },
  { when: "12月31日（木）", what: "玄関と「3つの忘れ」だけ見て、おしまい", note: "大晦日は食事の準備もあるので、掃除は軽めに" },
];

const faqs = [
  { q: "子どもは何歳から大掃除を手伝える？", a: "決まった年齢はありません。オキシクリーン調べ（2025年）では、はじめて手伝った年齢は3歳がいちばん多く18.6%、3〜5歳を合わせると46.0%でした。一方で「まだ手伝っていない」家庭も26.1%あります。その子がやりたがったときが始めどきです。" },
  { q: "重曹やクエン酸なら、子どもと使っても大丈夫？", a: "クエン酸は、塩素系の洗浄剤とまざると有害な塩素ガスが出ます。国民生活センターにも、浴室で同時に使って具合が悪くなった例が寄せられています。小さな子とのお手伝いは、水ぶきだけにしておくとシンプルです（編集部）。" },
  { q: "塩素のようなツンとしたにおいがしたら？", a: "まず子どもと一緒に、その場を離れましょう。国民生活センターは、塩素ガスを吸いこんでしまったら医師に相談するよう案内しています。" },
  { q: "大掃除が年内に終わらなかったら？", a: "年が明けてからでも大丈夫です。オキシクリーン調べでは、末っ子が7〜12歳のママの57.7%が、2025年の大掃除は「簡単に済ませる」と答えていました。全部をやろうとせず、今年は1か所だけと決めるのもひとつの方法です。" },
];

const sources = [
  { name: "消費者庁「Vol.613 掃除中の事故に気を付けて!」", url: "https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20221219/" },
  { name: "消費者庁「Vol.619 誤飲による中毒事故を起こさないようにするために」", url: "https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20230217" },
  { name: "東京消防庁「掃除中の事故に注意！」", url: "https://www.tfd.metro.tokyo.lg.jp/lfe/nichijo/cleaning.html" },
  { name: "国民生活センター「住宅用塩素系洗浄剤の使い方－まぜるな危険！浴室などで事故が発生しています－」", url: "https://www.kokusen.go.jp/news/data/n-20260318_1.html" },
  { name: "東京都保健医療局「住まいの洗浄剤正しく使って安全な暮らし」", url: "https://www.hokeniryo.metro.tokyo.lg.jp/anzen/iyaku/anzen/senjouzai.html" },
  { name: "株式会社グラフィコ「育児ステージ別・ママたちの大掃除を調査」（オキシクリーン調べ、2025年12月4日）", url: "https://www.atpress.ne.jp/releases/561841/att_561841_1.pdf" },
  { name: "日本中毒情報センター「中毒110番・電話サービス」", url: "https://www.j-poison-ic.jp/110serviece/" },
  { name: "厚生労働省「子ども医療電話相談事業（♯8000）について」", url: "https://www.mhlw.go.jp/topics/2006/10/tp1010-3.html" },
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

export default function OsoujiPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <nav aria-label="パンくずリスト" className="text-sm text-zinc-500 mb-8">
        <ol className="flex flex-wrap gap-1 items-center">
          <li><Link href="/" className="hover:underline">ホーム</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/gyouji/" className="hover:underline">年中行事</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/gyouji/omisoka/" className="hover:underline">大晦日</Link></li>
          <li aria-hidden="true">/</li>
          <li className="text-zinc-800">{article.title}</li>
        </ol>
      </nav>

      <article>
        <header className="mb-8">
          <span className="w-eyebrow">🎆 大晦日</span>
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
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>大掃除デビューは<strong>3歳がいちばん多い</strong>。3〜5歳で始めた家庭が46.0%（オキシクリーン調べ）</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>子どもには<strong>水ぶき・片づけ・たたむ</strong>を。洗剤・高い所・窓の外側は大人の仕事</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>掃除中の事故で救急搬送される人は<strong>12月がいちばん多い</strong>（東京消防庁、大人もふくむ）</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>終わったら「窓の閉め忘れ・家具のもどし忘れ・洗剤の置き忘れ」の<strong>3つの忘れ</strong>をチェック</span></li>
          </ul>
        </div>

        <div className="prose-content space-y-10 text-zinc-700 leading-relaxed">
          {/* ===== 結論 ===== */}
          <section>
            <h2 className={`${h2} mt-2`}>「場所」と「時間」を分ければ、子どもがいても進む</h2>
            <p>
              子どもがいる家の大掃除は、<strong>洗剤を使う掃除は大人だけの時間に、水ぶきと片づけは子どもと一緒に</strong>。この2つに分けると、ぐっと進めやすくなります。
            </p>
            <p className="mt-3">
              この記事では、年齢別に任せやすいお手伝いの早見表と、掃除中に実際にあった子どもの事故、大晦日までの段取りをまとめました。
            </p>
          </section>

          {/* ===== デビュー年齢 ===== */}
          <section>
            <h2 className={h2}>みんなは何歳から手伝っている？</h2>
            <p>
              3〜12歳の子がいるママへの調査では、はじめて大掃除を手伝った年齢は<strong>3歳がいちばん多く18.6%</strong>でした。
            </p>
            <Figure title="子どもがはじめて大掃除を手伝った年齢（591人）" note={`${SOURCE_OXI}「7〜12歳」は、1歳ごとの割合を編集部で足したものです。`}>
              <ul className="space-y-3">
                {debut.map((d) => (
                  <li key={d.label} title={`${d.label}：${d.value.toFixed(1)}%`}>
                    <div className="flex justify-between gap-3 text-[13px] mb-1">
                      <span className={d.label === "3歳" ? "font-bold" : undefined}>{d.label}</span>
                      <span className="font-bold tabular-nums shrink-0">{d.value.toFixed(1)}%</span>
                    </div>
                    <div className="h-3 rounded-full" style={{ background: "var(--bg-soft)" }}>
                      <div
                        className="h-3 rounded-full"
                        style={{ width: `${(d.value / debutMax) * 100}%`, background: d.label === "3歳" ? "var(--accent)" : "var(--green)" }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </Figure>
            <p>
              「まだ手伝っていない」家庭も4軒に1軒ほど。早い・遅いを気にしなくて大丈夫です。
            </p>
          </section>

          {/* ===== 早見表 ===== */}
          <section>
            <h2 className={h2}>年齢別 大掃除のお手伝い早見表</h2>
            <p>
              年齢は目安です。その子の「やってみたい」に合わせて、1人1〜2個から選んでみてください。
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
                    <div><dt className="text-xs font-bold text-zinc-500">任せやすいこと</dt><dd className="font-semibold">{a.task}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">うまくいくコツ</dt><dd>{a.tip}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">気をつけること</dt><dd>{a.care}</dd></div>
                  </dl>
                </li>
              ))}
            </ul>

            <div className="table-scroll mt-5 hidden sm:block">
              <table className="w-full text-sm border-collapse border border-zinc-200 min-w-[600px]">
                <thead>
                  <tr>
                    <th className="text-left p-3 border border-zinc-200 font-semibold w-[150px]">年齢</th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">任せやすいこと</th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">うまくいくコツ</th>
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
                      <td className="p-3 border border-zinc-200 align-top font-semibold">{a.task}</td>
                      <td className="p-3 border border-zinc-200 align-top">{a.tip}</td>
                      <td className="p-3 border border-zinc-200 align-top">{a.care}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              お手伝いの年齢に国などの決まった基準はないため、この表は、調査と事故の情報をもとにした編集部の目安です。
            </p>

            <h3 className={h3}>ママたちが「任せたい」掃除、「任せたくない」掃除</h3>
            <Figure title="子どもに任せたい？ 任せたくない？（661人）" note={`${SOURCE_OXI}10項目のうち7項目を選んでのせました。「任せたい」は「すべて」と「部分的に」の合計、残りは「わからない」です。`}>
              <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs mb-4" aria-label="凡例">
                <li className="flex items-center gap-1.5">
                  <span className="inline-block w-3 h-3 rounded-sm" style={{ background: "var(--green)" }} aria-hidden="true" />
                  任せたい
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="inline-block w-3 h-3 rounded-sm" style={{ background: "var(--accent)" }} aria-hidden="true" />
                  任せたくない
                </li>
              </ul>
              <ul className="space-y-4">
                {tasks.map((t) => (
                  <li key={t.label}>
                    <p className="text-[13px] font-bold mb-1">{t.label}</p>
                    <div className="flex h-3 rounded-full overflow-hidden gap-[2px]" style={{ background: "var(--bg-soft)" }} aria-hidden="true">
                      <div style={{ width: `${t.yes}%`, background: "var(--green)" }} title={`任せたい：${t.yes.toFixed(1)}%`} />
                      <div style={{ width: `${t.no}%`, background: "var(--accent)" }} title={`任せたくない：${t.no.toFixed(1)}%`} />
                    </div>
                    <p className="flex justify-between gap-3 text-xs mt-1 tabular-nums">
                      <span>任せたい {t.yes.toFixed(1)}%</span>
                      <span>任せたくない {t.no.toFixed(1)}%</span>
                    </p>
                  </li>
                ))}
              </ul>
            </Figure>
            <p>
              たたむ・拭く・掃くは7割前後のママが「任せたい」と答えた一方、<strong>漂白剤や洗剤を使う掃除は56.4%が「任せたくない」</strong>。洗剤は大人、という線引きは多くの家庭に共通しています。
            </p>
          </section>

          {/* ===== 月別グラフ ===== */}
          <section>
            <h2 className={h2}>掃除中の事故は、12月がいちばん多い</h2>
            <p>
              東京消防庁によると、掃除中の事故で救急搬送された人は、5年間で4,494人。月別では<strong>12月が656人</strong>で、いちばん少ない1月（273人）の約2.4倍でした。
            </p>
            <Figure title="掃除中の事故で救急搬送された人数（月別・5年間の合計）" note={SOURCE_TFD}>
              <ul className="flex items-end gap-[3px] sm:gap-2" aria-label="月別の救急搬送人数">
                {months.map((v, i) => (
                  <li key={i} className="flex-1 min-w-0 text-center" title={`${i + 1}月：${v}人`}>
                    <span className={`block tabular-nums text-[10px] sm:text-xs mb-1 ${i === 11 ? "font-black" : ""}`}>{v}</span>
                    <span
                      className="block rounded-t-[4px]"
                      style={{ height: `${Math.round((v / monthMax) * 150)}px`, background: i === 11 ? "var(--accent)" : "var(--green)" }}
                      aria-hidden="true"
                    />
                    <span className={`block text-[10px] sm:text-xs mt-1 ${i === 11 ? "font-black" : ""}`}>{i + 1}<span className="hidden sm:inline">月</span></span>
                  </li>
                ))}
              </ul>
              <p className="text-xs mt-2 text-zinc-500 sm:hidden">横の数字は月、棒の上の数字は人数です。</p>
            </Figure>
            <p>
              いちばん多いのは「ころぶ」事故で4割以上、次が「落ちる」事故で2割以上。60〜80歳代が約6割をしめるので、<strong>帰省先でおじいちゃん・おばあちゃんが高い所を掃除しているとき</strong>も、声をかけてあげたいですね。
            </p>
          </section>

          {/* ===== 事故の実例 ===== */}
          <section>
            <h2 className={h2}>掃除中に、実際にあった子どもの事故</h2>
            <p>
              消費者庁が紹介している事例です。窓を開ける、家具を動かす、洗剤を出す。<strong>家の中がふだんとちがう状態のとき</strong>に起きています。
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {cases.map((c) => (
                <li key={c.place} className="w-card p-4">
                  <p className="round font-black text-zinc-800 flex items-center gap-2">
                    <span aria-hidden="true">{c.icon}</span>
                    {c.place}
                    <span className="text-xs font-bold text-zinc-500">（{c.age}）</span>
                  </p>
                  <p className="text-sm mt-2">{c.what}</p>
                  <p className="text-sm mt-2 c-green c-bg rounded-xl px-3 py-2"><strong>こうすると安心：</strong>{c.how}</p>
                </li>
              ))}
            </ul>
            <p className="text-xs mt-3 text-zinc-500">
              事例の出典：消費者庁「Vol.613 掃除中の事故に気を付けて!」（内容は短くまとめています）。「こうすると安心」は、消費者庁の呼びかけをもとに編集部でまとめました。
            </p>
          </section>

          {/* ===== まぜるな危険 ===== */}
          <section>
            <h2 className={h2}>塩素系の洗浄剤と、まぜてはいけない物</h2>
            <p>
              カビ取り剤などの塩素系の洗浄剤は、ほかの物とまざると<strong>有害な塩素ガス</strong>が出ることがあります。洗剤どうしだけでなく、クエン酸やアルコールでも起こります。
            </p>
            <Figure title="塩素系の洗浄剤と一緒に使わない物" note="出典：国民生活センター「住宅用塩素系洗浄剤の使い方」（2026年3月18日）。ここにのせた物がすべてではありません。使う前に、容器の表示を確かめてください。">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="c-purple c-bg rounded-2xl p-4 text-center w-full sm:w-44 shrink-0">
                  <p className="text-2xl" aria-hidden="true">🧴</p>
                  <p className="font-bold text-sm mt-1">塩素系の洗浄剤</p>
                  <p className="text-xs mt-1">カビ取り剤・排水口用など</p>
                </div>
                <p className="round font-black text-2xl" aria-label="と">＋</p>
                <ul className="grid gap-2 w-full">
                  {mix.map((m) => (
                    <li key={m.name} className="c-yellow c-bg rounded-xl px-3 py-2 text-sm flex items-center gap-2">
                      <span aria-hidden="true">{m.icon}</span>
                      <span><strong>{m.name}</strong><span className="block text-xs">{m.ex}</span></span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="c-red c-bg rounded-xl px-4 py-3 mt-4 text-sm text-center font-bold">
                <span aria-hidden="true">⚠️ </span>有害な塩素ガスが発生
              </p>
            </Figure>
            <p>
              国民生活センターのテストでは、浴室でスプレー式の塩素系洗浄剤と酸性洗浄剤を一緒に使うと、<strong>数分後には塩素ガスが16ppmを超えました</strong>。同センターの資料で「生命の危険がある濃度」とされる高さです。
            </p>
          </section>

          {/* ===== チェックリスト ===== */}
          <section>
            <h2 className={h2}>子どもがいる家の 大掃除チェックリスト</h2>
            <ul className="space-y-3 mt-4">
              {checklist.map((c) => (
                <li key={c.t} className="w-card p-4 flex gap-3">
                  <span className="c-green c-tag grid place-items-center w-6 h-6 rounded-full text-xs font-black shrink-0 mt-0.5" aria-hidden="true">✓</span>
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
            <h2 className={h2}>大晦日までの大掃除スケジュール（2026年）</h2>
            <p>洗剤を使う場所を先に終わらせて、大晦日は軽めにするのがコツです。</p>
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
            <p className="mt-4 text-sm">
              大晦日の夜の過ごし方は、
              <Link href="/gyouji/omisoka/guide/yofukashi/" className="underline underline-offset-2 hover:opacity-80">
                大晦日、子どもは何時に寝かせる？
              </Link>
              の記事にまとめています。
            </p>
          </section>

          {/* ===== もしものとき ===== */}
          <section>
            <h2 className={h2}>もし、洗剤が目や口に入ったら</h2>
            <div className="w-card p-5 c-red c-bg">
              <p>
                息が苦しそう、ぐったりしているなど、様子がおかしいときは<strong>すぐに119番</strong>へ。
              </p>
              <ul className="text-sm mt-3 space-y-1.5">
                <li>· <strong>目に入った：</strong>流れる水で15分以上洗い、眼科へ</li>
                <li>· <strong>酸性・アルカリ性の強い洗浄剤を飲んだ：</strong>吐かせずに、すぐ病院へ</li>
                <li>· <strong>病院へ行くとき：</strong>洗剤の容器や袋を持っていき、飲んだ量と時間を伝える</li>
              </ul>
              <p className="text-xs mt-3 text-zinc-600">目と口に入ったときの対応の出典：東京都保健医療局「住まいの洗浄剤正しく使って安全な暮らし」</p>
            </div>

            <h3 className={h3}>迷ったときの相談先</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="w-card p-4">
                <p className="round font-black text-zinc-800">中毒110番（一般向け・無料）</p>
                <p className="text-sm mt-1.5">
                  大阪 <a href="tel:0727272499" className="underline tabular-nums">072-727-2499</a>
                  <br />
                  つくば <a href="tel:0298529999" className="underline tabular-nums">029-852-9999</a>
                  <br />
                  365日24時間。洗剤などの化学物質で、実際に事故が起きたときの相談先です。
                </p>
              </div>
              <div className="w-card p-4">
                <p className="round font-black text-zinc-800">こども医療でんわ相談 ♯8000</p>
                <p className="text-sm mt-1.5">休日・夜間に、子どもの具合で困ったときの電話相談。相談できる時間は都道府県ごとにちがいます。</p>
              </div>
            </div>
          </section>

          {/* ===== FAQ ===== */}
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

          {/* ===== まとめ ===== */}
          <section>
            <h2 className={h2}>まとめ</h2>
            <p>
              大掃除は、洗剤を使う場所を大人だけの時間に、水ぶきと片づけを子どもと一緒に。お手伝いは年齢に合わせて1人1〜2個で十分です。終わったら、窓・家具・洗剤の「3つの忘れ」を見て回って、すっきりした気持ちで大晦日を迎えましょう。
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
              この記事は、家庭での掃除についての一般的な情報です。体調のことで心配なときは、かかりつけの医師に相談してください。
            </p>
          </section>
        </div>

        <div className="mt-10 pt-6" style={{ borderTop: "1px solid var(--border)" }}>
          <Link href="/gyouji/omisoka/" className="text-sm hover:underline" style={{ color: "var(--text-dim)" }}>
            ← 大晦日トップへ戻る
          </Link>
        </div>
      </article>
    </div>
  );
}
