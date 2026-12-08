import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { getArticle } from "@/content/articles";

const article = getArticle("otoshidama")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  openGraph: {
    title: `${article.title} | ${site.name}`,
    description: article.description,
    url: `${site.url}/gyouji/shogatsu/guide/otoshidama/`,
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

const SOURCE = "出典：知るぽると（金融広報中央委員会）「子どものくらしとお金に関する調査（第3回）2015年度調査」";

// 図表9「お年玉の総額」：学年ごとにいちばん多かった金額のはば
const amounts = [
  { grade: "小学1・2年生", icon: "🎒", color: "yellow", top: "1万円くらい", pct: 24.0, next: "2万円くらい（16.1%）、5,000円くらい（14.6%）" },
  { grade: "小学3・4年生", icon: "✏️", color: "green", top: "1万〜2万円未満", pct: 30.5, next: "2万〜3万円未満（21.3%）、3万〜5万円未満（16.6%）" },
  { grade: "小学5・6年生", icon: "📚", color: "blue", top: "1万〜2万円未満", pct: 26.5, next: "2万〜3万円未満（25.4%）、3万〜5万円未満（22.5%）" },
  { grade: "中学生", icon: "🎧", color: "purple", top: "1万〜5万円未満", pct: 64.7, next: "—" },
  { grade: "高校生", icon: "🎓", color: "red", top: "1万〜5万円未満", pct: 64.7, next: "—" },
];

// 図表8「お年玉をもらった相手」のうち「祖父母」
const grandparents = [
  { label: "小学1・2年生", value: 80.9 },
  { label: "小学3・4年生", value: 85.5 },
  { label: "小学5・6年生", value: 88.9 },
  { label: "中学生", value: 91.9 },
  { label: "高校生", value: 89.1 },
];

// 図表11「お年玉の取扱い（複数回答）」
const usage = [
  {
    grade: "小学3・4年生",
    items: [
      { label: "銀行や郵便局などに貯める", value: 48.0 },
      { label: "家の人に渡す", value: 45.7 },
      { label: "自分で持っている", value: 31.7 },
      { label: "特別なものを買う", value: 13.3 },
      { label: "おこづかいで足りないものを買う", value: 5.3 },
    ],
  },
  {
    grade: "小学5・6年生",
    items: [
      { label: "銀行や郵便局などに貯める", value: 49.4 },
      { label: "自分で持っている", value: 43.1 },
      { label: "家の人に渡す", value: 38.0 },
      { label: "特別なものを買う", value: 16.2 },
      { label: "おこづかいで足りないものを買う", value: 8.6 },
    ],
  },
  {
    grade: "中学生",
    items: [
      { label: "おこづかいとして管理し、足りない分にあてる", value: 51.9 },
      { label: "銀行や郵便局などに貯める", value: 42.1 },
      { label: "家の人に渡す", value: 29.3 },
      { label: "特別なものを買う・特別な支払いにあてる", value: 19.5 },
    ],
  },
  {
    grade: "高校生",
    items: [
      { label: "おこづかいとして管理し、足りない分にあてる", value: 61.5 },
      { label: "銀行や郵便局などに貯める", value: 38.2 },
      { label: "特別なものを買う・特別な支払いにあてる", value: 22.2 },
      { label: "家の人に渡す", value: 17.5 },
    ],
  },
];

// 図表12「自分の貯蓄の有無」
const savingKeys = [
  { key: "yes", label: "ある", color: "var(--green)" },
  { key: "family", label: "あるようだが、家の人が管理していてよくわからない", color: "var(--blue)" },
  { key: "no", label: "ない", color: "var(--accent)" },
  { key: "unknown", label: "わからない・無回答", color: "var(--border)" },
] as const;
const saving = [
  { grade: "小学3・4年生", yes: 39.6, family: 23.5, no: 19.8, unknown: 17.0 },
  { grade: "小学5・6年生", yes: 41.5, family: 28.9, no: 15.5, unknown: 14.2 },
  { grade: "中学生", yes: 39.9, family: 34.7, no: 11.6, unknown: 13.8 },
  { grade: "高校生", yes: 52.8, family: 28.8, no: 9.2, unknown: 9.2 },
];

// 図表16（中学生）「おこづかいの使い方について、計画を立てている」
const planning = [
  { label: "毎週・毎月など定期的に、同じ金額を貯めている子", value: 52.3 },
  { label: "中学生全体", value: 33.5 },
  { label: "お金はもらっているが、貯めていない子", value: 15.6 },
];

// 学年別の管理の目安（編集部）
const steps = [
  { age: "未就学〜小学1・2年生", icon: "🧸", color: "yellow", who: "親が預かる", how: "もらったら親子でいっしょに数え、「〇〇ちゃんのお金」として預かる。通帳や記録ノートを見せて、ちゃんと残っていることを伝える" },
  { age: "小学3・4年生", icon: "👛", color: "green", who: "一部を自分で", how: "「使う分」と「貯める分」を親子で決めて分ける。使う分は自分のおさいふで、おこづかい帳もいっしょにつける" },
  { age: "小学5・6年生", icon: "📒", color: "blue", who: "計画を立てて自分で", how: "1年で買いたいものを考えて、使う分の予定を立てる。貯める分は通帳で増えていくのを確かめる" },
  { age: "中学生・高校生", icon: "🏦", color: "purple", who: "自分で管理", how: "おこづかいと合わせて自分で管理。大きな買い物やキャッシュカードの使い方は、前もって家族で話し合っておく" },
];

const checklist = [
  { t: "だれから、いくらもらったかメモする", d: "お礼を伝えるときや、来年こちらからお年玉を渡すときの参考になります。子どもといっしょに書くと、金額を知るきっかけにも。" },
  { t: "その日のうちに、親子で数える", d: "ぽち袋のまま置いておくと、なくしたり、だれからのものかわからなくなったりしがちです。" },
  { t: "「使う」「貯める」の分け方を決める", d: "割合は家庭ごとに自由。先に話し合っておくと、あとでもめにくくなります。" },
  { t: "預かるときは、どこにあるかを伝える", d: "「家の人が管理していてよくわからない」と答えた子は、中学生で34.7%。預けた先を見せてあげると安心できます。" },
  { t: "お礼を伝える", d: "電話や手紙で「ありがとう」を。小さな子は、絵や写真をそえるのもおすすめです。" },
];

const timeline = [
  { when: "12月中", what: "家族でお年玉のルールを話し合う", note: "預かるか、自分で持つか。使う分と貯める分の分け方も決めておく" },
  { when: "12月下旬", what: "おこづかい帳や記録ノート、貯金箱を用意する", note: "小さな子は、ぽち袋をはれるノートにすると楽しく続けやすい" },
  { when: "1月1日〜3日", what: "お年玉をもらったら、だれからいくらかメモ", note: "その日のうちに親子でいっしょに数える" },
  { when: "三が日のあと", what: "決めたルールで「使う」「貯める」に分ける", note: "貯める分は通帳に入れて、ふえた数字をいっしょに見る" },
  { when: "1月中", what: "お礼を伝える", note: "電話・手紙・写真つきのメッセージなど" },
];

const sources = [
  { name: "知るぽると（金融広報中央委員会）「子どものくらしとお金に関する調査（第3回）2015年度調査」", url: "https://www.shiruporuto.jp/public/document/container/kodomo_chosa/2015/" },
  { name: "同 調査結果の概要（PDF）", url: "https://www.shiruporuto.jp/public/document/container/kodomo_chosa/2015/pdf/15kodomo.pdf" },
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
function BarList({ items, color = "var(--accent)", unit = "%", max }: { items: { label: string; value: number }[]; color?: string; unit?: string; max?: number }) {
  const top = max ?? Math.max(...items.map((i) => i.value));
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i.label} title={`${i.label}：${i.value}${unit}`}>
          <div className="flex justify-between gap-3 text-[13px] mb-1">
            <span>{i.label}</span>
            <span className="font-bold tabular-nums shrink-0">
              {i.value.toFixed(1)}
              {unit}
            </span>
          </div>
          <div className="h-3 rounded-full" style={{ background: "var(--bg-soft)" }}>
            <div className="h-3 rounded-full" style={{ width: `${(i.value / top) * 100}%`, background: color }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

const h2 = "text-xl font-bold text-zinc-800 mb-4";
const h3 = "text-base font-semibold text-zinc-800 mt-6 mb-3";

export default function OtoshidamaPage() {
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
          height={893}
          priority
          sizes="(min-width: 768px) 736px, 100vw"
          className="w-full h-auto rounded-[22px] mb-8"
          style={{ boxShadow: "var(--shadow)" }}
        />

        <div className="summary-box">
          <p className="text-sm font-semibold mb-3" style={{ color: "var(--text-on)" }}>この記事のポイント</p>
          <ul className="space-y-1.5 text-sm text-zinc-600">
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>全国約5万人の小・中・高校生への調査では、小学生は「1万円くらい〜2万円未満」、中高生は「1万〜5万円未満」がいちばん多い</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>小学生は「貯める」、中高生は「おこづかいとして管理し、足りない分にあてる」がいちばん多い</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>学年が上がるほど「自分で持つ」子がふえる。親が預かる時期から、少しずつ自分で管理する練習を</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>もらったら「だれから・いくら」をメモして、親子でいっしょに数えるのが第一歩</span></li>
          </ul>
        </div>

        <div className="prose-content space-y-10 text-zinc-700 leading-relaxed">
          {/* ===== 調査について ===== */}
          <section>
            <h2 className={`${h2} mt-2`}>この記事で使った調査について</h2>
            <p>
              この記事の数字は、知るぽると（金融広報中央委員会）が2015年度に行った「子どものくらしとお金に関する調査（第3回）」からとっています。全国290校の小学校・中学校・高校の協力で、<strong>50,149人</strong>の子どもが答えた、大きな調査です。少し前の調査なので、今の金額とはちがうこともあります。「だいたいの目安」として見てください。
            </p>
          </section>

          {/* ===== 金額の早見表 ===== */}
          <section>
            <h2 className={h2}>学年別 お年玉の金額の早見表</h2>
            <p>
              1年間にもらったお年玉の合計で、いちばん多かった金額のはばをまとめました。小学生は「1万円くらい〜2万円未満」、中学生・高校生は「1万〜5万円未満」が中心です。小学校の高学年では、<strong>2万〜3万円未満も25.4%</strong>と、1万円台とあまり変わらない多さでした。
            </p>

            {/* スマホではカード、タブレット以上では表 */}
            <ul className="sm:hidden mt-5 space-y-3">
              {amounts.map((a) => (
                <li key={a.grade} className={`c-${a.color} w-card overflow-hidden`}>
                  <p className="c-tag round font-black px-4 py-2.5 flex items-center gap-2">
                    <span aria-hidden="true">{a.icon}</span>
                    {a.grade}
                  </p>
                  <dl className="px-4 py-3 text-sm space-y-2">
                    <div>
                      <dt className="text-xs font-bold text-zinc-500">いちばん多い金額</dt>
                      <dd className="font-semibold">
                        {a.top}<span className="tabular-nums">（{a.pct.toFixed(1)}%）</span>
                      </dd>
                    </div>
                    {a.next !== "—" && (
                      <div><dt className="text-xs font-bold text-zinc-500">次に多い金額</dt><dd>{a.next}</dd></div>
                    )}
                  </dl>
                </li>
              ))}
            </ul>

            <div className="table-scroll mt-5 hidden sm:block">
              <table className="w-full text-sm border-collapse border border-zinc-200 min-w-[600px]">
                <thead>
                  <tr>
                    <th className="text-left p-3 border border-zinc-200 font-semibold w-[150px]">学年</th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">いちばん多い金額</th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">次に多い金額</th>
                  </tr>
                </thead>
                <tbody>
                  {amounts.map((a) => (
                    <tr key={a.grade}>
                      <th scope="row" className={`c-${a.color} text-left p-3 border border-zinc-200 align-top`}>
                        <span className="round c-tag inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[13px] font-bold whitespace-nowrap">
                          <span aria-hidden="true">{a.icon}</span>
                          {a.grade}
                        </span>
                      </th>
                      <td className="p-3 border border-zinc-200 align-top font-semibold">
                        {a.top}<span className="tabular-nums">（{a.pct.toFixed(1)}%）</span>
                      </td>
                      <td className="p-3 border border-zinc-200 align-top">{a.next}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              {SOURCE}（図表9「お年玉の総額」）。小学1・2年生は「〇円くらい」、3〜6年生と中高生は「〇〜〇円未満」と、学年によって答えのはばがちがいます。中高生の「次に多い金額」は、元の資料の図から正確に読み取れないため、のせていません。
            </p>

            <h3 className={h3}>お年玉をくれるのは、おじいちゃん・おばあちゃんがいちばん多い</h3>
            <Figure title="お年玉を「祖父母」からもらった子の割合" note={`${SOURCE}（図表8「お年玉をもらった相手」複数回答）。小学生は「くれた人」の答え、中高生は「もらった人」別の金額欄に記入があった人を数えています。`}>
              <BarList items={grandparents} color="var(--accent)" max={100} />
            </Figure>
            <p>
              どの学年でも、8〜9割の子が祖父母からもらっていました。帰省できない年は、電話やビデオ通話でお礼を伝えると喜ばれます。
            </p>
          </section>

          {/* ===== 使い道 ===== */}
          <section>
            <h2 className={h2}>もらったお年玉、子どもたちはどうしている？</h2>
            <p>
              小学生では「銀行や郵便局などに貯める」がいちばん多く、中学生・高校生になると「おこづかいとして管理し、足りない分にあてる」がいちばんになります。学年が上がるほど「家の人に渡す」はへっていきます。
            </p>

            <div className="grid gap-4 sm:grid-cols-2 mt-5">
              {usage.map((u) => (
                <figure key={u.grade} className="w-card p-5">
                  <figcaption className="round font-black text-[15px] mb-4" style={{ color: "var(--text-on)" }}>
                    {u.grade}
                  </figcaption>
                  <BarList items={u.items} color="var(--green)" max={70} />
                </figure>
              ))}
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              {SOURCE}（図表11「お年玉の取扱い」複数回答）。小学1・2年生にはこの質問をしていません。「自分で持っている」は小学生だけの選択肢です。中高生は「特別なものを購入したり、特別な支払いにあてる」「おこづかいとして自分で管理し、不足する部分にあてる」という選択肢です。
            </p>

            <h3 className={h3}>「家の人が管理していてよくわからない」子も多い</h3>
            <p>
              「自分の貯金（銀行や郵便局）がありますか？」という質問には、「あるようだが、家の人が管理しているのでよくわからない」と答えた子が、どの学年でも2割台〜3割台いました。親が預かるときは、<strong>どこに、いくらあるか</strong>を子どもにも見せてあげると安心です。
            </p>
            <Figure title="自分の貯金がある？（学年別）" note={`${SOURCE}（図表12「自分の貯蓄の有無」）。「わからない・無回答」は、元の資料の「わからない」と「無回答」を足した数字です。`}>
              <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs mb-4" aria-label="凡例">
                {savingKeys.map((k) => (
                  <li key={k.key} className="flex items-center gap-1.5">
                    <span className="inline-block w-3 h-3 rounded-sm" style={{ background: k.color }} aria-hidden="true" />
                    {k.label}
                  </li>
                ))}
              </ul>
              <ul className="space-y-3">
                {saving.map((s) => (
                  <li key={s.grade}>
                    <p className="text-[13px] mb-1">{s.grade}</p>
                    <div className="flex h-5 rounded-full overflow-hidden" style={{ gap: 2 }} role="img" aria-label={`${s.grade}：ある${s.yes}%、家の人が管理${s.family}%、ない${s.no}%、わからない・無回答${s.unknown.toFixed(1)}%`}>
                      {savingKeys.map((k) => (
                        <div key={k.key} style={{ width: `${s[k.key]}%`, background: k.color }} title={`${k.label}：${s[k.key].toFixed(1)}%`} />
                      ))}
                    </div>
                    <p className="text-xs mt-1 tabular-nums text-zinc-600">
                      ある {s.yes.toFixed(1)}%・家の人が管理 {s.family.toFixed(1)}%・ない {s.no.toFixed(1)}%
                    </p>
                  </li>
                ))}
              </ul>
            </Figure>
          </section>

          {/* ===== 貯める習慣 ===== */}
          <section>
            <h2 className={h2}>決まった金額を貯めている子は、お金の使い方も計画的</h2>
            <p>
              同じ調査では、中学生のうち「毎週・毎月など決まった時期に、同じ金額を貯めている」子は、おこづかいの使い方の<strong>計画を立てている割合が52.3%</strong>と、全体（33.5%）より高くなっていました。調査は「どちらが原因か」までは調べていませんが、お年玉を「貯める分」に分けるのは、計画的にお金を使う練習のきっかけになりそうです。
            </p>
            <Figure title="「おこづかいの使い方について、計画を立てている」中学生の割合" note={`${SOURCE}（図表16「貯蓄する方法とお金に関する行動」中学生）`}>
              <BarList items={planning} color="var(--blue)" max={100} />
            </Figure>
          </section>

          {/* ===== 管理の目安 ===== */}
          <section>
            <h2 className={h2}>学年別 お年玉の管理のしかたの目安</h2>
            <p>
              調査では、「自分で持っている」と答えた小学生は、3・4年生の31.7%から5・6年生の43.1%にふえていました。いきなり全部をまかせるのではなく、少しずつ自分で管理するはばを広げていくのがおすすめです。
            </p>
            <div className="w-card p-5 md:p-6 mt-5" role="group" aria-label="学年別の管理のしかたの目安">
              <ol className="space-y-3">
                {steps.map((s, i) => (
                  <li key={s.age}>
                    <div className={`c-${s.color} c-bg rounded-2xl p-4`}>
                      <p className="round font-black c-tx flex flex-wrap items-center gap-2">
                        <span aria-hidden="true">{s.icon}</span>
                        {s.age}
                        <span className="c-tag text-xs px-2.5 py-0.5 rounded-full">{s.who}</span>
                      </p>
                      <p className="text-sm mt-1.5">{s.how}</p>
                    </div>
                    {i < steps.length - 1 && (
                      <div className="flex justify-center pt-3" aria-hidden="true">
                        <svg className="w-5 h-5" style={{ color: "var(--text-dim)" }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 5v14M6 13l6 6 6-6" />
                        </svg>
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              学年の分け方と管理のしかたは編集部による目安です。子どもの性格や家庭の考え方に合わせて調整してください。
            </p>
          </section>

          {/* ===== チェックリスト ===== */}
          <section>
            <h2 className={h2}>お年玉をもらったら やることチェックリスト</h2>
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
            <h2 className={h2}>お正月までの準備スケジュール</h2>
            <p>年末に少しだけ準備しておくと、お正月があわただしくなりません。</p>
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
                  Q. 小さいうちは、全部親が預かってもいい？
                  <span className="c-red c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                </summary>
                <p className="text-sm mt-3">
                  未就学児や小学校の低学年なら、親が預かる家庭も多いでしょう。そのときは「〇〇ちゃんのお金として、ここに貯めているよ」と、通帳や記録を見せて伝えるのがおすすめです。調査でも、家の人が管理していて自分の貯金があるか「よくわからない」と答えた子が2割台〜3割台いました。
                </p>
              </details>

              <details className="w-card p-4 group">
                <summary className="font-bold text-zinc-800 cursor-pointer list-none flex justify-between gap-3">
                  Q. 「使う分」と「貯める分」は、どのくらいの割合がいい？
                  <span className="c-red c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                </summary>
                <p className="text-sm mt-3">
                  決まった正解はありません。子どもが「今ほしいもの」と「先に買いたいもの」を親子で話し合って決めるのが一番です。迷ったら、まずは半分ずつなど分かりやすい割合から始めて、翌年に見直してもよいでしょう。
                </p>
              </details>

              <details className="w-card p-4 group">
                <summary className="font-bold text-zinc-800 cursor-pointer list-none flex justify-between gap-3">
                  Q. まわりの子より金額が少ない・多いのが気になる
                  <span className="c-red c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                </summary>
                <p className="text-sm mt-3">
                  この記事の金額は、あくまで全国の答えの中でいちばん多かった「はば」です。親せきの人数や地域、家庭の考え方でお年玉の金額は大きく変わります。金額よりも、もらったことへの感謝と、大切に使う気持ちを伝えることを大事にしましょう。
                </p>
              </details>
            </div>
          </section>

          {/* ===== まとめ ===== */}
          <section>
            <h2 className={h2}>まとめ</h2>
            <p>
              お年玉は、子どもにとって1年でいちばん大きなお金を手にする機会です。小さいうちは親が預かり、学年に合わせて「使う」「貯める」を自分で決める練習をしていくと、お金と上手につきあう力が少しずつ育ちます。年末のうちに家族でルールを話し合って、気持ちよく新しい年を迎えましょう。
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
              調査は2015年12月〜2016年3月に行われたものです。金額は今とちがうことがあるので、目安として参考にしてください。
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
