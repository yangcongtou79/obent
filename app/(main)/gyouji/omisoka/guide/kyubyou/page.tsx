import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { getArticle } from "@/content/articles";

const article = getArticle("kyubyou")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  openGraph: {
    title: `${article.title} | ${site.name}`,
    description: article.description,
    url: `${site.url}/gyouji/omisoka/guide/kyubyou/`,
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

const SOURCE_SENDAI =
  "出典：仙台市「休日夜間診療所 年末年始受診状況」（令和6年12月28日〜令和7年1月5日）。こども急病診療所の小児科を受診した人数です。ひとつの市の例で、混み方は地域や年によってちがいます。";
const SOURCE_8000 =
  "出典：公益社団法人日本小児科医会「令和6年度 ♯8000情報収集分析事業報告書」（厚生労働省の委託事業、2024年9〜11月、全国の相談263,654件）。";

// 仙台市こども急病診療所（小児科）の受診者数
const days = [
  { d: "12/28", w: "土", v: 98 },
  { d: "12/29", w: "日", v: 299 },
  { d: "12/30", w: "月", v: 359 },
  { d: "12/31", w: "火", v: 328 },
  { d: "1/1", w: "水", v: 266 },
  { d: "1/2", w: "木", v: 252 },
  { d: "1/3", w: "金", v: 254 },
  { d: "1/4", w: "土", v: 123 },
  { d: "1/5", w: "日", v: 136 },
];
const dayMax = Math.max(...days.map((d) => d.v));

// #8000 に多い相談（複数回答。5都県を除いた集計）
const topics = [
  { label: "発熱", value: 24.6 },
  { label: "頭をぶつけた", value: 9.5 },
  { label: "せき", value: 9.2 },
  { label: "吐き気・嘔吐", value: 9.1 },
  { label: "頭以外のけが", value: 8.9 },
  { label: "発疹・じんましん", value: 6.5 },
  { label: "耳・鼻・のど", value: 5.6 },
];
const topicMax = Math.max(...topics.map((t) => t.value));

// #8000 で相談した人がすすめられたこと
const advice = [
  { label: "119番をすすめた", value: 2.1 },
  { label: "すぐに病院へ", value: 33.8 },
  { label: "翌日に受診", value: 31.8 },
  { label: "何かあれば受診", value: 24.1 },
  { label: "受診の必要なし", value: 4.6 },
];
const adviceMax = Math.max(...advice.map((a) => a.value));

// 症状別 受診の目安（日本小児科学会「こどもの救急」のチェック結果をもとに整理）
const levels = [
  {
    level: "救急車（119番）",
    icon: "🚑",
    color: "red",
    fever: ["元気がなく、ぐったり", "呼吸があらく、苦しそう", "顔色・皮膚の色が悪い"],
    vomit: ["元気がなく、ぐったり", "呼吸があらく、苦しそう", "顔色・皮膚の色が悪い", "無表情でうとうとしている"],
    seizure: ["5分以上続いている", "意識がもどらない", "くちびるの紫色が続く", "何度もくり返す"],
  },
  {
    level: "急患診療所へ",
    icon: "🏥",
    color: "yellow",
    fever: ["生後3か月未満", "ずっとうとうとしている"],
    vomit: ["生後3か月未満", "何度もくり返し吐く", "血や、黄色・緑色のものを吐いた", "うんちに血がまざった", "おなかや頭を激しく痛がる"],
    seizure: ["5分以内でとまった", "生まれてはじめて", "体温が38℃以下", "最近、頭を激しくぶつけた"],
  },
  {
    level: "おうちで様子を見る",
    icon: "🏠",
    color: "green",
    fever: ["元気がある", "水分がとれている", "あやすと笑う", "おしっこがいつもどおり"],
    vomit: ["元気がある", "水分がとれている", "おしっこがいつもどおり"],
    seizure: ["この表では目安をのせていません。迷ったら♯8000へ"],
  },
];

// 総務省消防庁のリーフレット（こども・15歳以下）から
const emergency = [
  { icon: "😶", t: "顔", d: "くちびるの色が紫色。顔色が明らかに悪い" },
  { icon: "🫁", t: "胸", d: "激しいせきやゼーゼーで、呼吸が苦しそう。呼吸が弱い" },
  { icon: "💫", t: "意識", d: "返事がない。もうろうとしている" },
  { icon: "⚡", t: "けいれん", d: "止まらない。止まっても、意識がもどらない" },
  { icon: "🤢", t: "おなか", d: "嘔吐が止まらない。激しい痛みで苦しがる。便に血がまじった" },
  { icon: "👶", t: "生後3か月未満", d: "赤ちゃんの様子がおかしい" },
];

const steps = [
  { icon: "🔍", t: "症状をチェック", d: "日本小児科学会のサイト「こどもの救急」か、消防庁のアプリ「Q助」で、あてはまる症状を選ぶ" },
  { icon: "📞", t: "迷ったら♯8000", d: "小児科の医師や看護師に、受診したほうがいいかを相談する" },
  { icon: "🗺️", t: "開いている所を探す", d: "市区町村のホームページの「休日当番医」か、厚生労働省の「ナビイ」で日付と場所から探す" },
  { icon: "☎️", t: "行く前に電話", d: "受付時間、子どもをみてもらえるか、持ち物を確かめてから出発する" },
];

const calendar = [
  { when: "12月28日（月）", what: "気になる症状があれば、日中にかかりつけへ", note: "まだ開いている医院も多い日。飲んでいる薬の残りも数えておく" },
  { when: "12月29日（火）〜31日（木）", what: "休みの医院が増える。当番医と急患診療所の出番", note: "仙台市の例では30日がいちばん混雑。待ち時間を見こして、飲み物と着替えを持っていく" },
  { when: "1月1日（金）〜3日（日）", what: "当番医は日ごとに変わる。当日の朝に確認", note: "帰省先にいるときは、その市区町村の当番医を調べる" },
  { when: "1月4日（月）", what: "診療を始める医院が多い日", note: "開始日は医院ごとにちがう。様子を見ていた子も、続く症状があれば受診を" },
];

const care = [
  { icon: "🧣", t: "寒がるときは温かく、暑そうなら涼しく", d: "寒気があるうちは温かく。熱が上がりきって暑そうになったら、寝まきやふとんを1枚減らします。" },
  { icon: "🥤", t: "水分は、少しずつこまめに", d: "吐き気があるときは経口補水液を。小さじ1杯から始めて、15〜30分ごとに少しずつ増やします。" },
  { icon: "🧊", t: "冷やすのは、気持ちよさそうなら", d: "氷のうなどを頭や首にあてます。いやがるときは、無理にしなくて大丈夫です。" },
  { icon: "💊", t: "解熱剤は、38.5℃以上が考えどき", d: "38.5℃以上でも、元気で水分がとれていれば使わなくてよいとされています。" },
];

const bring = [
  "マイナ保険証（または資格確認書）",
  "子どもの医療証",
  "母子健康手帳",
  "お薬手帳",
  "体温と時間のメモ",
  "着替え・おむつ",
  "お金",
  "飲み物・タオル",
];

const tell = [
  "ふだんと比べて、ぐったりしているか",
  "苦しそうな呼吸をしているか",
  "高い熱が、いつから・どのくらい続いているか",
  "熱のほかに、どんな症状があるか",
  "使った薬の名前と時間",
];

const faqs = [
  { q: "熱が高いだけで、元気はある。夜中でも行ったほうがいい？", a: "日本小児科学会の「こどもの救急」では、元気がある・水分がとれている・あやすと笑う・おしっこが出ているなら、おうちで様子を見ながら診療時間を待つ目安になっています。ただし、生後3か月未満の赤ちゃんは、38℃以上の熱があれば急患診療所へ行く目安です。" },
  { q: "♯8000が話し中でつながらないときは？", a: "報告書によると、相談が多いのは夜の19〜20時ごろで、22時以降は急に減ります。急がない相談なら時間をずらすのも方法です。待つ間に「こどもの救急」や「Q助」で症状をチェックできます。ぐったりしているなど急を要する様子なら、♯8000を待たずに119番へ。" },
  { q: "前にもらった薬が残っている。飲ませてもいい？", a: "同じような症状でも、今回の病気に合うとはかぎりません。年齢や体重で量も変わるので、自己判断で飲ませず、医師や薬剤師、♯8000に確認してください（編集部）。" },
  { q: "帰省先で熱を出したら？", a: "帰省先の市区町村の「休日当番医」か、医療情報ネット「ナビイ」で、今いる場所から探せます。子どもの医療証が県外で使えるかどうかは自治体によってちがうので、出発前に確かめておくと安心です。" },
];

const sources = [
  { name: "日本小児科学会「こどもの救急（ONLINE-QQ）」", url: "https://kodomo-qq.jp/" },
  { name: "総務省消防庁「救急車を上手に使いましょう」（富山県が掲載している令和4年8月版）", url: "https://www.pref.toyama.jp/documents/29011/portal002_japanese.pdf" },
  { name: "総務省消防庁「全国版救急受診アプリ（Q助）」", url: "https://www.fdma.go.jp/mission/enrichment/appropriate/appropriate003.html" },
  { name: "仙台市「仙台市休日夜間診療所 年末年始受診状況」（2024年度）", url: "https://www.city.sendai.jp/iryosesaku/documents/0114-07_toujituhaifu.pdf" },
  { name: "仙台市「休日夜間診療所 年末年始受診状況」（前年度との比較）", url: "https://www.city.sendai.jp/iryosesaku/documents/0311-04_toujituhaifu_sankounin.pdf" },
  { name: "仙台市「年末年始の医療機関受診について」", url: "https://www.city.sendai.jp/iryosesaku/kurashi/anzen/nenmatsunenshi/20261217.html" },
  { name: "日本小児科医会「令和6年度 ♯8000情報収集分析事業報告書」概要版", url: "https://www.mhlw.go.jp/content/10800000/001587799.pdf" },
  { name: "日本小児科医会「令和6年度 ♯8000情報収集分析事業報告書」全体版", url: "https://www.mhlw.go.jp/content/10800000/001587803.pdf" },
  { name: "厚生労働省「子ども医療電話相談事業（♯8000）について」", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/newpage_55223.html" },
  { name: "厚生労働省「医療情報ネット（ナビイ）」休日夜間対応医療機関", url: "https://www.iryou.teikyouseido.mhlw.go.jp/znk-web/juminkanja/S2800/initialize" },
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

function Bars({ items, max, strong }: { items: { label: string; value: number }[]; max: number; strong: string }) {
  return (
    <ul className="space-y-3">
      {items.map((d) => (
        <li key={d.label} title={`${d.label}：${d.value.toFixed(1)}%`}>
          <div className="flex justify-between gap-3 text-[13px] mb-1">
            <span className={d.label === strong ? "font-bold" : undefined}>{d.label}</span>
            <span className="font-bold tabular-nums shrink-0">{d.value.toFixed(1)}%</span>
          </div>
          <div className="h-3 rounded-full" style={{ background: "var(--bg-soft)" }}>
            <div
              className="h-3 rounded-full"
              style={{ width: `${(d.value / max) * 100}%`, background: d.label === strong ? "var(--accent)" : "var(--green)" }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

function Dots({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1">
      {items.map((x) => (
        <li key={x} className="flex gap-1.5"><span aria-hidden="true">·</span><span>{x}</span></li>
      ))}
    </ul>
  );
}

const h2 = "text-xl font-bold text-zinc-800 mb-4";
const h3 = "text-base font-semibold text-zinc-800 mt-6 mb-3";

export default function KyubyouPage() {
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
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span><strong>ぐったり・呼吸が苦しそう・顔色が悪い</strong>ときは、熱の高さにかかわらず119番へ</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span><strong>生後3か月未満</strong>の38℃以上の熱は、元気そうに見えても急患診療所へ行く目安</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>元気があって水分がとれていれば、<strong>おうちで様子を見て診療時間を待つ</strong>目安</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>迷ったら<strong>♯8000</strong>。仙台市の例では、急病診療所は<strong>12月30日</strong>がいちばん混雑</span></li>
          </ul>
        </div>

        <div className="prose-content space-y-10 text-zinc-700 leading-relaxed">
          {/* ===== 結論 ===== */}
          <section>
            <h2 className={`${h2} mt-2`}>見るのは「体温」より「様子」</h2>
            <p>
              かかりつけがお休みの日に、子どもが急に発熱。あせりますよね。日本小児科学会のチェックサイトで見ているのは、<strong>熱の高さよりも、元気・呼吸・顔色・水分</strong>です。
            </p>
            <p className="mt-3">
              この記事では、受診の目安の早見表と、休み中に開いている病院の探し方、年末年始の日にち別の動き方をまとめました。
            </p>
            <div className="w-card p-5 c-red c-bg mt-5">
              <p>
                今まさに、<strong>ぐったりしている・呼吸が苦しそう・返事がない</strong>ときは、記事を読み進めずに<strong>119番</strong>へ電話してください。
              </p>
            </div>
          </section>

          {/* ===== 早見表 ===== */}
          <section>
            <h2 className={h2}>症状別 受診の目安 早見表</h2>
            <p>
              上の段から順に見て、<strong>ひとつでもあてはまれば、その段の行動</strong>が目安です。
            </p>

            {/* スマホではカード、タブレット以上では表 */}
            <ul className="sm:hidden mt-5 space-y-3">
              {levels.map((l) => (
                <li key={l.level} className={`c-${l.color} w-card overflow-hidden`}>
                  <p className="c-tag round font-black px-4 py-2.5 flex items-center gap-2">
                    <span aria-hidden="true">{l.icon}</span>
                    {l.level}
                  </p>
                  <dl className="px-4 py-3 text-sm space-y-3">
                    <div><dt className="text-xs font-bold text-zinc-500 mb-1">熱（38℃以上）</dt><dd><Dots items={l.fever} /></dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500 mb-1">吐き気・嘔吐</dt><dd><Dots items={l.vomit} /></dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500 mb-1">けいれん</dt><dd><Dots items={l.seizure} /></dd></div>
                  </dl>
                </li>
              ))}
            </ul>

            <div className="table-scroll mt-5 hidden sm:block">
              <table className="w-full text-sm border-collapse border border-zinc-200 min-w-[600px]">
                <thead>
                  <tr>
                    <th className="text-left p-3 border border-zinc-200 font-semibold w-[130px]">目安</th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">熱（38℃以上）</th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">吐き気・嘔吐</th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">けいれん</th>
                  </tr>
                </thead>
                <tbody>
                  {levels.map((l) => (
                    <tr key={l.level}>
                      <th scope="row" className={`c-${l.color} text-left p-3 border border-zinc-200 align-top`}>
                        <span className="round c-tag inline-block px-2.5 py-1.5 rounded-xl text-[13px] font-bold">
                          <span aria-hidden="true">{l.icon} </span>
                          {l.level}
                        </span>
                      </th>
                      <td className="p-3 border border-zinc-200 align-top"><Dots items={l.fever} /></td>
                      <td className="p-3 border border-zinc-200 align-top"><Dots items={l.vomit} /></td>
                      <td className="p-3 border border-zinc-200 align-top"><Dots items={l.seizure} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              日本小児科学会「こどもの救急」で、症状をひとつずつ選んだときの結果（2026年12月27日に確認）を編集部で整理しました。対象は生後1か月〜6歳で、一部の項目は省いています。あくまで目安なので、「いつもとちがう」と感じたら、表にあてはまらなくても相談や受診をしてください。
            </p>
          </section>

          {/* ===== 119番 ===== */}
          <section>
            <h2 className={h2}>ためらわず119番の、6つのサイン</h2>
            <p>
              総務省消防庁が、15歳以下の子どもについて「すぐに119番」と案内している症状から、急な病気のときに見たいものを選びました。
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {emergency.map((e) => (
                <li key={e.t} className="w-card p-4">
                  <p className="round font-black text-zinc-800 flex items-center gap-2">
                    <span aria-hidden="true">{e.icon}</span>
                    {e.t}
                  </p>
                  <p className="text-sm mt-1.5">{e.d}</p>
                </li>
              ))}
            </ul>
            <p className="text-xs mt-3 text-zinc-500">
              出典：総務省消防庁「救急車を上手に使いましょう」（令和4年8月版）。ほかにも、やけどや事故などの項目があります。
            </p>
            <p className="mt-4">
              「便に血がまじった」のように、上の早見表と目安がちがう症状もあります。作った所がちがうためなので、<strong>迷ったら急ぐほうに合わせて</strong>ください。
            </p>
          </section>

          {/* ===== 混雑グラフ ===== */}
          <section>
            <h2 className={h2}>年末年始の急病診療所は、どのくらい混む？</h2>
            <p>
              仙台市のこども急病診療所では、2024〜2025年の年末年始の9日間に、2,115人が小児科を受診しました。いちばん多かったのは<strong>12月30日の359人</strong>。28日の約3.7倍です。
            </p>
            <Figure title="仙台市こども急病診療所の受診者数（2024年12月28日〜2025年1月5日）" note={SOURCE_SENDAI}>
              <ul className="flex items-end gap-[3px] sm:gap-2" aria-label="日ごとの受診者数">
                {days.map((d) => (
                  <li key={d.d} className="flex-1 min-w-0 text-center" title={`${d.d}（${d.w}）：${d.v}人`}>
                    <span className={`block tabular-nums text-[11px] sm:text-xs mb-1 ${d.v === dayMax ? "font-black" : ""}`}>{d.v}</span>
                    <span
                      className="block rounded-t-[4px]"
                      style={{ height: `${Math.round((d.v / dayMax) * 150)}px`, background: d.v === dayMax ? "var(--accent)" : "var(--green)" }}
                      aria-hidden="true"
                    />
                    <span className={`block text-[10px] sm:text-xs mt-1 ${d.v === dayMax ? "font-black" : ""}`}><span className="hidden sm:inline">{d.d.split("/")[0]}/</span>{d.d.split("/")[1]}</span>
                    <span className="block text-[10px] sm:text-xs text-zinc-500">{d.w}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs mt-2 text-zinc-500">棒の上の数字は人数<span className="sm:hidden">、下の数字は日にち（12月28日〜1月5日）</span>です。</p>
            </Figure>
            <p>
              12月29日〜1月3日の6日間で見ると、前の年の1,203人から1,758人に増え、そのうち約3割（28.2%）がインフルエンザでした。市は、開いている医療機関が少なく患者が集中して、<strong>受付から薬の受け取りまで、すべてで待ち時間が長くなった</strong>と報告しています。
            </p>
            <p className="mt-3">
              気になる症状があるなら、お休みに入る前の日中に受診しておくのがいちばんスムーズです。
            </p>
          </section>

          {/* ===== 探し方 ===== */}
          <section>
            <h2 className={h2}>休み中の病院の探し方 4ステップ</h2>
            <Figure title="「行く？ 待つ？」から出発まで">
              <ol className="grid gap-3 sm:grid-cols-4">
                {steps.map((s, i) => (
                  <li key={s.t} className="c-blue c-bg rounded-2xl p-4">
                    <p className="text-xs font-bold">ステップ{i + 1}</p>
                    <p className="font-bold text-sm mt-1"><span aria-hidden="true">{s.icon} </span>{s.t}</p>
                    <p className="text-xs mt-2 leading-relaxed">{s.d}</p>
                  </li>
                ))}
              </ol>
            </Figure>
            <ul className="text-sm space-y-2">
              <li>· <a href="https://kodomo-qq.jp/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">こどもの救急</a>（日本小児科学会）…生後1か月〜6歳向け。18の症状から選べます</li>
              <li>· <a href="https://www.fdma.go.jp/mission/enrichment/appropriate/appropriate003.html" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Q助</a>（総務省消防庁）…症状を選ぶと、急ぎ具合に合わせた行動が表示されるアプリ</li>
              <li>· <a href="https://www.iryou.teikyouseido.mhlw.go.jp/znk-web/juminkanja/S2800/initialize" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">ナビイ</a>（厚生労働省）…日付と場所を選んで、休日や夜間に対応する医療機関を探せます</li>
            </ul>
          </section>

          {/* ===== #8000 ===== */}
          <section>
            <h2 className={h2}>♯8000には、どんな相談が多い？</h2>
            <p>
              ♯8000は、子どもの急な病気やけがの電話相談です。いちばん多い相談は<strong>発熱で、およそ4件に1件</strong>。「こんなことで電話していいのかな」と遠慮しなくて大丈夫です。
            </p>
            <Figure title="♯8000に多い相談（上位7つ）" note={`${SOURCE_8000}この項目は、集計のしかたがちがう5都県を除いた割合です。複数の症状を数えていて、「その他」は省いています。`}>
              <Bars items={topics} max={topicMax} strong="発熱" />
            </Figure>
            <p>
              相談した結果は、「119番」と「すぐに病院へ」を合わせて<strong>35.9%</strong>。いっぽう、「翌日に受診」「何かあれば受診」「必要なし」は合わせて<strong>60.5%</strong>で、その場ですぐ行かなくてよいケースのほうが多くなっています。
            </p>
            <Figure title="電話で相談して、すすめられたこと" note={`${SOURCE_8000}「その他」2.8%と「未記入」0.8%は省いています。`}>
              <Bars items={advice} max={adviceMax} strong="すぐに病院へ" />
            </Figure>
            <p>
              受付時間は都道府県ごとにちがい、年末年始は「休日」の時間になります。たとえば東京都は朝8時〜翌朝8時、大阪府は夜7時〜翌朝8時です（令和8年5月時点）。ほかの地域の例は、
              <Link href="/gyouji/omisoka/guide/soba/" className="underline underline-offset-2 hover:opacity-80">年越しそばの記事</Link>
              にものせています。
            </p>
          </section>

          {/* ===== 日にち別 ===== */}
          <section>
            <h2 className={h2}>日にち別 年末年始の動き方（2026〜2027年）</h2>
            <p>お休みの期間は医院ごとにちがいます。まずは、かかりつけの予定をホームページや張り紙で確かめておきましょう。</p>
            <ol className="relative mt-6 ml-3 pl-6 space-y-5" style={{ borderLeft: "3px solid var(--accent-soft)" }}>
              {calendar.map((t, i) => (
                <li key={t.when} className="relative">
                  <span
                    className="absolute -left-[35px] top-0.5 grid place-items-center w-5 h-5 rounded-full text-[10px] font-black text-white"
                    style={{ background: i === calendar.length - 1 ? "var(--green)" : "var(--accent)" }}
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
            <p className="text-xs mt-4 text-zinc-500">日にち別の動き方は、一般的な休みの時期をもとにした編集部の目安です。</p>
          </section>

          {/* ===== 看病 ===== */}
          <section>
            <h2 className={h2}>おうちで様子を見るときの看病</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {care.map((c) => (
                <li key={c.t} className="w-card p-4">
                  <p className="font-bold text-zinc-800"><span aria-hidden="true">{c.icon} </span>{c.t}</p>
                  <p className="text-sm mt-1.5">{c.d}</p>
                </li>
              ))}
            </ul>
            <p className="text-xs mt-3 text-zinc-500">
              出典：日本小児科学会「こどもの救急」の看病ポイント。薬は、使う前に説明書を読み、量や使い方に迷ったら医師や薬剤師に確認してください。
            </p>
            <p className="mt-4">
              様子を見ている間に、ぐったりしてきた、水分がとれなくなったなどの変化があれば、もう一度早見表にもどって確かめましょう。
            </p>
          </section>

          {/* ===== 持ち物 ===== */}
          <section>
            <h2 className={h2}>病院へ持っていく物と、伝えること</h2>
            <div className="grid gap-3 sm:grid-cols-2 mt-4">
              <div className="w-card p-5">
                <p className="round font-black text-zinc-800">持ち物チェックリスト</p>
                <ul className="mt-3 space-y-2 text-sm">
                  {bring.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="c-green c-tag grid place-items-center w-5 h-5 rounded-full text-[10px] font-black shrink-0" aria-hidden="true">✓</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="w-card p-5">
                <p className="round font-black text-zinc-800">お医者さんに伝えるメモ</p>
                <ul className="mt-3 space-y-2 text-sm">
                  {tell.map((b, i) => (
                    <li key={b} className="flex gap-2">
                      <span className="c-blue c-tag grid place-items-center w-5 h-5 rounded-full text-[10px] font-black shrink-0" aria-hidden="true">{i + 1}</span>
                      {b}
                    </li>
                  ))}
                </ul>
                <p className="text-xs mt-3 text-zinc-500">スマホのメモに、時間と体温を書いておくだけでも伝えやすくなります。</p>
              </div>
            </div>
            <p className="text-xs mt-3 text-zinc-500">日本小児科学会「こどもの救急」の案内をもとに、編集部で今の制度に合わせて書きかえ、飲み物・タオルを足しました。</p>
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
              子どもの熱は、体温の数字よりも、元気・呼吸・顔色・水分を見て判断するのが基本です。お休みに入る前に、<strong>かかりつけの休み・地域の当番医・♯8000の受付時間</strong>の3つをスマホにメモしておきましょう。準備があると、いざというときに落ち着いて動けます。
            </p>
            <h3 className={h3}>あわせて読みたい</h3>
            <ul className="text-sm space-y-1.5">
              <li>· <Link href="/gyouji/omisoka/guide/yofukashi/" className="underline underline-offset-2">大晦日、子どもは何時に寝かせる？</Link></li>
              <li>· <Link href="/gyouji/shogatsu/guide/kisei/" className="underline underline-offset-2">お正月の帰省、子どもと車でどう乗り切る？</Link></li>
            </ul>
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
              この記事は、公開されている情報をまとめた一般的な内容で、診断や治療に代わるものではありません。心配なときは、医師や♯8000に相談してください。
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
