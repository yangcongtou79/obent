import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { getArticle } from "@/content/articles";

const article = getArticle("choco")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  openGraph: {
    title: `${article.title} | ${site.name}`,
    description: article.description,
    url: `${site.url}/gyouji/valentine/guide/choco/`,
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

const SOURCE_BAR =
  "出典：チョコレートは東京都健康安全研究センターのリーフレット（令和2〜3年度に都が調べた、板チョコ1枚55gあたりの平均）。子どもの目安はカナダ保健省の一日摂取目安量（厚生労働省「食品に含まれるカフェインの過剰摂取についてQ&A」で紹介）。";

const CHOCO = "var(--accent)";
const GUIDE = "var(--green)";

// 1つの軸（mg）で、チョコ1枚の量と子どもの一日の目安をくらべる
const bars = [
  { label: "カカオ分45%未満のチョコ 1枚", value: 16, kind: "choco" },
  { label: "カカオ分70%台のチョコ 1枚", value: 55, kind: "choco" },
  { label: "4〜6歳の一日の目安", value: 45, kind: "guide" },
  { label: "7〜9歳の一日の目安", value: 62.5, kind: "guide" },
  { label: "10〜12歳の一日の目安", value: 85, kind: "guide" },
] as const;
const barMax = 90;

// 目安量は、板チョコ何枚分にあたるか（目安量 ÷ 1枚のカフェイン量。小数第1位まで）
const sheets = [
  { age: "4〜6歳", icon: "🎒", color: "yellow", guide: "45mg", milk: "約2.8枚", dark: "約0.8枚" },
  { age: "7〜9歳", icon: "✏️", color: "green", guide: "62.5mg", milk: "約3.9枚", dark: "約1.1枚" },
  { age: "10〜12歳", icon: "📚", color: "blue", guide: "85mg", milk: "約5.3枚", dark: "約1.5枚" },
];

// 年齢別 親子の手作りでできること（編集部の目安）
const ages = [
  {
    age: "0〜3歳",
    icon: "🍼",
    color: "red",
    eat: "急いで食べさせなくてOK",
    make: "できあがったチョコに、大人と一緒にカラフルなトッピングをのせる",
    watch: "ナッツ入りは食べさせない。熱いチョコやボウルに手が届かないようにする",
  },
  {
    age: "4〜6歳",
    icon: "🎒",
    color: "yellow",
    eat: "ミルク系を少し。高カカオは控えめに",
    make: "溶かしたチョコを型に流す、型から出す、袋に入れる",
    watch: "5歳以下はナッツ入りを食べさせない。湯せんは大人がする",
  },
  {
    age: "7〜9歳",
    icon: "✏️",
    color: "green",
    eat: "おやつの量を決めて",
    make: "大人と一緒に湯せん、チョコをきざむ、ラッピングとカードづくり",
    watch: "包丁と熱いお湯は、大人がそばで見守る",
  },
  {
    age: "10〜12歳",
    icon: "📚",
    color: "blue",
    eat: "コーラやお茶と合わせた量も意識",
    make: "レシピを見ながら自分で作る。友チョコを配る数も自分で決める",
    watch: "配る相手にアレルギーがないか、材料メモを添える",
  },
];

// 表示が義務の「特定原材料」9品目（2026年4月から）。チョコのお菓子によく使われるものに印
const allergens = [
  { name: "乳", choco: true },
  { name: "卵", choco: true },
  { name: "小麦", choco: true },
  { name: "落花生", choco: true },
  { name: "くるみ", choco: true },
  { name: "カシューナッツ", choco: true },
  { name: "そば", choco: false },
  { name: "えび", choco: false },
  { name: "かに", choco: false },
];

const checklist = [
  { t: "食べる量を、先に決めておく", d: "「今日はこのひと袋」のように決めておくと、もらったチョコを一度に食べすぎずにすみます。" },
  { t: "高カカオのチョコは、子どもには少なめに", d: "カカオ分70%台の板チョコ1枚には約55mgのカフェイン。4〜6歳の一日の目安（45mg）をこえてしまいます。" },
  { t: "夜や寝る前は、さけるのが安心", d: "カフェインには眠気をさます働きがあります。おやつの時間に食べるようにしましょう。" },
  { t: "5歳以下の子には、ナッツ入りを食べさせない", d: "消費者庁は、かたい豆やナッツ類を5歳以下の子に食べさせないよう呼びかけています。アーモンドチョコなども同じです。" },
  { t: "友チョコには、材料メモを添える", d: "手作りのお菓子には、市販品のようなアレルギー表示がありません。乳・卵・小麦・ナッツなど、使った材料を書いておくと相手の家族が安心です。" },
  { t: "湯せんのお湯と包丁は、大人の担当に", d: "小さな子には「型に流す」「トッピングをのせる」など、熱くない・切らない作業をまかせます。" },
];

const timeline = [
  { when: "2週間前", what: "作るもの・配る相手を決める", note: "園や学校で、お菓子の交換をしてよいかも確かめておく" },
  { when: "1週間前", what: "材料とラッピングをそろえる", note: "小さな子と食べるなら、ナッツの入っていないチョコを選ぶ" },
  { when: "2〜3日前", what: "親子で手作り", note: "作業は年齢に合わせて分担。材料メモもこのとき書いておく" },
  { when: "2月14日（日）", what: "渡す・食べる", note: "食べるのはおやつの時間に、決めた量だけ" },
];

const sources = [
  { name: "厚生労働省「食品に含まれるカフェインの過剰摂取についてQ&A ～カフェインの過剰摂取に注意しましょう～」", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000170477.html" },
  { name: "東京都健康安全研究センター リーフレット「食事からのカフェインについて」（令和2〜3年度の調査結果）", url: "https://www.tmiph.metro.tokyo.lg.jp/files/k_shokuhin/ae941cabb84649c7dd91a976ad0fd164.pdf" },
  { name: "食品安全委員会 ファクトシート「食品中のカフェイン」（最終更新日：平成30年2月23日）", url: "https://www.fsc.go.jp/factsheets/index.data/factsheets_caffeine.pdf" },
  { name: "農林水産省「カフェインの過剰摂取について」", url: "https://www.maff.go.jp/j/syouan/seisaku/risk_analysis/priority/hazard_chem/caffeine.html" },
  { name: "消費者庁「食物アレルギー表示に関する情報」", url: "https://www.caa.go.jp/policies/policy/food_labeling/food_sanitation/allergy/" },
  { name: "愛知県衛生研究所「食品におけるアレルギー表示について」（2026年5月更新）", url: "https://www.pref.aichi.jp/eiseiken/5f/allergy.html" },
  { name: "消費者庁「Vol.644 硬い豆やナッツ類をはじめとする食品での窒息や誤嚥に注意!」（2024年1月22日）", url: "https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20240122/" },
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

export default function ChocoPage() {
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
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>チョコレートにはカフェインがふくまれ、<strong>カカオ分が高いほど多い</strong>（板チョコ1枚で約16mg〜約55mg）</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>カナダ保健省の目安では、<strong>4〜6歳は一日45mgまで</strong>。高カカオの板チョコ1枚でこえてしまう</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>日本には、子どものカフェインの量の決まりはまだない。海外の目安を参考に、量を決めて楽しむ</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>親子の手作りは、年齢で作業を分けて。友チョコには材料メモを添えると安心</span></li>
          </ul>
        </div>

        <div className="prose-content space-y-10 text-zinc-700 leading-relaxed">
          {/* ===== 結論 ===== */}
          <section>
            <h2 className={`${h2} mt-2`}>チョコにも、カフェインが入っている</h2>
            <p>
              カフェインというとコーヒーやお茶を思いうかべますが、チョコレートの原料のカカオ豆にも、カフェインが自然にふくまれています。東京都健康安全研究センターは、<strong>カカオ分の割合が高いチョコほど、カフェインが多い</strong>と伝えています。
            </p>
            <p className="mt-3">
              カフェインには、頭がさえて眠気がさめる働きがあります。いっぽうで、とりすぎると、めまい・心拍数が増える・興奮・不眠・下痢・吐き気などが起こることがあるとされています。体の小さい子どもは、大人より少ない量で影響が出やすいので、量を意識しておくと安心です。
            </p>
          </section>

          {/* ===== グラフ ===== */}
          <section>
            <h2 className={h2}>板チョコ1枚のカフェインと、子どもの一日の目安</h2>
            <p>
              日本では、カフェインをどのくらいまでとってよいかという国の目安は、まだ決められていません。そこで厚生労働省は、海外の目安を紹介しています。そのひとつ、<strong>カナダ保健省の子どもの目安</strong>と、東京都が調べた板チョコ1枚のカフェインの量をくらべてみました。
            </p>
            <Figure title="カフェインの量（mg）：板チョコ1枚（55g）と子どもの一日の目安" note={SOURCE_BAR}>
              <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs mb-4" aria-label="凡例">
                <li className="flex items-center gap-1.5">
                  <span className="inline-block w-3 h-3 rounded-sm" style={{ background: CHOCO }} aria-hidden="true" />
                  板チョコ1枚のカフェイン
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="inline-block w-3 h-3 rounded-sm" style={{ background: GUIDE }} aria-hidden="true" />
                  子どもの一日の目安（カナダ保健省）
                </li>
              </ul>
              <ul className="space-y-3" role="img" aria-label="カカオ分45%未満のチョコ1枚 約16mg、カカオ分70%台のチョコ1枚 約55mg、4〜6歳の一日の目安 45mg、7〜9歳 62.5mg、10〜12歳 85mg">
                {bars.map((b) => (
                  <li key={b.label}>
                    <div className="flex justify-between gap-3 text-sm mb-1">
                      <span>{b.label}</span>
                      <span className="font-bold tabular-nums text-zinc-800 shrink-0">
                        {b.kind === "choco" ? "約" : ""}
                        {b.value}mg
                      </span>
                    </div>
                    <div className="h-3 rounded-full" style={{ background: "var(--border)" }}>
                      <div
                        className="h-3 rounded-full"
                        style={{ width: `${(b.value / barMax) * 100}%`, background: b.kind === "choco" ? CHOCO : GUIDE }}
                        title={`${b.label}：${b.kind === "choco" ? "約" : ""}${b.value}mg`}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </Figure>
            <p>
              カカオ分70%台の高カカオチョコは、<strong>1枚で約55mg</strong>。4〜6歳の一日の目安（45mg）を1枚でこえてしまいます。ふつうのミルクチョコのようにカカオ分が45%未満のものは、1枚で約16mgです。
            </p>
          </section>

          {/* ===== 早見表 ===== */}
          <section>
            <h2 className={h2}>年齢別 「一日の目安」は板チョコ何枚分？ 早見表</h2>
            <p>
              カナダ保健省の一日の目安を、板チョコ（1枚55g）の枚数にすると、次のようになります。ただし、これは<strong>チョコだけを食べたときの計算</strong>です。コーラやお茶など、ほかの食べ物や飲み物のカフェインも合わせた一日の量なので、「この枚数まで食べてよい」という意味ではありません。
            </p>

            {/* スマホではカード、タブレット以上では表 */}
            <ul className="sm:hidden mt-5 space-y-3">
              {sheets.map((s) => (
                <li key={s.age} className={`c-${s.color} w-card overflow-hidden`}>
                  <p className="c-tag round font-black px-4 py-2.5 flex items-center gap-2">
                    <span aria-hidden="true">{s.icon}</span>
                    {s.age}
                  </p>
                  <dl className="px-4 py-3 text-sm space-y-2">
                    <div><dt className="text-xs font-bold text-zinc-500">一日の目安（カナダ保健省）</dt><dd className="font-semibold">{s.guide}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">カカオ分45%未満のチョコなら</dt><dd>{s.milk}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">カカオ分70%台のチョコなら</dt><dd>{s.dark}</dd></div>
                  </dl>
                </li>
              ))}
            </ul>

            <div className="table-scroll mt-5 hidden sm:block">
              <table className="w-full text-sm border-collapse border border-zinc-200 min-w-[560px]">
                <thead>
                  <tr>
                    <th className="text-left p-3 border border-zinc-200 font-semibold w-[120px]">年齢</th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">一日の目安<br /><span className="text-xs font-normal text-zinc-500">カナダ保健省</span></th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">カカオ分45%未満<br /><span className="text-xs font-normal text-zinc-500">1枚 約16mg</span></th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">カカオ分70%台<br /><span className="text-xs font-normal text-zinc-500">1枚 約55mg</span></th>
                  </tr>
                </thead>
                <tbody>
                  {sheets.map((s) => (
                    <tr key={s.age}>
                      <th scope="row" className={`c-${s.color} text-left p-3 border border-zinc-200 align-top`}>
                        <span className="round c-tag inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[13px] font-bold whitespace-nowrap">
                          <span aria-hidden="true">{s.icon}</span>
                          {s.age}
                        </span>
                      </th>
                      <td className="p-3 border border-zinc-200 align-top font-semibold tabular-nums">{s.guide}</td>
                      <td className="p-3 border border-zinc-200 align-top tabular-nums">{s.milk}</td>
                      <td className="p-3 border border-zinc-200 align-top tabular-nums">{s.dark}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              枚数は、一日の目安を板チョコ1枚のカフェインの量（東京都の調査の平均）でわった、編集部の計算です。チョコの種類や商品によってカフェインの量はちがいます。4歳未満の目安は、厚生労働省のページでは紹介されていません。
            </p>

            <h3 className={h3}>チョコは「おやつ」としての量も大切</h3>
            <p>
              チョコレートは砂糖や脂肪も多いお菓子です。カフェインの目安より少ない枚数でも、おやつとしては食べすぎになることがあります。小さな子には、ひとかけ・ひと粒ずつなど、ふだんのおやつと同じくらいの量にしておくと安心です。
            </p>
          </section>

          {/* ===== 年齢別 手作り ===== */}
          <section>
            <h2 className={h2}>年齢別 親子の手作りチョコでできること</h2>
            <p>
              バレンタインは、親子でお菓子作りを楽しむよい機会です。年齢に合わせて作業を分ければ、小さな子も「自分で作った！」を味わえます。
            </p>

            <ul className="sm:hidden mt-5 space-y-3">
              {ages.map((a) => (
                <li key={a.age} className={`c-${a.color} w-card overflow-hidden`}>
                  <p className="c-tag round font-black px-4 py-2.5 flex items-center gap-2">
                    <span aria-hidden="true">{a.icon}</span>
                    {a.age}
                  </p>
                  <dl className="px-4 py-3 text-sm space-y-2">
                    <div><dt className="text-xs font-bold text-zinc-500">食べるとき</dt><dd className="font-semibold">{a.eat}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">まかせられる作業</dt><dd>{a.make}</dd></div>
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
                    <th className="text-left p-3 border border-zinc-200 font-semibold w-[150px]">食べるとき</th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">まかせられる作業</th>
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
                      <td className="p-3 border border-zinc-200 align-top">{a.make}</td>
                      <td className="p-3 border border-zinc-200 align-top">{a.watch}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              「5歳以下にナッツを食べさせない」は消費者庁の呼びかけによるものです。そのほかの作業の分け方は編集部による目安です。
            </p>
          </section>

          {/* ===== アレルギー ===== */}
          <section>
            <h2 className={h2}>友チョコの前に知っておきたい アレルギー表示</h2>
            <p>
              市販のお菓子には、アレルギーを起こしやすい原材料のうち、表示が義務になっているもの（<strong>特定原材料</strong>）が書かれています。2026年4月1日からカシューナッツが加わり、<strong>今は9品目</strong>です。
            </p>
            <Figure title="表示が義務の「特定原材料」9品目" note="出典：消費者庁「食物アレルギー表示に関する情報」、愛知県衛生研究所「食品におけるアレルギー表示について」（2026年5月更新）。カシューナッツの表示は、2028年3月31日までの切りかえ期間があります。">
              <ul className="flex flex-wrap gap-2" aria-label="特定原材料9品目">
                {allergens.map((a) => (
                  <li
                    key={a.name}
                    className={`${a.choco ? "c-red c-tag" : ""} round font-bold text-sm px-3 py-1.5 rounded-full`}
                    style={a.choco ? undefined : { color: "var(--text-dim)", border: "1px solid var(--border)" }}
                  >
                    {a.choco && <span aria-hidden="true">🍫 </span>}
                    {a.name}
                  </li>
                ))}
              </ul>
              <p className="text-sm mt-4">
                🍫の印は、チョコのお菓子や手作りの材料によく使われるもの（編集部）。ミルクチョコには乳、クッキーやケーキには小麦や卵、ナッツ入りのチョコには落花生やくるみなどが入っていることがあります。
              </p>
            </Figure>
            <p>
              手作りのお菓子には、こうした表示がありません。友チョコを交換するときは、<strong>使った材料をカードに書いて添える</strong>と、相手の家族が確かめやすくなります。園や学校によっては、お菓子の交換を決まりで止めていることもあるので、先に確かめておきましょう。
            </p>
          </section>

          {/* ===== チェックリスト ===== */}
          <section>
            <h2 className={h2}>バレンタインの チョコ安心チェックリスト</h2>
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

          {/* ===== スケジュール ===== */}
          <section>
            <h2 className={h2}>バレンタインまでの準備スケジュール</h2>
            <p>2027年のバレンタインは2月14日（日）。園や学校がお休みの日なので、前の週のうちに準備しておくと落ち着いて当日を迎えられます。</p>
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

          {/* ===== FAQ ===== */}
          <section>
            <h2 className={h2}>よくある質問</h2>
            <div className="space-y-3">
              <details className="w-card p-4 group">
                <summary className="font-bold text-zinc-800 cursor-pointer list-none flex justify-between gap-3">
                  Q. チョコは何歳から食べていい？
                  <span className="c-red c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                </summary>
                <p className="text-sm mt-3">
                  国が「何歳から」と決めているわけではありません。カフェインや砂糖がふくまれるので、小さいうちは急いで食べさせなくても大丈夫です。食べるときは、カカオ分の低いものを少しだけにして、ナッツ入りは5歳以下にはさけましょう。心配なことがあれば、かかりつけの医師に相談してください。
                </p>
              </details>

              <details className="w-card p-4 group">
                <summary className="font-bold text-zinc-800 cursor-pointer list-none flex justify-between gap-3">
                  Q. 夜に食べると眠れなくなる？
                  <span className="c-red c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                </summary>
                <p className="text-sm mt-3">
                  食品安全委員会のファクトシートでは、オーストリアの評価として、寝る直前に体重1kgあたり約1.4mgのカフェインをとると、子どもでも眠りにくくなることがあると紹介しています。体重20kgの子なら約28mgです。チョコはおやつの時間に食べるのがおすすめです。
                </p>
              </details>

              <details className="w-card p-4 group">
                <summary className="font-bold text-zinc-800 cursor-pointer list-none flex justify-between gap-3">
                  Q. ココアにもカフェインは入っている？
                  <span className="c-red c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                </summary>
                <p className="text-sm mt-3">
                  入っています。農林水産省のページでは、ピュアココア（粉）のカフェインは100gあたり0.2gと紹介されています。チョコと同じカカオ豆が原料なので、チョコを食べた日はココアを控えめにするなど、一日の合計で考えましょう。
                </p>
              </details>

              <details className="w-card p-4 group">
                <summary className="font-bold text-zinc-800 cursor-pointer list-none flex justify-between gap-3">
                  Q. もらったチョコがたくさんあるときは？
                  <span className="c-red c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                </summary>
                <p className="text-sm mt-3">
                  一度に全部食べず、「一日にこれだけ」と決めて何日かに分けましょう。箱に日付シールをはって、子どもと一緒に「食べる日」を決めると、楽しみも長く続きます。
                </p>
              </details>
            </div>
          </section>

          {/* ===== まとめ ===== */}
          <section>
            <h2 className={h2}>まとめ</h2>
            <p>
              チョコレートにはカフェインがふくまれ、カカオ分が高いほど多くなります。高カカオの板チョコは1枚で4〜6歳の一日の目安をこえてしまうので、子どもにはカカオ分の低いものを、量を決めて。親子の手作りは年齢で作業を分け、友チョコには材料メモを添えれば、家族みんなで安心してバレンタインを楽しめます。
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
              この記事は、子どもの食べ物についての一般的な情報です。アレルギーや体調のことで心配なときは、かかりつけの医師に相談してください。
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
