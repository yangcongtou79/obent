import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { getArticle } from "@/content/articles";

const article = getArticle("soba")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  openGraph: {
    title: `${article.title} | ${site.name}`,
    description: article.description,
    url: `${site.url}/gyouji/omisoka/guide/soba/`,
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

// 消費者庁「アレルギー表示とは」（令和8年4月時点）：表示が義務の「特定原材料」
const required = ["えび", "カシューナッツ", "かに", "くるみ", "小麦", "そば", "卵", "乳", "落花生（ピーナッツ）"];

// 比べる：はじめての日
const compare = [
  {
    label: "大晦日の夜",
    color: "red",
    icon: "🌙",
    rows: [
      { k: "病院", v: "年末年始はお休みのところが多い" },
      { k: "時間", v: "夜は様子が見えにくく、すぐ寝てしまうことも" },
      { k: "まわり", v: "大掃除や帰省で、大人もばたばたしがち" },
    ],
    verdict: "はじめての食材は、さけたほうが安心",
  },
  {
    label: "12月の平日の午前中",
    color: "green",
    icon: "☀️",
    rows: [
      { k: "病院", v: "かかりつけの病院が開いている" },
      { k: "時間", v: "食べたあと、昼から夕方まで様子を見られる" },
      { k: "まわり", v: "いつもの生活のリズムで落ち着いて見守れる" },
    ],
    verdict: "はじめての食材は、こちらがおすすめ",
  },
];

// 目黒区「離乳食の進め方の目安」（こども家庭庁「授乳・離乳の支援ガイド」をもとにした表）のかたさ＋大晦日のアイデア
const stages = [
  {
    age: "5〜6か月ごろ",
    name: "離乳食の初期",
    icon: "🥄",
    color: "yellow",
    texture: "なめらかにすりつぶした状態（ポタージュくらい）",
    idea: "家族がそばを食べる時間に、いつもの離乳食を同じテーブルで。新しい食材は増やさない",
  },
  {
    age: "7〜8か月ごろ",
    name: "離乳食の中期",
    icon: "🥕",
    color: "green",
    texture: "舌でつぶせるかたさ（豆腐くらい）",
    idea: "食べ慣れた野菜をやわらかく煮て、ちょっと特別な器に盛って「年越しごはん」に",
  },
  {
    age: "9〜11か月ごろ",
    name: "離乳食の後期",
    icon: "🍲",
    color: "blue",
    texture: "歯ぐきでつぶせるかたさ（バナナくらい）",
    idea: "もう食べたことのあるめんを、やわらかく煮て短く切り、家族とおそろいの「年越しめん」に",
  },
  {
    age: "1歳〜1歳半ごろ",
    name: "離乳食の完了期",
    icon: "🍜",
    color: "purple",
    texture: "歯ぐきでかめるかたさ（肉だんごくらい）",
    idea: "そばを平日に食べて大丈夫だった子は、短く切って家族と同じ年越しそばを。まだなら食べ慣れためんで",
  },
  {
    age: "2歳〜",
    name: "幼児",
    icon: "🎆",
    color: "red",
    texture: "大人に近い食事。長いめんは食べやすい長さに切る",
    idea: "そばを食べたことがある子は、夕ごはんにみんなで年越しそば。夜ふかしは無理せず、眠くなったら寝てOK",
  },
];

const checklist = [
  { t: "平日の午前中にする", d: "病院が開いている時間に食べさせると、もし様子がおかしくなってもすぐに受診できます。" },
  { t: "1種類を、1さじから", d: "はじめての食材は1日に1種類だけ。ほんの少しから始めて、様子を見ながら量を増やします。" },
  { t: "しっかり加熱する", d: "新鮮な食材を、十分に火を通してから食べさせましょう。" },
  { t: "食べたあとの様子を見る", d: "皮ふ・せき・顔色・きげんなど、いつもとちがうところがないか、しばらく見守ります。" },
  { t: "心配なときは先に相談", d: "家族に食物アレルギーがある、湿しんが続いているなど気になることがあれば、はじめる前にかかりつけの小児科に相談を。" },
];

const timeline = [
  { when: "12月中旬", what: "かかりつけ病院の年末年始の休みを確認", note: "あわせて、住んでいる地域の「#8000」の受付時間もメモしておく" },
  { when: "12月の平日", what: "食べさせたい新しい食材は、平日の午前中に試しておく", note: "そばもこの時期に。年末ぎりぎりではなく、余裕のある日を選ぶ" },
  { when: "12月29日ごろ", what: "子どもの分の食材を用意する", note: "大晦日は「もう食べたことのあるもの」でメニューを組む" },
  { when: "12月31日 夕方", what: "子どもの分を先に作る・取り分ける", note: "そばを食べたことがない子の分は、そばをゆでた鍋やお湯とは分けて作ると安心" },
  { when: "12月31日 夜", what: "家族でいっしょに年越し", note: "眠くなったら無理せず寝かせて。年越しそばは夕ごはんで食べても十分" },
];

// 厚生労働省「子ども医療電話相談事業（#8000）について」の都道府県別の受付時間（令和8年5月22日現在）から一部
const tel8000 = [
  { pref: "東京都・神奈川県", weekday: "18:00〜翌朝8:00", holiday: "8:00〜翌朝8:00" },
  { pref: "埼玉県・茨城県・静岡県・香川県・鳥取県", weekday: "24時間", holiday: "24時間" },
];

const sources = [
  { name: "消費者庁「アレルギー表示とは」（令和8年4月時点）", url: "https://www.caa.go.jp/policies/policy/food_labeling/food_sanitation/allergy/assets/food_labeling_cms204_260401_01.pdf" },
  { name: "消費者庁「食物アレルギー表示に関する情報」", url: "https://www.caa.go.jp/policies/policy/food_labeling/food_sanitation/allergy/" },
  { name: "政府広報オンライン「食物アレルギー ある人もない人も知っておきたい基礎知識」", url: "https://www.gov-online.go.jp/tokusyu/allergy/" },
  { name: "目黒区「離乳食の進め方の目安」", url: "https://www.city.meguro.tokyo.jp/chiikihoken/kosodatekyouiku/ninshin/rinyuunosusumekatanomeyasu.html" },
  { name: "奈良市「赤ちゃんの食事」", url: "https://www.city.nara.lg.jp/site/kosodate/10440.html" },
  { name: "安中市「離乳食のすすめ方」", url: "https://www.city.annaka.lg.jp/page/1900.html" },
  { name: "厚生労働省「子ども医療電話相談事業（#8000）について」", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/newpage_55223.html" },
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

function Arrow() {
  return (
    <div className="flex justify-center py-1.5" aria-hidden="true">
      <svg className="w-5 h-5" style={{ color: "var(--text-dim)" }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 5v14M6 13l6 6 6-6" />
      </svg>
    </div>
  );
}

const h2 = "text-xl font-bold text-zinc-800 mb-4";
const h3 = "text-base font-semibold text-zinc-800 mt-6 mb-3";

export default function SobaPage() {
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
          height={893}
          priority
          sizes="(min-width: 768px) 736px, 100vw"
          className="w-full h-auto rounded-[22px] mb-8"
          style={{ boxShadow: "var(--shadow)" }}
        />

        <div className="summary-box">
          <p className="text-sm font-semibold mb-3" style={{ color: "var(--text-on)" }}>この記事のポイント</p>
          <ul className="space-y-1.5 text-sm text-zinc-600">
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>そばは、食品の表示が国のルールで義務になっている「特定原材料」9品目のひとつ</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>はじめて食べさせるのは、大晦日の夜ではなく「病院が開いている平日の午前中」に</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>大晦日は「もう食べたことのある食材」で、家族といっしょに年越し気分を</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>年末年始は病院がお休みになりやすいので、「#8000」の受付時間を前もって確認</span></li>
          </ul>
        </div>

        <div className="prose-content space-y-10 text-zinc-700 leading-relaxed">
          {/* ===== 特定原材料 ===== */}
          <section>
            <h2 className={`${h2} mt-2`}>そばは「表示が義務」の食材のひとつ</h2>
            <p>
              お店で売られている加工食品には、アレルギーの原因になりやすい食材が入っているとき、パッケージに書くことが決められています。なかでも、アレルギーを起こす人の数や症状の重さから、表示が<strong>義務</strong>になっているのが「特定原材料」です。そばは、その9品目のひとつです。
            </p>

            <Figure title="表示が義務の「特定原材料」9品目" note="出典：消費者庁「アレルギー表示とは」（令和8年4月時点）。2026年4月1日からカシューナッツが加わりました。このほか、表示がすすめられている20品目もあります。">
              <ul className="flex flex-wrap gap-2" aria-label="特定原材料9品目">
                {required.map((r) => (
                  <li
                    key={r}
                    className={`round text-sm font-bold px-3.5 py-1.5 rounded-full ${r === "そば" ? "c-purple c-tag" : ""}`}
                    style={r === "そば" ? undefined : { background: "var(--bg-soft)" }}
                  >
                    {r === "そば" ? "🍜 そば" : r}
                  </li>
                ))}
              </ul>
            </Figure>

            <p>
              めんつゆやお菓子など、そばそのもの以外にそばが使われていることもあります。子どもにまだそばを食べさせていないときは、市販の食品を使う前に原材料の表示を見ておくと安心です。
            </p>
          </section>

          {/* ===== 比較 ===== */}
          <section>
            <h2 className={h2}>「はじめてのそば」は大晦日の夜をさけて</h2>
            <p>
              年越しそばを家族みんなで…と思うと、大晦日を「はじめての日」にしたくなります。でも、自治体の離乳食の案内では、はじめての食材は<strong>病院が開いている午前中に</strong>あげるようにすすめられています。大晦日の夜と、ふつうの平日の午前中をくらべてみましょう。
            </p>

            <div className="grid gap-4 sm:grid-cols-2 mt-5">
              {compare.map((c) => (
                <div key={c.label} className={`c-${c.color} w-card overflow-hidden`}>
                  <p className="c-tag round font-black px-4 py-2.5 flex items-center gap-2">
                    <span aria-hidden="true">{c.icon}</span>
                    {c.label}
                  </p>
                  <dl className="px-4 py-3 text-sm space-y-2">
                    {c.rows.map((r) => (
                      <div key={r.k}>
                        <dt className="text-xs font-bold text-zinc-500">{r.k}</dt>
                        <dd>{r.v}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="c-bg round font-black text-sm px-4 py-3 c-tx">→ {c.verdict}</p>
                </div>
              ))}
            </div>

            <h3 className={h3}>そばは何か月から？</h3>
            <p>
              そばをいつから食べさせるかは、子どもの食べる力や、家族のアレルギーの有無などでちがってきます。月齢の数字より大事なのは、<strong>「どの日に、どんなふうに」はじめるか</strong>です。家族に食物アレルギーがあるなど心配なときは、はじめる前にかかりつけの小児科に相談しましょう。
            </p>
            <p>
              なお、アレルギーがこわいからと食べはじめを遅らせても、アレルギーを防ぐ効果は科学的に確かめられていない、と案内している自治体もあります。自己判断で遠ざけすぎず、迷ったら相談するのがおすすめです。
            </p>
          </section>

          {/* ===== 月齢別の早見表 ===== */}
          <section>
            <h2 className={h2}>月齢・年齢別 大晦日の楽しみ方の早見表</h2>
            <p>
              大晦日の「年越しごはん」は、その子が<strong>もう食べたことのある食材</strong>で作るのが基本です。食べられるかたさの目安と、いっしょに年越し気分を楽しむアイデアをまとめました。成長には個人差があるので、月齢はあくまで目安にしてください。
            </p>

            {/* スマホではカード、タブレット以上では表 */}
            <ul className="sm:hidden mt-5 space-y-3">
              {stages.map((s) => (
                <li key={s.age} className={`c-${s.color} w-card overflow-hidden`}>
                  <p className="c-tag round font-black px-4 py-2.5 flex items-center gap-2">
                    <span aria-hidden="true">{s.icon}</span>
                    {s.age}
                    <span className="text-xs font-bold opacity-80">{s.name}</span>
                  </p>
                  <dl className="px-4 py-3 text-sm space-y-2">
                    <div><dt className="text-xs font-bold text-zinc-500">食べられるかたさの目安</dt><dd>{s.texture}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">大晦日のアイデア</dt><dd className="font-semibold">{s.idea}</dd></div>
                  </dl>
                </li>
              ))}
            </ul>

            <div className="table-scroll mt-5 hidden sm:block">
              <table className="w-full text-sm border-collapse border border-zinc-200 min-w-[600px]">
                <thead>
                  <tr>
                    <th className="text-left p-3 border border-zinc-200 font-semibold w-[150px]">月齢・年齢</th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">食べられるかたさの目安</th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">大晦日のアイデア</th>
                  </tr>
                </thead>
                <tbody>
                  {stages.map((s) => (
                    <tr key={s.age}>
                      <th scope="row" className={`c-${s.color} text-left p-3 border border-zinc-200 align-top`}>
                        <span className="round c-tag inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[13px] font-bold whitespace-nowrap">
                          <span aria-hidden="true">{s.icon}</span>
                          {s.age}
                        </span>
                        <span className="block text-xs mt-1.5 text-zinc-500 font-normal">{s.name}</span>
                      </th>
                      <td className="p-3 border border-zinc-200 align-top">{s.texture}</td>
                      <td className="p-3 border border-zinc-200 align-top">{s.idea}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              かたさの目安：目黒区「離乳食の進め方の目安」（こども家庭庁「授乳・離乳の支援ガイド」をもとにした表）より。2歳〜の行と、大晦日のアイデアは編集部によるものです。
            </p>
          </section>

          {/* ===== チェックリスト ===== */}
          <section>
            <h2 className={h2}>はじめての食材を食べさせる日のチェックリスト</h2>
            <p>そばにかぎらず、はじめての食材を試すときの基本です。</p>
            <ul className="space-y-3 mt-4">
              {checklist.map((c) => (
                <li key={c.t} className="w-card p-4 flex gap-3">
                  <span className="c-purple c-tag grid place-items-center w-6 h-6 rounded-full text-xs font-black shrink-0 mt-0.5" aria-hidden="true">✓</span>
                  <div>
                    <p className="font-bold text-zinc-800">{c.t}</p>
                    <p className="text-sm mt-1">{c.d}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="text-xs mt-3 text-zinc-500">参考：奈良市「赤ちゃんの食事」、政府広報オンライン「食物アレルギー ある人もない人も知っておきたい基礎知識」</p>
          </section>

          {/* ===== 困ったとき ===== */}
          <section>
            <h2 className={h2}>年末年始、様子がおかしいときは</h2>
            <p>
              食べたあとに気になる症状が出たときは、自分で判断せずに医療機関にかかることがすすめられています。年末年始は病院がお休みのことが多いので、どこに相談するかを先に決めておくと、いざというときにあわてません。
            </p>

            <div className="w-card p-5 md:p-6 mt-5" role="group" aria-label="様子がおかしいときの相談先の流れ">
              <div className="c-purple c-tag round rounded-2xl px-4 py-3 text-center font-black">食べたあと、いつもとちがう様子がある</div>
              <Arrow />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="c-red c-bg rounded-2xl p-4 text-sm">
                  <p className="round font-black c-tx">息が苦しそう・ぐったりしている</p>
                  <p className="mt-1.5">迷わず救急車（119）を。</p>
                </div>
                <div className="c-blue c-bg rounded-2xl p-4 text-sm">
                  <p className="round font-black c-tx">受診したほうがいいか迷う</p>
                  <p className="mt-1.5">子ども医療電話相談「#8000」に電話。受診したほうがいいかなどを、電話で相談できます。</p>
                </div>
              </div>
            </div>

            <h3 className={h3}>「#8000」の受付時間は地域でちがう</h3>
            <p>#8000は全国どこからでもかけられますが、受付時間は都道府県ごとにちがいます。たとえば、次のようになっています。</p>
            <ul className="sm:hidden mt-4 space-y-3">
              {tel8000.map((t) => (
                <li key={t.pref} className="c-blue w-card overflow-hidden">
                  <p className="c-tag round font-black px-4 py-2.5 text-sm">{t.pref}</p>
                  <dl className="px-4 py-3 text-sm grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5">
                    <dt className="text-xs font-bold text-zinc-500 pt-0.5">平日</dt>
                    <dd className="tabular-nums">{t.weekday}</dd>
                    <dt className="text-xs font-bold text-zinc-500 pt-0.5">土日・祝日・年末年始</dt>
                    <dd className="tabular-nums">{t.holiday}</dd>
                  </dl>
                </li>
              ))}
            </ul>
            <div className="table-scroll mt-4 hidden sm:block">
              <table className="w-full text-sm border-collapse border border-zinc-200 min-w-[420px]">
                <thead>
                  <tr>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">都道府県</th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">平日</th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">土日・祝日・年末年始</th>
                  </tr>
                </thead>
                <tbody>
                  {tel8000.map((t) => (
                    <tr key={t.pref}>
                      <th scope="row" className="text-left p-3 border border-zinc-200 font-semibold align-top">{t.pref}</th>
                      <td className="p-3 border border-zinc-200 align-top tabular-nums">{t.weekday}</td>
                      <td className="p-3 border border-zinc-200 align-top tabular-nums">{t.holiday}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              出典：厚生労働省「子ども医療電話相談事業（#8000）について」（令和8年5月22日現在）。時間は変わることがあるので、住んでいる都道府県の最新の情報を確認してください。
            </p>
          </section>

          {/* ===== スケジュール ===== */}
          <section>
            <h2 className={h2}>大晦日までの準備スケジュール</h2>
            <p>12月31日から逆算した、あわてないための目安です。</p>
            <ol className="relative mt-6 ml-3 pl-6 space-y-5" style={{ borderLeft: "3px solid var(--purple-soft)" }}>
              {timeline.map((t, i) => (
                <li key={t.when} className="relative">
                  <span
                    className="absolute -left-[35px] top-0.5 grid place-items-center w-5 h-5 rounded-full text-[10px] font-black text-white"
                    style={{ background: i === timeline.length - 1 ? "var(--accent)" : "var(--purple)" }}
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
                  Q. 大晦日に、はじめてのそばを「ほんの少しだけ」ならいい？
                  <span className="c-purple c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                </summary>
                <p className="text-sm mt-3">
                  少しの量でも、体に合わないことはあります。大晦日の夜は病院が開いていないことが多いので、はじめての一口は年明けの平日の午前中など、すぐに受診できる日にしましょう。大晦日は、もう食べたことのあるめんで家族とおそろいにすれば、年越し気分は十分楽しめます。
                </p>
              </details>

              <details className="w-card p-4 group">
                <summary className="font-bold text-zinc-800 cursor-pointer list-none flex justify-between gap-3">
                  Q. アレルギーが心配なので、そばはずっと遅らせたほうがいい？
                  <span className="c-purple c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                </summary>
                <p className="text-sm mt-3">
                  食べはじめを遅らせても、アレルギーを防ぐ効果は科学的に確かめられていない、と案内している自治体もあります。ただ、家族にアレルギーがある、湿しんが続いているなど気になることがあるときは、自己判断せずにかかりつけの小児科に相談してから進めましょう。
                </p>
              </details>

              <details className="w-card p-4 group">
                <summary className="font-bold text-zinc-800 cursor-pointer list-none flex justify-between gap-3">
                  Q. そばのかわりに、うどんで「年越しうどん」にしてもいい？
                  <span className="c-purple c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                </summary>
                <p className="text-sm mt-3">
                  もう食べたことがあって大丈夫だったなら、よい方法です。ただし、うどんの原料の小麦も表示が義務の「特定原材料」のひとつ。うどんもまだの子は、大晦日ではなく平日の午前中に試してからにしましょう。
                </p>
              </details>
            </div>
          </section>

          {/* ===== まとめ ===== */}
          <section>
            <h2 className={h2}>まとめ</h2>
            <p>
              年越しそばは、大晦日の楽しみのひとつ。でも、子どもにとっての「はじめてのそば」は、大晦日の夜ではなく、病院が開いている平日の午前中にするのが安心です。大晦日は食べ慣れたものでおそろいの「年越しごはん」にして、家族みんなでゆったり新しい年を迎えましょう。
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
              この記事は一般的な情報です。お子さんの体質や体調によって進め方はちがうので、心配なことはかかりつけの医師に相談してください。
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
