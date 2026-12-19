import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { getArticle } from "@/content/articles";

const article = getArticle("yofukashi")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  openGraph: {
    title: `${article.title} | ${site.name}`,
    description: article.description,
    url: `${site.url}/gyouji/omisoka/guide/yofukashi/`,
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

const SOURCE_GUIDE = "出典：厚生労働省「健康づくりのための睡眠ガイド2023」こども版（米国睡眠医学会の推奨を紹介したもの）。";
const SOURCE_BENESSE =
  "出典：早稲田大学・ベネッセ教育総合研究所「子どもの生活リズムと健康・学習習慣に関する調査2022」。全国の3歳児〜小学3年生の母親 6,177人が回答（2022年7月）。";

// 睡眠時間の目安（1日あたり）
const need = [
  { label: "1〜2歳", min: 11, max: 14 },
  { label: "3〜5歳", min: 10, max: 13 },
  { label: "小学生", min: 9, max: 12 },
  { label: "中学・高校生", min: 8, max: 10 },
];
const NEED_AXIS = 15;

// 寝る時刻の平均（21時から何分すぎか）。図1-1-2（平日）・図1-2-2（休日）
const bedtime = [
  { label: "3歳児（年少）", week: 1, holi: 13 },
  { label: "4歳児（年中）", week: 2, holi: 13 },
  { label: "5歳児（年長）", week: 9, holi: 22 },
  { label: "小学1年生", week: 6, holi: 24 },
  { label: "小学2年生", week: 13, holi: 34 },
  { label: "小学3年生", week: 25, holi: 44 },
];
const clock = (m: number) => `21:${String(m).padStart(2, "0")}`;

// 休日に23時以降に寝る子の割合（図1-2-2の「23時」と「23時半以降」の合計）
const late = [
  { label: "3歳児（年少）", value: 5.4 },
  { label: "4歳児（年中）", value: 4.4 },
  { label: "5歳児（年長）", value: 6.0 },
  { label: "小学1年生", value: 5.5 },
  { label: "小学2年生", value: 8.1 },
  { label: "小学3年生", value: 11.4 },
];

// 元日に起きる時刻から逆算（3〜5歳は10時間、小学生は9時間を引いた時刻）
const backward = [
  { wake: "朝6時", infant: "20時", school: "21時" },
  { wake: "朝7時", infant: "21時", school: "22時" },
  { wake: "朝8時", infant: "22時", school: "23時" },
];

// 年齢別の過ごし方（編集部による目安）
const ages = [
  {
    age: "0〜2歳",
    icon: "🍼",
    color: "yellow",
    bed: "いつもと同じ時刻",
    how: "おふろ・着がえ・寝かしつけの順番も、いつもどおりに",
    fun: "昼間に家族写真をとる、元日の朝にごあいさつ",
  },
  {
    age: "3〜5歳",
    icon: "🧸",
    color: "green",
    bed: "いつもの時刻から、少しおそいくらいまで",
    how: "夕ごはんとおふろを早めに。眠くなったら、イベントのとちゅうでもふとんへ",
    fun: "夕方の「おうち年越し」カウントダウン",
  },
  {
    age: "小学1〜3年生",
    icon: "🎒",
    color: "blue",
    bed: "元日に起きる時刻から9時間を引いた時刻まで",
    how: "「何時まで起きていていいか」を、昼のうちにいっしょに決めておく",
    fun: "テレビは見たい番組を1つ選んで。1年のふりかえりカード作り",
  },
  {
    age: "小学4〜6年生",
    icon: "✏️",
    color: "red",
    bed: "0時まで起きたいなら、元日の朝は予定を入れない",
    how: "0時すぎに寝ると、9時間たつのは朝9時すぎ。初もうでは午後にするなど、予定とセットで考える",
    fun: "家族で年越し。ただし1日だけの特別にする",
  },
];

// おうち年越しの例（編集部のアイデア）
const party = [
  { when: "16:00", what: "おふろをすませる", note: "先にパジャマになっておくと、眠くなってもそのまま寝られます" },
  { when: "17:00", what: "夕ごはん・年越しそば", note: "そばを食べたことがない子は、食べ慣れためんで" },
  { when: "18:30", what: "1年のふりかえり", note: "写真を見ながら「楽しかったこと」をひとつずつ発表" },
  { when: "19:00", what: "家族でカウントダウン", note: "10から数えて「あけましておめでとう！」。元日の0時を待たなくてもOK" },
  { when: "19:30", what: "部屋を少し暗くして、のんびり", note: "テレビとスマホは消して、絵本の時間に" },
  { when: "20:00〜", what: "ふとんへ", note: "いつもの寝る時刻に合わせて、全体を前後にずらしてください" },
];

const checklist = [
  { t: "寝る時刻を、昼のうちに決めておく", d: "夜になってから「もう寝なさい」と言うより、子どもも気持ちを切りかえやすくなります。" },
  { t: "昼寝は、いつもと同じくらいに", d: "睡眠ガイドは、4〜5歳以降の昼寝は夜の寝つきの悪さなどにつながる可能性があると紹介しています。夜ふかしのための「寝だめ」はしなくて大丈夫です。" },
  { t: "寝る前は、部屋を少し暗くする", d: "夜の居室は暗めに、寝室は暗くして眠るのがよいとされています。" },
  { t: "スマホ・タブレットは、寝室に持ちこまない", d: "電源を切って、別の部屋に置いておくことがすすめられています。" },
  { t: "寝る直前に、はしゃぎすぎない", d: "寝る前1時間以内のはげしい運動は、睡眠の質を下げる可能性があります。体を使う遊びは夕方までに。" },
  { t: "元日の朝に起きる時刻も決めておく", d: "寝る時刻だけでなく、起きる時刻もセットで。朝の予定は、ゆとりをもって入れましょう。" },
];

// お正月のもどし方（睡眠ガイドの内容をもとに、編集部がまとめた例）
const recover = [
  { when: "1月1日（金・祝）", what: "朝になったらカーテンを開ける", note: "おそくまで寝かせすぎず、部屋を明るくして朝ごはんを。昼間は外に出て体を動かす" },
  { when: "1月2日〜3日", what: "起きる時刻を、ふだんに近づける", note: "寝る時刻より先に、起きる時刻から整える。初もうでや散歩は午前中がおすすめ" },
  { when: "1月4日ごろ〜", what: "いつもの時刻に起きて、朝ごはん", note: "園や学校が始まる日から逆算して、数日前にはふだんのリズムに" },
  { when: "始業・登園の前の日", what: "いつもの時刻にふとんへ", note: "持ち物の準備は昼間のうちに。始まる日は、園や学校のおたよりで確認を" },
];

const faqs = [
  {
    q: "1日だけなら、夜ふかししても大丈夫？",
    a: "睡眠ガイドがとくに注意をよびかけているのは、夜ふかしが「習慣」になることです。1日だけの特別にして、次の日から朝の光と朝ごはんでリズムをもどしましょう。ただ、体調がよくない日や、小さな子の場合は、いつもどおり寝かせるのが安心です。",
  },
  {
    q: "子どもが「0時まで起きていたい」と言ったら？",
    a: "まずは元日の朝の予定を見てみましょう。小学生の目安の9時間をとると、0時に寝た場合に起きるのは朝9時ごろです。朝に予定があるなら、夕方の「おうち年越し」にしたり、大みそかは早く寝て元日の朝にお祝いしたりする方法もあります。",
  },
  {
    q: "上の子と下の子で、寝る時刻がちがうときは？",
    a: "家族みんなのカウントダウンは、下の子に合わせて早い時間に。下の子が寝たあとに、上の子だけの「特別タイム」を少しつくると、どちらも満足しやすくなります。",
  },
  {
    q: "帰省先で、なかなか寝てくれないときは？",
    a: "いつもの絵本やタオルなど、ねる前の「お決まり」を持っていくのがおすすめです。大人がテレビを見ている部屋とは別の、暗くて静かな場所で寝られるように、先にお願いしておきましょう。",
  },
];

const sources = [
  { name: "厚生労働省「健康づくりのための睡眠ガイド2023」（令和6年2月）", url: "https://www.mhlw.go.jp/content/001305530.pdf" },
  { name: "厚生労働省「Good Sleepガイド（ぐっすりガイド）こども版」", url: "https://www.mhlw.go.jp/content/001288006.pdf" },
  { name: "厚生労働省「睡眠対策」（睡眠ガイドの案内ページ）", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/kenkou/suimin" },
  { name: "早稲田大学・ベネッセ教育総合研究所「子どもの生活リズムと健康・学習習慣に関する調査2022」報告書", url: "https://benesse.jp/berd/up_images/research/seikatsu_gakusyu2022.pdf" },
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

/** 睡眠時間の目安（〇時間〜〇時間の幅を見せる横棒） */
function NeedChart() {
  const ticks = [0, 5, 10, 15];
  return (
    <div>
      <ul className="space-y-4">
        {need.map((n) => (
          <li key={n.label} title={`${n.label}：${n.min}〜${n.max}時間`}>
            <div className="flex justify-between gap-3 text-[13px] mb-1">
              <span>{n.label}</span>
              <span className="font-bold tabular-nums shrink-0">{n.min}〜{n.max}時間</span>
            </div>
            <div className="relative h-3 rounded-full" style={{ background: "var(--bg-soft)" }}>
              <div
                className="absolute h-3 rounded-full"
                style={{ left: `${(n.min / NEED_AXIS) * 100}%`, width: `${((n.max - n.min) / NEED_AXIS) * 100}%`, background: "var(--green)" }}
              />
            </div>
          </li>
        ))}
      </ul>
      <div className="flex justify-between text-[11px] mt-2 tabular-nums" style={{ color: "var(--text-dim)" }} aria-hidden="true">
        {ticks.map((t) => <span key={t}>{t}時間</span>)}
      </div>
    </div>
  );
}

/** 平日と休日の寝る時刻（21時〜22時のめもり上の2つの点） */
function BedtimeChart() {
  const pos = (m: number) => `${(m / 60) * 100}%`;
  return (
    <div>
      <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[13px] mb-4" aria-label="色の意味">
        <li className="flex items-center gap-2"><span className="w-3 h-3 rounded-full" style={{ background: "var(--blue)" }} aria-hidden="true" />平日</li>
        <li className="flex items-center gap-2"><span className="w-3 h-3 rounded-full" style={{ background: "var(--accent)" }} aria-hidden="true" />休日</li>
      </ul>
      <ul className="space-y-4">
        {bedtime.map((b) => (
          <li key={b.label} title={`${b.label}：平日 ${clock(b.week)}／休日 ${clock(b.holi)}`}>
            <div className="flex flex-wrap justify-between gap-x-3 text-[13px] mb-1">
              <span>{b.label}</span>
              <span className="tabular-nums">平日 <strong>{clock(b.week)}</strong> → 休日 <strong>{clock(b.holi)}</strong></span>
            </div>
            <div className="mx-2">
              <div className="relative h-4">
                <div className="absolute inset-x-0 top-1/2 h-px" style={{ background: "var(--border)" }} />
                <div className="absolute top-1/2 h-0.5 -translate-y-1/2" style={{ left: pos(b.week), width: pos(b.holi - b.week), background: "var(--text-dim)" }} />
                <span className="absolute top-1/2 w-3 h-3 rounded-full -translate-x-1/2 -translate-y-1/2" style={{ left: pos(b.week), background: "var(--blue)", boxShadow: "0 0 0 2px #fff" }} />
                <span className="absolute top-1/2 w-3 h-3 rounded-full -translate-x-1/2 -translate-y-1/2" style={{ left: pos(b.holi), background: "var(--accent)", boxShadow: "0 0 0 2px #fff" }} />
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="flex justify-between text-[11px] mt-2 tabular-nums" style={{ color: "var(--text-dim)" }} aria-hidden="true">
        <span>21:00</span><span>21:30</span><span>22:00</span>
      </div>
    </div>
  );
}

/** 横向きの棒グラフ（1種類のデータだけ） */
function LateChart() {
  const max = 15;
  return (
    <ul className="space-y-3">
      {late.map((i) => (
        <li key={i.label} title={`${i.label}：${i.value.toFixed(1)}%`}>
          <div className="flex justify-between gap-3 text-[13px] mb-1">
            <span>{i.label}</span>
            <span className="font-bold tabular-nums shrink-0">{i.value.toFixed(1)}%</span>
          </div>
          <div className="h-3 rounded-full" style={{ background: "var(--bg-soft)" }}>
            <div className="h-3 rounded-full" style={{ width: `${(i.value / max) * 100}%`, background: "var(--purple)" }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function Timeline({ items }: { items: { when: string; what: string; note: string }[] }) {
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

const h2 = "text-xl font-bold text-zinc-800 mb-4";

export default function YofukashiPage() {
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
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>1日の睡眠の目安は、<strong>3〜5歳が10〜13時間、小学生が9〜12時間</strong>（厚生労働省の睡眠ガイド）</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>元日に朝7時に起きるなら、<strong>3〜5歳は21時、小学生は22時</strong>までに寝ると、目安の時間に届く</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>小さな子は、夕方の<strong>「おうち年越し」</strong>にすれば、夜ふかしなしで楽しめる</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>夜ふかししたら、<strong>朝の光と朝ごはん</strong>で、起きる時刻からもどしていく</span></li>
          </ul>
        </div>

        <div className="prose-content space-y-10 text-zinc-700 leading-relaxed">
          <section>
            <h2 className={`${h2} mt-2`}>迷ったら「元日に起きる時刻」から逆算</h2>
            <p>
              「大晦日くらいは、夜ふかしさせてもいいかな」「でも、お正月にぐずったらどうしよう」。そんなときは、寝る時刻を先に決めるより、<strong>元日の朝に何時に起きるか</strong>から考えるとすっきりします。
            </p>
            <p className="mt-3">
              厚生労働省の「健康づくりのための睡眠ガイド2023」は、子どもの1日の睡眠時間の目安を、次のように紹介しています。
            </p>
            <Figure title="子どもの睡眠時間の目安（1日あたり）" note={SOURCE_GUIDE}>
              <NeedChart />
            </Figure>
            <p>
              大人よりずっと長いですよね。この目安のいちばん短い時間（3〜5歳は10時間、小学生は9時間）を、起きる時刻から引いてみました。
            </p>

            <div className="table-scroll mt-5">
              <table className="w-full text-sm border-collapse border border-zinc-200">
                <caption className="round font-black text-[15px] text-left mb-3" style={{ color: "var(--text-on)" }}>元日に起きる時刻から逆算 早見表</caption>
                <thead>
                  <tr>
                    <th scope="col" className="text-left p-3 border border-zinc-200 font-semibold">元日に起きる時刻</th>
                    <th scope="col" className="text-left p-3 border border-zinc-200 font-semibold">3〜5歳</th>
                    <th scope="col" className="text-left p-3 border border-zinc-200 font-semibold">小学生</th>
                  </tr>
                </thead>
                <tbody>
                  {backward.map((b) => (
                    <tr key={b.wake}>
                      <th scope="row" className="text-left p-3 border border-zinc-200 font-semibold">{b.wake}</th>
                      <td className="p-3 border border-zinc-200"><strong>{b.infant}</strong>までに寝る</td>
                      <td className="p-3 border border-zinc-200"><strong>{b.school}</strong>までに寝る</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              睡眠ガイドの目安をもとに、編集部が計算しました。昼寝はふくめていません。ふとんに入ってから眠るまでの時間もあるので、少し早めに動くと安心です。必要な睡眠時間には個人差があります。
            </p>
            <p className="mt-3">
              1〜2歳の目安は11〜14時間。昼寝の長さで夜の時間が変わるので、計算はせずに、<strong>いつもと同じ時刻に寝かせる</strong>のがわかりやすい方法です。
            </p>
          </section>

          <section>
            <h2 className={h2}>みんなは何時に寝ている？ 休日は10〜20分ほどおそめ</h2>
            <p>
              大晦日だけを調べた数字ではありませんが、ふだんの寝る時刻の調査が参考になります。3歳児から小学3年生までのどの年齢でも、<strong>休日は平日より11〜21分おそく</strong>寝ていました。
            </p>
            <Figure title="子どもが寝る時刻の平均（平日と休日）" note={`${SOURCE_BENESSE} 大晦日の調査ではなく、ふだんの平日・休日のもの。`}>
              <BedtimeChart />
            </Figure>
            <p>
              では、23時をすぎて寝る子はどのくらいいるのでしょう。同じ調査の休日の数字を見ると、小学2年生まではどの年齢も1割に届かず、小学3年生で11.4%でした。
            </p>
            <Figure title="休日に「23時以降」に寝る子の割合" note={`${SOURCE_BENESSE} 「23時」と「23時半以降」を編集部で合計。`}>
              <LateChart />
            </Figure>
            <p>
              ふだん21時台に寝ている子にとって、0時までの夜ふかしは<strong>2時間以上おそい</strong>ことになります。とちゅうで眠くなるのは自然なこと。「起きていられなかった」とがっかりしないように、先に早い時間のお楽しみを用意しておくとよいですね。
            </p>
          </section>

          <section>
            <h2 className={h2}>年齢別 大晦日の夜の過ごし方 早見表</h2>
            <p>寝る時刻の考え方と、夜ふかししなくても楽しめるアイデアをまとめました。</p>

            {/* スマホではカード、タブレット以上では表 */}
            <ul className="sm:hidden mt-5 space-y-3">
              {ages.map((a) => (
                <li key={a.age} className={`c-${a.color} w-card overflow-hidden`}>
                  <p className="c-tag round font-black px-4 py-2.5 flex items-center gap-2">
                    <span aria-hidden="true">{a.icon}</span>
                    {a.age}
                  </p>
                  <dl className="px-4 py-3 text-sm space-y-2">
                    <div><dt className="text-xs font-bold text-zinc-500">寝る時刻</dt><dd className="font-semibold">{a.bed}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">コツ</dt><dd>{a.how}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">楽しみ方</dt><dd>{a.fun}</dd></div>
                  </dl>
                </li>
              ))}
            </ul>

            <div className="table-scroll mt-5 hidden sm:block">
              <table className="w-full text-sm border-collapse border border-zinc-200 min-w-[600px]">
                <thead>
                  <tr>
                    <th scope="col" className="text-left p-3 border border-zinc-200 font-semibold w-[150px]">年齢</th>
                    <th scope="col" className="text-left p-3 border border-zinc-200 font-semibold">寝る時刻</th>
                    <th scope="col" className="text-left p-3 border border-zinc-200 font-semibold">コツ</th>
                    <th scope="col" className="text-left p-3 border border-zinc-200 font-semibold">楽しみ方</th>
                  </tr>
                </thead>
                <tbody>
                  {ages.map((a) => (
                    <tr key={a.age}>
                      <th scope="row" className={`c-${a.color} text-left p-3 border border-zinc-200 align-top`}>
                        <span className="round c-tag inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[13px] font-bold">
                          <span aria-hidden="true">{a.icon}</span>
                          {a.age}
                        </span>
                      </th>
                      <td className="p-3 border border-zinc-200 align-top font-semibold">{a.bed}</td>
                      <td className="p-3 border border-zinc-200 align-top">{a.how}</td>
                      <td className="p-3 border border-zinc-200 align-top">{a.fun}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              睡眠ガイドの目安をもとに、編集部がまとめた例です。お子さんの体調や、ふだんの生活に合わせて調整してください。
            </p>
          </section>

          <section>
            <h2 className={h2}>夜ふかしなしで楽しむ「おうち年越し」の例</h2>
            <p>
              0時を待たずに、夕方のうちに家族だけのカウントダウンをしてしまう方法です。小さな子も最後まで参加でき、ママやパパの夜の時間もつくれます。
            </p>
            <Timeline items={party} />
            <p className="text-xs mt-5 text-zinc-500">
              編集部のアイデアです。年越しそばがはじめての子は、<Link href="/gyouji/omisoka/guide/soba/" className="underline underline-offset-2">「はじめてのそば」の日の選び方</Link>も見てみてください。
            </p>
          </section>

          <section>
            <h2 className={h2}>大晦日の夜、ぐっすり眠るためのチェックリスト</h2>
            <p>
              先ほどの調査では、寝る前の1時間にテレビやスマホ、ゲームなどの画面を見る子は、<strong>幼児で約5割、小学生で約6割</strong>でした。テレビがつきっぱなしになりやすい大晦日は、とくに気をつけたいところです。
            </p>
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
            <p className="text-xs mt-3 text-zinc-500">
              厚生労働省「健康づくりのための睡眠ガイド2023」「Good Sleepガイド こども版」をもとに、編集部がまとめました。
            </p>
          </section>

          <section>
            <h2 className={h2}>夜ふかししたあとの、お正月のもどし方</h2>
            <p>
              もどすときのポイントは、<strong>寝る時刻より、起きる時刻</strong>。睡眠ガイドは、休みの日もふだんと同じ時刻に起きて、日光を浴びることをすすめています。朝ごはんを食べることも、早寝・早起きを続けるうえで大切だとしています。
            </p>
            <Timeline items={recover} />
            <p className="text-xs mt-5 text-zinc-500">
              睡眠ガイドの内容をもとに、編集部がまとめた例です。園や学校が始まる日は、地域によってちがいます。
            </p>
          </section>

          <section>
            <h2 className={h2}>よくある質問</h2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="w-card p-4 group">
                  <summary className="font-bold text-zinc-800 cursor-pointer list-none flex justify-between gap-3">
                    Q. {f.q}
                    <span className="c-purple c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                  </summary>
                  <p className="text-sm mt-3">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section>
            <h2 className={h2}>まとめ</h2>
            <p>
              大晦日に何時に寝かせるか迷ったら、元日に起きる時刻から逆算してみましょう。朝7時に起きるなら、3〜5歳は21時、小学生は22時までが目安です。小さな子とは夕方の「おうち年越し」で楽しんで、もし夜ふかししても、朝の光と朝ごはんで少しずつもどせば大丈夫。家族みんなで、気持ちのよい元日の朝をむかえてくださいね。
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
              この記事は、子どもの睡眠についての一般的な情報です。眠りの悩みが続くときは、小児科などの医療機関や保健所に相談してください。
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
