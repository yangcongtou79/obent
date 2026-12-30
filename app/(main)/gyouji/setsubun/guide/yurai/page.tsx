import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { getArticle } from "@/content/articles";

const article = getArticle("yurai")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  openGraph: {
    title: `${article.title} | ${site.name}`,
    description: article.description,
    url: `${site.url}/gyouji/setsubun/guide/yurai/`,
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

const SOURCE_NAOJ =
  "出典：国立天文台 暦計算室「暦象年表（太陽の黄経と二十四節気・雑節）」。時刻は日本時間。2028年からあとは計算による予測で、正式な日付は前の年の2月に国立天文台が発表します。";
const SOURCE_NDL = "出典：国立国会図書館「本の万華鏡 第21回 大豆」第1章 節分と豆まき。";
const SOURCE_SURVEY =
  "出典：いこーよファミリーラボ「発表！節分・豆まきランキング2026」（子育て世帯へのアンケート）。記事にのっている上位4つの答え。";

// 立春の瞬間（国立天文台）。hours は「2月4日の午前0時」を0としたときの時間
const years = [
  { y: 2021, day: 2, week: "火", risshun: "2月3日 23時59分", hours: -1 / 60 },
  { y: 2022, day: 3, week: "木", risshun: "2月4日 5時51分", hours: 5.85 },
  { y: 2023, day: 3, week: "金", risshun: "2月4日 11時43分", hours: 11.72 },
  { y: 2024, day: 3, week: "土", risshun: "2月4日 17時27分", hours: 17.45 },
  { y: 2025, day: 2, week: "日", risshun: "2月3日 23時10分", hours: -0.83 },
  { y: 2026, day: 3, week: "火", risshun: "2月4日 5時02分", hours: 5.03 },
  { y: 2027, day: 3, week: "水", risshun: "2月4日 10時46分", hours: 10.77 },
  { y: 2028, day: 3, week: "木", risshun: "2月4日 16時31分", hours: 16.52 },
  { y: 2029, day: 2, week: "金", risshun: "2月3日 22時21分", hours: -1.65 },
  { y: 2030, day: 3, week: "日", risshun: "2月4日 4時08分", hours: 4.13 },
  { y: 2031, day: 3, week: "月", risshun: "2月4日 9時58分", hours: 9.97 },
  { y: 2032, day: 3, week: "火", risshun: "2月4日 15時49分", hours: 15.82 },
  { y: 2033, day: 2, week: "水", risshun: "2月3日 21時42分", hours: -2.3 },
];
const tableYears = years.filter((r) => r.y >= 2026 && r.y <= 2033);

// 2027年の季節の始まりと、その前日（国立天文台 令和9年暦要項）
const seasons = [
  { name: "春", start: "立春 2月4日", eve: "2月3日", icon: "🌸", color: "red", now: true },
  { name: "夏", start: "立夏 5月6日", eve: "5月5日", icon: "🌿", color: "green", now: false },
  { name: "秋", start: "立秋 8月8日", eve: "8月7日", icon: "🍁", color: "yellow", now: false },
  { name: "冬", start: "立冬 11月8日", eve: "11月7日", icon: "⛄", color: "blue", now: false },
];

// 年齢別の答え方（編集部）
const answers = [
  {
    head: "2〜3歳", icon: "🧸", color: "yellow",
    cells: ["「わるいもの、バイバイする日だよ」", "ひとことで十分。「鬼は外」のまねっこを楽しむ"],
  },
  {
    head: "4〜5歳", icon: "🖍️", color: "red",
    cells: ["「あしたから春。かぜやけがの鬼に、出ていってねって言う日だよ」", "「追い出したい鬼」を聞いてみる。ねぼう鬼、いやいや鬼など"],
  },
  {
    head: "小学1〜3年生", icon: "🎒", color: "green",
    cells: ["「季節を分けると書いて節分。冬と春の分かれ目なんだよ」", "漢字の意味から話す。カレンダーで立春をさがす"],
  },
  {
    head: "小学4〜6年生", icon: "🔭", color: "blue",
    cells: ["「1年は、ぴったり365日じゃないんだ。だから2月2日の年もあるよ」", "下の早見表で、次に2月2日になる年を当てるクイズに"],
  },
];

// 子どもの「なんで？」
const whys = [
  { head: "鬼って、だれ？", icon: "👹", color: "red", cells: ["「病気や、いやなことを、鬼の形にしたものだよ」", "もとになった宮中の行事では、病気をはやらせる「目に見えない鬼」を追いはらっていました"] },
  { head: "なんで豆なの？", icon: "🫘", color: "yellow", cells: ["「豆には、わるいものをやっつける力があると思われていたんだよ」", "「魔滅（まめ）」の語呂合わせなど、いろいろな言い伝えがあります。昔は米や麦、炭をまいたことも"] },
  { head: "なんで炒ってあるの？", icon: "🔥", color: "purple", cells: ["「まいたあとに、芽が出てこないようにだって」", "芽が出ると縁起が悪いから、拾って食べるから、などと言われます"] },
  { head: "なんで年の数だけ食べるの？", icon: "🔢", color: "green", cells: ["「1年、元気でいられますようにってお願いするんだよ」", "昔は立春に1つ年をとると考えたため、「年の数より1つ多く」という習わしもあります"] },
  { head: "葉っぱと魚の頭は何？", icon: "🐟", color: "blue", cells: ["「鬼が家に入ってこないようにする、おまもりだよ」", "ひいらぎの枝に焼いたいわしの頭をさしたもの。門や軒下に立てる魔よけです"] },
];

const history = [
  { when: "706年", what: "宮中で「追儺（ついな）」", note: "大晦日の夜に、病気をはやらせる鬼を追いはらう行事。中国から伝わったもので、節分とは別の行事でした" },
  { when: "平安時代", what: "節分は、お経を読む日", note: "災いをよけて長生きを願う日で、鬼を追いはらう日ではなかったようです" },
  { when: "1447年", what: "日記に「鬼は外、福は内」", note: "お坊さんの日記に、立春の前の日、部屋ごとに豆をまいて唱えたことが書かれています" },
  { when: "江戸時代", what: "2つの行事が1つに", note: "追儺と節分が完全に結びつき、今の豆まきにつながりました" },
];

const throwItems = [
  { label: "豆まき用の豆", value: 35.03 },
  { label: "小袋に小分けになった豆", value: 32.41 },
  { label: "ピーナッツ", value: 3.72 },
  { label: "新聞紙を丸めたもの", value: 3.03 },
];

const checklist = [
  { t: "カレンダーの2月3日（水）にしるしをつけた", d: "となりの4日には「立春」。「この線から春だよ」と、見せながら話せます。" },
  { t: "「追い出したい鬼」を家族で1つずつ決めた", d: "ねぼう鬼、わすれもの鬼など。紙にかいて壁に貼れば、そのまま豆まきの的になります。" },
  { t: "園や学校の豆まきの日を確かめた", d: "3日とは別の日に行うこともあります。おたよりを見ておくと安心です。" },
  { t: "5歳以下の子の手が届くところに、豆を置かない", d: "消費者庁は、かたい豆やナッツ類を5歳以下の子に食べさせないよう呼びかけています。「年の数」は、別のおやつで数えましょう。" },
  { t: "まく物と、片づけ方を決めた", d: "小袋のまままくと、拾うのも数えるのも楽です。落ちた豆は、その日のうちに片づけて。" },
];

const schedule = [
  { when: "1月中旬", what: "「節分ってなに？」を話してみる", note: "絵本や園の歌をきっかけに。答えはひとことで大丈夫" },
  { when: "1月30日（土）・31日（日）", what: "豆とお面を用意する", note: "平日の節分なので、買い物と工作は前の週末にすませると楽です" },
  { when: "2月3日（水）節分", what: "夕ごはんの前後に、短く豆まき", note: "まく前に「今日で冬はおしまい」とひとこと。それだけで由来が伝わります" },
  { when: "2月4日（木）立春", what: "「今日から春だね」と声をかける", note: "登園・登校の道で、梅のつぼみなど春のしるしをさがしてみて" },
];

const faqs = [
  { q: "2027年の節分は何曜日？", a: "2月3日の水曜日です。立春は翌日の2月4日、10時46分にむかえます（国立天文台）。" },
  { q: "次に節分が2月2日になるのは、いつ？", a: "国立天文台の計算では2029年で、金曜日です。その次は2033年。2021年から2033年の間では、うるう年の次の年が2月2日になっています。" },
  { q: "節分が2月4日になることはある？", a: "昔はありました。1984年の節分は2月4日です。その後は2月3日が続き、2021年に、1897年以来124年ぶりの2月2日になりました。" },
  { q: "立春をすぎても寒いのに、どうして春なの？", a: "立春は気温ではなく、太陽の位置で決まる日だからです。「春がはじまる合図の日。あたたかくなるのは、これからだよ」と話すと伝わりやすいです。" },
  { q: "2月3日に豆まきができないときは？", a: "家庭の行事なので、前の週末など、家族がそろう日に楽しんで大丈夫です。3日は「今日が節分だよ」と話すだけでも、季節の節目を感じられます。" },
];

const sources = [
  { name: "国立天文台 暦計算室「令和9年（2027）暦要項 二十四節気および雑節」", url: "https://eco.mtk.nao.ac.jp/koyomi/yoko/2027/rekiyou272.html" },
  { name: "国立天文台 暦計算室「節分の日が動き出す」", url: "https://eco.mtk.nao.ac.jp/koyomi/topics/html/topics2021_2.html" },
  { name: "国立天文台 暦計算室「暦象年表 太陽の黄経・二十四節気・雑節（2027年）」", url: "https://eco.mtk.nao.ac.jp/cgi-bin/koyomi/cande/phenomena_sy.cgi?lst=9&year=2027" },
  { name: "国立国会図書館「本の万華鏡 第21回 大豆」第1章 節分と豆まき", url: "https://ndl.go.jp/kaleido/entry/21/1.html" },
  { name: "国立国会図書館「日本の暦」二十四節気・雑節", url: "https://www.ndl.go.jp/koyomi/chapter3/s7.html" },
  { name: "ウェザーニュース「節分で食べる豆の数は？ どうして豆をまくの？」（2025年2月2日）", url: "https://weathernews.jp/news/202501/300095/" },
  { name: "いこーよファミリーラボ「発表！節分・豆まきランキング2026」", url: "https://iko-yo.net/articles/21656" },
  { name: "消費者庁「Vol.678 節分を安全に過ごしましょう」（2026年1月30日）", url: "https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20260130" },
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

/** 立春の時刻の動き（点が「0時の線」より下なら、節分は2月2日） */
function RisshunChart() {
  const W = 360;
  const H = 250;
  const left = 46;
  const right = 12;
  const top = 14;
  const bottom = 28;
  const minH = -6;
  const maxH = 24;
  const x = (i: number) => left + 12 + (i * (W - left - right - 24)) / (years.length - 1);
  const y = (h: number) => top + ((maxH - h) / (maxH - minH)) * (H - top - bottom);
  return (
    <div>
      <ul className="flex flex-wrap gap-x-5 gap-y-1 text-xs mb-3">
        <li className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "var(--blue)" }} aria-hidden="true" />
          節分が2月3日の年
        </li>
        <li className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rotate-45" style={{ background: "var(--accent)" }} aria-hidden="true" />
          節分が2月2日の年
        </li>
      </ul>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-w-[560px] mx-auto block" role="img" aria-label="2021年から2033年までの立春の時刻。2021年、2025年、2029年、2033年は2月3日のうちに立春をむかえるため、節分が2月2日になる。ほかの年は立春が2月4日で、節分は2月3日。">
        <rect x={left} y={y(0)} width={W - left - right} height={y(minH) - y(0)} fill="var(--accent-soft)" />
        {[6, 12, 18, 24].map((h) => (
          <line key={h} x1={left} x2={W - right} y1={y(h)} y2={y(h)} stroke="var(--border)" strokeWidth="1" />
        ))}
        {[0, 6, 12, 18].map((h) => (
          <text key={h} x={left - 6} y={y(h) + 3.5} textAnchor="end" fontSize="10" fill="var(--text-dim)">
            {h}時
          </text>
        ))}
        <line x1={left} x2={W - right} y1={y(0)} y2={y(0)} stroke="var(--text-dim)" strokeWidth="1.5" />
        <text x={left + 4} y={y(24) + 13} fontSize="10" fontWeight="700" fill="var(--text-on)">立春が2月4日</text>
        <text x={left + 4} y={y(minH) - 5} fontSize="10" fontWeight="700" fill="var(--text-on)">立春が2月3日</text>
        <polyline
          points={years.map((r, i) => `${x(i)},${y(r.hours)}`).join(" ")}
          fill="none"
          stroke="var(--text-dim)"
          strokeWidth="1"
          strokeDasharray="3 3"
          opacity="0.6"
        />
        {years.map((r, i) => (
          <g key={r.y}>
            <title>{`${r.y}年：立春 ${r.risshun}／節分 2月${r.day}日（${r.week}）`}</title>
            <circle cx={x(i)} cy={y(r.hours)} r="12" fill="transparent" />
            {r.day === 2 ? (
              <rect x={x(i) - 5} y={y(r.hours) - 5} width="10" height="10" transform={`rotate(45 ${x(i)} ${y(r.hours)})`} fill="var(--accent)" stroke="var(--bg-surface)" strokeWidth="2" />
            ) : (
              <circle cx={x(i)} cy={y(r.hours)} r="5.5" fill="var(--blue)" stroke="var(--bg-surface)" strokeWidth="2" />
            )}
            {i % 2 === 0 && (
              <text x={x(i)} y={H - 10} textAnchor="middle" fontSize="10" fontWeight={r.y === 2027 ? 700 : 400} fill="var(--text-on)">
                {r.y}
              </text>
            )}
          </g>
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

export default function YuraiPage() {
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
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span><strong>2027年の節分は、2月3日（水）</strong>。翌日の4日が立春です</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>節分は「立春の前の日」。<strong>次に2月2日になるのは2029年</strong>の見込みです</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>豆まきは、<strong>病気や災いを「鬼」に見立てて追いはらう行事</strong></span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>子どもには「わるいもの、バイバイする日だよ」の<strong>ひとことからでOK</strong></span></li>
          </ul>
        </div>

        <div className="prose-content space-y-10 text-zinc-700 leading-relaxed">
          <section>
            <h2 className={`${h2} mt-2`}>節分はいつ？ 2033年までの早見表</h2>
            <p>
              「節分って3日だよね？ あれ、2日の年もあった？」。そのとおりで、<strong>節分の日にちは年によって変わります</strong>。2027年は2月3日の水曜日です。
            </p>
            <div className="table-scroll mt-5">
              <table className="w-full text-[13px] sm:text-sm border-collapse border border-zinc-200" style={{ minWidth: 0 }}>
                <thead>
                  <tr>
                    <th scope="col" className={th}>年</th>
                    <th scope="col" className={th}>節分</th>
                    <th scope="col" className={th}>立春の時刻</th>
                  </tr>
                </thead>
                <tbody>
                  {tableYears.map((r) => (
                    <tr key={r.y} style={r.y === 2027 ? { background: "var(--yellow-soft)" } : undefined}>
                      <th scope="row" className="text-left p-3 border border-zinc-200 font-bold whitespace-nowrap">{r.y}年</th>
                      <td className={`${td} whitespace-nowrap ${r.day === 2 || r.y === 2027 ? "font-bold" : ""}`}>
                        2月{r.day}日（{r.week}）
                      </td>
                      <td className={`${td} tabular-nums`}>{r.risshun}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 text-zinc-500">{SOURCE_NAOJ}</p>
          </section>

          <section>
            <h2 className={h2}>なぜ2月2日の年があるの？</h2>
            <p>
              ひみつは、<strong>1年が「ぴったり365日」ではない</strong>こと。地球が太陽のまわりを1周するには、約365.24日かかります。そのため立春の時刻は毎年約6時間ずつおそくなり、うるう年でぐっと引きもどされます。
            </p>
            <Figure title="立春の時刻は、のこぎりの刃のように動く（2021〜2033年）" note={SOURCE_NAOJ}>
              <RisshunChart />
            </Figure>
            <p>
              引きもどされたときに、立春が2月4日の0時より前、つまり<strong>2月3日のうちに入ると、その前の日の節分は2月2日</strong>になります。2021年の立春は2月3日の23時59分。あと1分ちがえば、節分は2月3日のままでした。
            </p>
          </section>

          <section>
            <h2 className={h2}>節分は「季節を分ける日」 もとは年に4回</h2>
            <p>
              節分とは、もともと立春・立夏・立秋・立冬の前の日のこと。<strong>季節の分かれ目が、年に4回</strong>ありました。
            </p>
            <Figure title="2027年の「季節の分かれ目」" note="季節の始まりの日は、国立天文台「令和9年（2027）暦要項」より。その前の日を、もとの意味での節分としてのせています。">
              <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {seasons.map((s) => (
                  <li key={s.name} className={`c-${s.color} c-bg rounded-2xl p-3 text-center`} style={s.now ? { outline: "2px solid var(--accent)" } : undefined}>
                    <span className="text-2xl" aria-hidden="true">{s.icon}</span>
                    <p className="text-xs mt-1">{s.start}</p>
                    <p className="round font-black text-zinc-800 mt-1">前の日 {s.eve}</p>
                    <p className="text-xs mt-1 font-bold">{s.now ? "今も残る節分" : `${s.name}の前の節分`}</p>
                  </li>
                ))}
              </ul>
            </Figure>
            <p>
              そのうち春の節分だけが残ったのは、<strong>昔のこよみでは立春が1年の始まりとして大切にされていた</strong>から。節分は、大晦日のような「年のかわり目」の日でもあったのです。
            </p>
          </section>

          <section>
            <h2 className={h2}>年齢別 「節分ってなに？」の答え方早見表</h2>
            <p>
              くわしく話そうとしなくて大丈夫。<strong>その年齢でわかる、ひとこと</strong>から始めてみてください。
            </p>
            <CardTable cols={["年齢", "答え方の例", "話のひろげ方"]} rows={answers} />
            <p className="text-xs mt-3 text-zinc-500">答え方の例は、編集部がまとめた目安です。</p>
            <p className="mt-3">
              鬼の話を怖がる子には、無理に話さなくてもかまいません。年齢に合わせた鬼の出し方は、<Link href="/gyouji/setsubun/guide/oni/" className="underline underline-offset-2">節分の鬼を怖がる子の「鬼の出し方」早見表</Link>で紹介しています。
            </p>
          </section>

          <section>
            <h2 className={h2}>子どもの「なんで？」に答える5つの早見表</h2>
            <p>
              豆まきの準備をしていると、次々に飛んでくる「なんで？」。そのまま使える答えと、大人向けの豆知識をならべました。
            </p>
            <CardTable cols={["なんで？", "子どもへの答え", "大人の豆知識"]} rows={whys} />
            <p className="text-xs mt-3 text-zinc-500">
              豆知識は、国立国会図書館とウェザーニュースの解説をもとにまとめました。由来には、いくつもの説があります。
            </p>
            <p className="mt-3">
              「年の数だけ食べる」のは、<strong>小さな子にはまねさせないで</strong>ください。消費者庁は、かたい豆やナッツ類を5歳以下の子に食べさせないよう呼びかけています。くわしくは<Link href="/gyouji/setsubun/guide/mamemaki/" className="underline underline-offset-2">節分の豆は何歳から？の早見表</Link>へ。
            </p>
          </section>

          <section>
            <h2 className={h2}>「鬼は外」は、いつから？ 豆まきの歴史</h2>
            <p>
              鬼を追いはらう行事と節分は、もとは別々のものでした。<strong>500年以上前の日記に、もう「鬼は外、福は内」が出てきます</strong>。
            </p>
            <Steps items={history} />
            <p className="text-xs mt-4 text-zinc-500">{SOURCE_NDL}</p>
          </section>

          <section>
            <h2 className={h2}>今の豆まきは、何をまく？</h2>
            <p>
              子育て世帯への調査では、家庭で豆をまく予定の人は58.07%。まく物は、<strong>昔ながらの豆と「小袋のままの豆」が、ほぼならんでいます</strong>。
            </p>
            <Figure title="節分にまくもの（子育て世帯）" note={SOURCE_SURVEY}>
              <BarList items={throwItems} max={50} color="var(--green)" unit="%" />
            </Figure>
            <p>
              地域でもちがいます。ウェザーニュースが7,280人に聞いた結果では、<strong>北海道・東北・信越・鹿児島・宮崎は落花生</strong>、そのほかの地域は大豆が主流でした。「おじいちゃんの家では何をまく？」と電話で聞いてみるのも楽しいですよ。
            </p>
          </section>

          <section>
            <h2 className={h2}>節分までの準備スケジュール</h2>
            <Steps items={schedule} />
          </section>

          <section>
            <h2 className={h2}>節分の前の チェックリスト</h2>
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
              2027年の節分は、2月3日の水曜日。「今日で冬はおしまい。わるいものにバイバイして、春をむかえようね」と話してから豆をまくと、いつもの「鬼は外」が少し特別に聞こえてきます。恵方巻きも用意するなら、<Link href="/gyouji/setsubun/guide/ehomaki/" className="underline underline-offset-2">子どもの恵方巻き 年齢別の切り方早見表</Link>もどうぞ。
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
          <Link href="/gyouji/setsubun/" className="text-sm hover:underline" style={{ color: "var(--text-dim)" }}>
            ← 節分トップへ戻る
          </Link>
        </div>
      </article>
    </div>
  );
}
