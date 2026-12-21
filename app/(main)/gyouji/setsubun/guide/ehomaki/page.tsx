import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { getArticle } from "@/content/articles";

const article = getArticle("ehomaki")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  openGraph: {
    title: `${article.title} | ${site.name}`,
    description: article.description,
    url: `${site.url}/gyouji/setsubun/guide/ehomaki/`,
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
  "出典：「教育・保育施設等における誤嚥事故防止のための食材整理表」（令和6年度 子ども・子育て支援調査研究事業。和歌山県のページで公開）。園や保育施設の給食向けの資料で、年齢はあくまで目安とされています。";
const SOURCE_LOSS =
  "出典：農林水産省「季節食品のロス削減」。2021〜2025年は各年の取組事業者一覧にのった数、2026年は応募があった事業者の数（ページの記載どおり）。";

// 年齢別の食べ方（食材整理表・消費者庁の呼びかけをもとに編集部がまとめた目安）
const ages = [
  {
    age: "離乳期",
    sub: "〜1歳半ごろ",
    icon: "🍼",
    color: "green",
    nori: "使わない。かけるなら「きざみのり」に",
    rice: "いつも食べているやわらかさのごはんで",
    how: "具は、家で食べたことのある物だけ。恵方巻きの「気分」を味わえれば十分",
  },
  {
    age: "1歳半〜3歳ごろ",
    sub: "奥歯が生えそろう前",
    icon: "🍙",
    color: "yellow",
    nori: "きざみのりをまぶすか、のりを細かく切る",
    rice: "小さなひと口おにぎり・ひと口巻きに",
    how: "具は1cmくらいから。丸かぶりはしないで、ひと口ずつ",
  },
  {
    age: "4〜5歳",
    sub: "乳歯が生えそろったころ",
    icon: "🍣",
    color: "red",
    nori: "ふつうの焼きのりでOK。細巻きが食べやすい",
    rice: "細巻きを、ひと口で入る大きさに切り分ける",
    how: "切ったものを、恵方を向いて食べればOK。いかは入れない",
  },
  {
    age: "小学生",
    sub: "",
    icon: "🎒",
    color: "blue",
    nori: "大人と同じでOK",
    rice: "ハーフサイズや細巻きを1本",
    how: "すわって、よくかんで。とちゅうで休んだり、お茶を飲んだりしてもOK",
  },
];

// 具材別の早見表
const fillings = [
  { name: "のり", icon: "🟩", color: "green", small: "離乳期はさける。きざみのりで代用", big: "細巻きを切り分けて", care: "かみ切りにくい食品の一つ（消費者庁）" },
  { name: "卵焼き", icon: "🍳", color: "yellow", small: "食べなれた子は細く切って", big: "そのまま入れてOK", care: "卵はアレルギー表示が義務の食材" },
  { name: "きゅうり", icon: "🥒", color: "green", small: "細く・短く切る", big: "細切りで", care: "口に入れたまま話すと、むせやすい" },
  { name: "ツナ・かにかま", icon: "🐟", color: "blue", small: "ツナはほぐす。かにかまは細かくさく", big: "そのまま入れてOK", care: "かにかまは原材料の表示を確認" },
  { name: "ソーセージ", icon: "🌭", color: "red", small: "縦半分に切ってから小さく", big: "縦半分に切って", care: "丸くて弾力がある。輪切りのままにしない" },
  { name: "えび・貝", icon: "🦐", color: "red", small: "離乳期はさける", big: "食べたことがある子だけ、小さく", care: "えびはアレルギー表示が義務の食材" },
  { name: "いか", icon: "🦑", color: "purple", small: "入れない", big: "入れない（園の給食でも使用を避ける食材）", care: "弾力があり、かみ切りにくい" },
  { name: "刺身（生の魚）", icon: "🍤", color: "purple", small: "ふだん食べていなければ見送る", big: "食べなれた物だけ", care: "はじめての具は、行事の日に試さない" },
];

// 歯の生え方（食材整理表より）
const teeth = [
  { when: "12〜18か月ごろ", what: "前歯8本が生えそろい、奥歯が生えはじめる" },
  { when: "2歳ごろ", what: "前から4番目の歯まで生えそろう" },
  { when: "3歳〜3歳6か月ごろ", what: "乳歯（20本）が生えそろう" },
];

// 恵方巻きのロス削減に取り組む事業者の数（農林水産省）
const loss = [
  { label: "2021年", value: 65 },
  { label: "2022年", value: 77 },
  { label: "2023年", value: 90 },
  { label: "2024年", value: 99 },
  { label: "2025年", value: 100 },
  { label: "2026年", value: 71, text: "71（応募）" },
];

const checklist = [
  { t: "子どもの分は、先に切り分けておく", d: "大人の太巻きを「ひと口だけちょうだい」とかじらせると、口いっぱいになりがち。はじめから小さく切った物を小皿に。" },
  { t: "飲み物をそばに置く", d: "消費者庁も、恵方巻きを食べるときは飲み物を用意するよう呼びかけています。" },
  { t: "すわって、食べることに集中", d: "豆まきのあとは、子どもが走り回りがち。食べるのは、すわって落ち着いてから。" },
  { t: "ひと口ずつ、飲みこんでから次を", d: "切った物を何個もまとめて口に入れないように、そばで見守りましょう。" },
  { t: "はじめての具材は入れない", d: "具材の中には、ふだん食べなれていない物が入っていることも。子どもの分は、食べたことのある具だけで。" },
  { t: "豆まきの豆を片づけてから", d: "床に落ちた豆を小さな子が拾って口に入れないよう、食事の前に片づけておくと安心です。" },
];

const schedule = [
  { when: "1月中旬〜下旬", what: "恵方巻きを予約する", note: "家族の人数と、食べられる量を考えて。子ども用にハーフサイズや細巻きがあるかも見ておくと便利です" },
  { when: "1月下旬", what: "原材料とアレルギー表示を見る", note: "お店のサイトやチラシで確認。見つからなければ問い合わせを" },
  { when: "2月1日〜2日", what: "手作りするなら具材を買う", note: "卵・きゅうり・ツナなど、子どもが食べなれた具を中心に" },
  { when: "2月3日（水）節分", what: "豆まき → 片づけ → 恵方巻き", note: "子どもの分は先に切り分けて。食べきれなかった分は、その日のうちに冷蔵庫へ" },
];

const faqs = [
  {
    q: "丸かぶりは何歳からしていい？",
    a: "「何歳から」という決まりは見つかりませんでした。消費者庁は、小さな子が口に詰めこまないように、恵方巻きを小さく切り分けるよう呼びかけています。乳歯が生えそろう3歳半ごろまでは、ひと口ずつ切った物で十分。そのあとも、太巻きを1本まるごとより、細巻きを切り分けたほうが安心です。",
  },
  {
    q: "「しゃべらずに食べる」はやったほうがいい？",
    a: "やらなくても大丈夫です。ただ、口に食べ物が入ったまま話したり笑ったりすると、むせやすくなります。「もぐもぐしている間は、お話はおやすみ」と伝えるのは、ふだんの食事でも役に立つ声かけです。",
  },
  {
    q: "大人用の太巻きを、子どもと分けてもいい？",
    a: "分けるときは、子どもの分を先に小さく切ってからにしましょう。具材にいかや、子どもが食べたことのない物が入っていたら、その部分はよけてあげてください。",
  },
  {
    q: "今年の恵方は？",
    a: "恵方は年によって変わります。2027年の節分は2月3日（水）です（国立天文台）。方角は、カレンダーや、恵方巻きを買うお店の案内で確かめてみてください。",
  },
  {
    q: "食べきれなかった恵方巻き、次の日に食べてもいい？",
    a: "お店の恵方巻きは、パッケージの消費期限を確かめてください。手作りの物は、早めに冷蔵庫に入れて、早めに食べきるのが基本です。そもそも食べきれる量だけ予約しておくと、あとで迷わずにすみます。",
  },
];

const sources = [
  { name: "消費者庁「Vol.617 節分は窒息・誤嚥に注意! 硬い豆やナッツ類は5歳以下の子どもには食べさせないで!」（2023年1月24日）", url: "https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20230124/" },
  { name: "消費者庁「Vol.656 豆類などをはじめとする食品での窒息や誤嚥に注意!」（2025年1月23日）", url: "https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20250123/" },
  { name: "「教育・保育施設等における誤嚥事故防止のための食材整理表」（令和6年度 子ども・子育て支援調査研究事業、和歌山県のページで公開）", url: "https://www.pref.wakayama.lg.jp/prefg/040200/d00201140_d/fil/goen_syokuzaiseirihyou.pdf" },
  { name: "板橋区「食品による子どもの窒息・誤嚥事故に注意」", url: "https://www.city.itabashi.tokyo.jp/kosodate/kenko/rinyu/1047635.html" },
  { name: "農林水産省「季節食品のロス削減」", url: "https://www.maff.go.jp/j/shokusan/recycle/syoku_loss/kisetsusyokuhin.html" },
  { name: "国立天文台 暦計算室「令和9年（2027）暦要項 二十四節気および雑節」", url: "https://eco.mtk.nao.ac.jp/koyomi/yoko/2027/rekiyou272.html" },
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
function BarList({ items, max, color, unit }: { items: { label: string; value: number; text?: string }[]; max: number; color: string; unit: string }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => {
        const text = i.text ?? `${i.value}`;
        return (
          <li key={i.label} title={`${i.label}：${text}${unit}`}>
            <div className="flex justify-between gap-3 text-[13px] mb-1">
              <span>{i.label}</span>
              <span className="font-bold tabular-nums shrink-0">{text}{unit}</span>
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

export default function EhomakiPage() {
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
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>消費者庁は、恵方巻きの<strong>のりも「かみ切りにくい食品の一つ」</strong>として、小さく切り分けるよう呼びかけています</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>小さな子は<strong>丸かぶりより、ひと口ずつ</strong>。1歳半〜3歳ごろは具も1cmくらいから</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span><strong>いかは園の給食でも使用を避ける食材</strong>。えび・貝・おにぎりのりは離乳期にさける</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>2027年の節分は<strong>2月3日（水）</strong>。食べきれる量を<strong>予約</strong>しておくと、買いすぎも防げます</span></li>
          </ul>
        </div>

        <div className="prose-content space-y-10 text-zinc-700 leading-relaxed">
          <section>
            <h2 className={`${h2} mt-2`}>年齢別 恵方巻きの食べ方早見表</h2>
            <p>
              節分の夜、家族で恵方を向いて太巻きをほおばる。楽しい行事ですが、小さな子にとって<strong>太巻き1本をまるごとかじるのは、なかなかの大仕事</strong>です。のりはかみ切りにくく、ごはんは口の中でまとまって、つまりやすくなります。
            </p>
            <p className="mt-3">
              消費者庁は節分の時期に「海苔もかみ切りにくい食品の一つ」として、<strong>小さく切り分け、飲み物を用意し、落ち着いてよくかんで食べられるように</strong>と呼びかけています。年齢ごとの目安をまとめました。
            </p>

            {/* スマホではカード、タブレット以上では表 */}
            <ul className="sm:hidden mt-5 space-y-3">
              {ages.map((a) => (
                <li key={a.age} className={`c-${a.color} w-card overflow-hidden`}>
                  <p className="c-tag round font-black px-4 py-2.5 flex items-center gap-2">
                    <span aria-hidden="true">{a.icon}</span>
                    {a.age}
                    {a.sub && <span className="text-xs font-bold opacity-80">（{a.sub}）</span>}
                  </p>
                  <dl className="px-4 py-3 text-sm space-y-2">
                    <div><dt className="text-xs font-bold text-zinc-500">のり</dt><dd>{a.nori}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">形と大きさ</dt><dd>{a.rice}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">食べ方</dt><dd className="font-semibold">{a.how}</dd></div>
                  </dl>
                </li>
              ))}
            </ul>

            <div className="table-scroll mt-5 hidden sm:block">
              <table className="w-full text-sm border-collapse border border-zinc-200 min-w-[680px]">
                <thead>
                  <tr>
                    <th scope="col" className={`${th} w-[150px]`}>年齢</th>
                    <th scope="col" className={th}>のり</th>
                    <th scope="col" className={th}>形と大きさ</th>
                    <th scope="col" className={th}>食べ方</th>
                  </tr>
                </thead>
                <tbody>
                  {ages.map((a) => (
                    <tr key={a.age}>
                      <th scope="row" className="text-left p-3 border border-zinc-200 align-top font-bold">
                        <span aria-hidden="true">{a.icon}</span> {a.age}
                        {a.sub && <span className="block text-xs font-normal text-zinc-500 mt-0.5">{a.sub}</span>}
                      </th>
                      <td className={td}>{a.nori}</td>
                      <td className={td}>{a.rice}</td>
                      <td className={`${td} font-semibold`}>{a.how}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              消費者庁の呼びかけと、園の給食向けの「食材整理表」をもとに、編集部がまとめた目安です。歯の生え方やかむ力には個人差があります。食物アレルギーがある子は、主治医の指示を優先してください。
            </p>
          </section>

          <section>
            <h2 className={h2}>「1cmくらいから」の理由は、歯の生え方</h2>
            <p>
              保育園やこども園の給食向けにつくられた「食材整理表」では、1歳半〜3歳ごろの食事は<strong>大人よりやわらかめ、大きさは1cm程度から</strong>が目安。かむ力が育つのに合わせて、少しずつ大きくしていきます。
            </p>
            <Figure title="子どもの歯が生えそろうまで" note={SOURCE_TABLE}>
              <ol className="relative ml-3 pl-6 space-y-5" style={{ borderLeft: "3px solid var(--accent-soft)" }}>
                {teeth.map((t, i) => (
                  <li key={t.when} className="relative">
                    <span
                      className="absolute -left-[35px] top-0.5 grid place-items-center w-5 h-5 rounded-full text-[10px] font-black text-white"
                      style={{ background: i === teeth.length - 1 ? "var(--green)" : "var(--accent)" }}
                      aria-hidden="true"
                    >
                      {i + 1}
                    </span>
                    <p className="round font-black text-zinc-800">{t.when}</p>
                    <p className="text-sm mt-0.5">{t.what}</p>
                  </li>
                ))}
              </ol>
            </Figure>
            <p>
              乳歯が生えそろうのは<strong>3歳〜3歳6か月ごろ</strong>。それまでは、奥歯でしっかりすりつぶすのがまだむずかしい時期です。太巻きを丸かぶりするより、ひと口ずつ切った物のほうが、子どもも食べやすくなります。
            </p>
          </section>

          <section>
            <h2 className={h2}>具材別 子どもに入れていい？の早見表</h2>
            <p>
              恵方巻きの中身は、お店や家庭によっていろいろ。子どもの分は、<strong>やわらかくて、ふだん食べなれた具</strong>を選ぶのが基本です。
            </p>

            <ul className="sm:hidden mt-5 space-y-3">
              {fillings.map((f) => (
                <li key={f.name} className={`c-${f.color} w-card overflow-hidden`}>
                  <p className="c-tag round font-black px-4 py-2.5 flex items-center gap-2">
                    <span aria-hidden="true">{f.icon}</span>
                    {f.name}
                  </p>
                  <dl className="px-4 py-3 text-sm space-y-2">
                    <div><dt className="text-xs font-bold text-zinc-500">〜3歳ごろ</dt><dd>{f.small}</dd></div>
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
                    <th scope="col" className={`${th} w-[150px]`}>具材</th>
                    <th scope="col" className={th}>〜3歳ごろ</th>
                    <th scope="col" className={th}>4〜5歳</th>
                    <th scope="col" className={th}>気をつけること</th>
                  </tr>
                </thead>
                <tbody>
                  {fillings.map((f) => (
                    <tr key={f.name}>
                      <th scope="row" className="text-left p-3 border border-zinc-200 align-top font-bold">
                        <span aria-hidden="true">{f.icon}</span> {f.name}
                      </th>
                      <td className={td}>{f.small}</td>
                      <td className={td}>{f.big}</td>
                      <td className={`${td} font-semibold`}>{f.care}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              「食材整理表」では、いかは弾力があってかみ切りにくいため使用を避ける食材、えび・貝類・おにぎりのりは離乳期に出すことを避ける食材、ソーセージは縦半分に切る食材とされています。板橋区は、いかなど弾力があってかみ切りにくい食材を0〜5歳の子には使わないよう案内しています。それ以外は編集部の目安です。
            </p>
            <p className="mt-3">
              小学生は、大人と同じ具でかまいません。それでも、口いっぱいにほおばったまま話したり笑ったりすると、むせやすくなります。ゆっくり、よくかんで食べるよう声をかけてあげてください。
            </p>
          </section>

          <section>
            <h2 className={h2}>買うなら「予約」で、食べきれる量を</h2>
            <p>
              節分のあとに恵方巻きがたくさん捨てられていることが話題になり、農林水産省は2019年から、お店に<strong>「需要に見合った販売」</strong>を呼びかけています。予約販売や、サイズの工夫などに取り組むお店は年々ふえてきました。
            </p>
            <Figure title="恵方巻きのロス削減に取り組む事業者の数" note={SOURCE_LOSS}>
              <BarList items={loss} max={110} color="var(--green)" unit="事業者" />
            </Figure>
            <p>
              子どもがいる家庭では、大人と同じ太巻きを人数分そろえると、食べきれないことも。<strong>子どもの分はハーフサイズや細巻き</strong>にしたり、大人の分を切って分けたりすると、ちょうどいい量になります。予約のときに、サイズを選べるか見てみてください。
            </p>
          </section>

          <section>
            <h2 className={h2}>節分の夜のチェックリスト</h2>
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
            <div className="w-card p-4 mt-4" style={{ background: "var(--accent-soft)" }}>
              <p className="font-bold text-zinc-800">もし、のどにつまったら</p>
              <p className="text-sm mt-1">
                急に声が出ない、苦しそうな息をしている、顔色が急に青くなる。そんなときは、すぐに119番を呼び、「背部叩打法（はいぶこうだほう）」などの応急処置をします。やり方は年齢でちがうので、こども家庭庁や自治体の案内を、節分の前に一度見ておくと落ち着いて動けます。
              </p>
            </div>
            <p className="mt-4">
              豆まきの豆については、<Link href="/gyouji/setsubun/guide/mamemaki/" className="underline underline-offset-2">節分の豆は何歳から？年齢別の豆まき早見表</Link>でくわしく紹介しています。
            </p>
          </section>

          <section>
            <h2 className={h2}>節分までの準備スケジュール</h2>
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
              子どもの恵方巻きは、「小さく切って、食べなれた具で、すわってゆっくり」。丸かぶりができなくても、恵方を向いて家族で「いただきます」をすれば、りっぱな節分です。お子さんの年齢に合わせて、無理なく楽しんでくださいね。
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
          <Link href="/gyouji/setsubun/" className="text-sm hover:underline" style={{ color: "var(--text-dim)" }}>
            ← 節分トップへ戻る
          </Link>
        </div>
      </article>
    </div>
  );
}
