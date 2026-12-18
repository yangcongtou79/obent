import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { getArticle } from "@/content/articles";

const article = getArticle("kazari")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  openGraph: {
    title: `${article.title} | ${site.name}`,
    description: article.description,
    url: `${site.url}/gyouji/christmas/guide/kazari/`,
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

const SOURCE_MHLW =
  "出典：厚生労働省「2018年度 家庭用品等に係る健康被害病院モニター報告」（2019年12月）。全国8つの病院（小児科）に寄せられた、家庭用品などによる子どもの誤飲626例の集計。";

// 年齢別（2018年度・626例、表5）
const byAge = [
  { label: "0〜5か月", value: 0.5, n: 3 },
  { label: "6〜11か月", value: 31.5, n: 197 },
  { label: "12〜17か月", value: 19.5, n: 122 },
  { label: "18〜23か月", value: 12.1, n: 76 },
  { label: "2歳", value: 13.4, n: 84 },
  { label: "3〜5歳", value: 14.4, n: 90 },
  { label: "6歳以上", value: 8.6, n: 54 },
];

// 原因になったもの 上位10（2018年度・のべ626件、表4）
const byItem = [
  { label: "たばこ", value: 20.8, n: 130 },
  { label: "医薬品・医薬部外品", value: 17.4, n: 109 },
  { label: "食品類", value: 12.3, n: 77 },
  { label: "おもちゃ（玩具）", value: 10.7, n: 67 },
  { label: "プラスチック製品", value: 7.0, n: 44 },
  { label: "金属製品", value: 6.5, n: 41 },
  { label: "硬貨", value: 3.0, n: 19 },
  { label: "洗剤類", value: 2.9, n: 18 },
  { label: "文具類", value: 2.6, n: 16 },
  { label: "電池", value: 1.8, n: 11 },
];

// クリスマスに出てくる「気をつけたいもの」早見表（消費者庁・国民生活センターの呼びかけをもとに編集部がまとめた目安）
const items = [
  {
    name: "オーナメントの小さな部品",
    icon: "🎄",
    color: "green",
    why: "飾り玉のふた、ビーズ、留め具などは口に入る大きさ。0歳児が1cm大の飾りを、1歳児が約5mmの釘を飲みこんだ事例も",
    how: "ツリーの下のほう（子どもの手が届く高さ）には、こわれにくい大きな飾りだけをつける",
  },
  {
    name: "光る飾り・LEDライト",
    icon: "✨",
    color: "yellow",
    why: "中にボタン電池が入っていることが多い。0歳9か月の子が光る飾りをなめて、中の電池を飲みこんだ事例も",
    how: "電池のふたがねじで留まっているか確かめる。ゆるい物は子どもの手が届かない場所へ",
  },
  {
    name: "ボタン電池・コイン形電池",
    icon: "🔋",
    color: "red",
    why: "飲みこむと、電池から出たアルカリで食道や胃がきずつくおそれ（化学やけど）。過去には死亡事故も",
    how: "予備の電池や使い終わった電池は、出しっぱなしにしない。プレゼントの電池交換も子どもの見ていないところで",
  },
  {
    name: "マグネット（磁石）のおもちゃ",
    icon: "🧲",
    color: "purple",
    why: "強い磁石をいくつも飲みこむと、おなかの中でくっついて腸に穴があくおそれ",
    how: "対象年齢を守る。上の子の磁石のおもちゃは、下の子の手が届かない場所で遊ぶ",
  },
  {
    name: "ビーズ・手作りキット",
    icon: "📿",
    color: "blue",
    why: "飲みこむだけでなく、耳や鼻に入れてしまうことも（7歳の子がビーズを耳に入れた事例）",
    how: "作るときは大人がそばに。終わったら数を数えて、ふたつきの箱にしまう",
  },
  {
    name: "キャンドル",
    icon: "🕯️",
    color: "red",
    why: "ティッシュに火が移って指をやけどした（10歳）、ガラスが割れてラグが燃えた事例も",
    how: "火をつけたら、その場をはなれない。子どもだけで使わない。LEDキャンドルにするのも手",
  },
];

// 年齢別の注意ポイント（編集部による目安。成長には個人差があります）
const ages = [
  { age: "0〜11か月", icon: "🍼", color: "red", point: "ハイハイ・つかまり立ちで、床やツリーの下の物に手が届く", todo: "ツリーはさくで囲う・高い台にのせるなど、近づけない工夫を。床に落ちた飾りはすぐ拾う" },
  { age: "1〜2歳", icon: "🧸", color: "yellow", point: "歩けるようになり、手を伸ばせる場所が一気に広がる", todo: "テーブルの上やソファの上も「届く場所」と考える。プレゼントの包み紙やリボンも片づける" },
  { age: "3〜5歳", icon: "🎒", color: "green", point: "おもちゃの小さな部品やビーズで遊べるようになるが、口や鼻に入れることもまだある", todo: "「口・耳・鼻に入れない」「入ったらすぐ教えてね」と伝える。対象年齢を守る" },
  { age: "6歳〜", icon: "✏️", color: "blue", point: "自分で飾りつけや工作ができる。キャンドルや火に興味をもつ", todo: "火は大人といっしょのときだけ。下にきょうだいがいるときは、小さな物の片づけ役をお願いする" },
];

// 3歳児の口の大きさ（消費者庁）
const MOUTH_CM = 4;

// 実際にあった事例（消費者庁）
const cases = [
  { age: "0歳4か月", icon: "🎄", text: "1cmほどのクリスマス飾りを持って遊んでいて、飲みこんでしまった。", src: "Vol.674" },
  { age: "0歳9か月", icon: "✨", text: "光る飾りをなめていて、中のボタン電池を飲みこんだ。X線検査で胃の中に電池が見つかった。", src: "Vol.642" },
  { age: "1歳", icon: "🔩", text: "クリスマス飾りの部品を飲みこんだかもしれないと受診。X線検査で、小腸に約5mmの釘が見つかった。", src: "Vol.642" },
  { age: "7歳", icon: "📿", text: "ビーズでクリスマスリースを作っていて、自分でビーズ1個を右耳に入れた。", src: "Vol.674" },
  { age: "10歳", icon: "🕯️", text: "キャンドルのとけたろうをティッシュでふこうとしたら、火が燃えうつり、指をやけどした。", src: "Vol.674" },
];

const checklist = [
  { t: "ツリーの下のほうには、小さな飾りをつけない", d: "子どもの手が届く高さには、大きくてこわれにくい飾りだけに。小さな部品が外れそうな物は、飾りに使わないのが安心です。" },
  { t: "光る飾りの電池のふたを確かめる", d: "ねじで留めるタイプか、かんたんに開かないかを見ます。ゆるい物は高い場所へ。" },
  { t: "プレゼントの対象年齢とSTマークを見る", d: "おもちゃを選ぶときは、STマークも参考にと消費者庁は呼びかけています。おじいちゃん・おばあちゃんからのプレゼントも、渡す前にいっしょに確認を。" },
  { t: "上の子のおもちゃは、下の子の手の届かない場所で", d: "ビーズや磁石、小さな部品のあるおもちゃは、遊ぶ場所と片づける場所を決めておきます。" },
  { t: "キャンドルを使うときは、その場をはなれない", d: "燃えやすい物の近くや不安定な場所では使いません。寝る前には、消えたことを必ず確かめましょう。" },
  { t: "片づけのときに、部品の数を数える", d: "ソファのすき間や床に落ちた小さな部品は、あとで子どもが見つけて口に入れることがあります。" },
];

const timeline = [
  { when: "飾りつけの前", what: "飾りを広げて、小さな部品・電池の入った物を分ける", note: "子どもの手が届く高さに置く物と、高い場所に置く物を決めておく" },
  { when: "プレゼントを買う前", what: "対象年齢・STマーク・電池のふたを確かめる", note: "祖父母からのプレゼントの予定も聞いておくと安心" },
  { when: "12月25日（金）当日", what: "開けた箱・包み紙・小さな部品をすぐ片づける", note: "電池は大人が入れる。予備の電池は出しっぱなしにしない" },
  { when: "クリスマスのあと", what: "飾りをしまうときに、部品の数を確かめる", note: "続くお正月の飾り（鏡もちの飾りなど）も、同じように手の届かない場所に" },
];

const sources = [
  { name: "消費者庁「Vol.674 クリスマスシーズンー飾りの誤飲やキャンドルでのやけどに注意ー」（子ども安全メール）", url: "https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20251212/" },
  { name: "消費者庁「Vol.642 クリスマスやお正月―飾り物やプレゼントの誤飲に注意!」（子ども安全メール）", url: "https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20231206/" },
  { name: "国民生活センター「子どものボタン電池の誤飲事故に気をつけましょう！－電池の放電によるアルカリで消化管が損傷します－」（2024年7月31日）", url: "https://www.kokusen.go.jp/news/data/n-20240731_4.html" },
  { name: "厚生労働省「2018年度 家庭用品等に係る健康被害病院モニター報告」（2019年12月25日）", url: "https://www.mhlw.go.jp/content/11120000/001532343.pdf" },
  { name: "公益財団法人 日本中毒情報センター「中毒110番・電話サービス（一般専用）」", url: "https://www.j-poison-ic.jp/110serviece/service-guide-genelal/" },
  { name: "厚生労働省「子ども医療電話相談事業（♯8000）について」", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/newpage_55223.html" },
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
function BarList({ items, color = "var(--green)", highlight }: { items: { label: string; value: number; n: number }[]; color?: string; highlight?: string }) {
  const max = Math.max(...items.map((i) => i.value));
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i.label} title={`${i.label}：${i.n}件（${i.value.toFixed(1)}%）`}>
          <div className="flex justify-between gap-3 text-[13px] mb-1">
            <span className={i.label === highlight ? "font-bold" : undefined}>{i.label}</span>
            <span className="font-bold tabular-nums shrink-0">
              {i.value.toFixed(1)}%
              <span className="font-normal text-zinc-500">（{i.n}件）</span>
            </span>
          </div>
          <div className="h-3 rounded-full" style={{ background: "var(--bg-soft)" }}>
            <div
              className="h-3 rounded-full"
              style={{ width: `${(i.value / max) * 100}%`, background: i.label === highlight ? "var(--accent)" : color }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

const h2 = "text-xl font-bold text-zinc-800 mb-4";
const h3 = "text-base font-semibold text-zinc-800 mt-6 mb-3";

export default function KazariPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <nav aria-label="パンくずリスト" className="text-sm text-zinc-500 mb-8">
        <ol className="flex flex-wrap gap-1 items-center">
          <li><Link href="/" className="hover:underline">ホーム</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/gyouji/" className="hover:underline">年中行事</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/gyouji/christmas/" className="hover:underline">クリスマス</Link></li>
          <li aria-hidden="true">/</li>
          <li className="text-zinc-800">{article.title}</li>
        </ol>
      </nav>

      <article>
        <header className="mb-8">
          <span className="w-eyebrow">🎄 クリスマス</span>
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
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>3歳児の口の大きさは<strong>直径約4cm</strong>。それより小さい飾りや部品は、口に入るおそれがある（消費者庁）</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>家庭用品の誤飲で病院に来た子は、<strong>6〜11か月がいちばん多く31.5%</strong>（厚生労働省の病院モニター報告）</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>光る飾りの中の<strong>ボタン電池</strong>は、飲みこむと食道や胃をきずつけるおそれ。疑ったらすぐ受診を</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>キャンドルは、火をつけたらその場をはなれない。子どもだけで使わない</span></li>
          </ul>
        </div>

        <div className="prose-content space-y-10 text-zinc-700 leading-relaxed">
          {/* ===== 結論 ===== */}
          <section>
            <h2 className={`${h2} mt-2`}>クリスマスは、小さな物が家にふえる時期</h2>
            <p>
              ツリーのオーナメント、光る飾り、プレゼントのおもちゃ、キャンドル。クリスマスの前後は、ふだん家にない小さな物や火を使う物が一気にふえます。消費者庁も毎年この時期に、<strong>飾りやプレゼントの誤飲</strong>と<strong>キャンドルでのやけど</strong>に気をつけるよう呼びかけています。
            </p>
            <p className="mt-3">
              目安になるのが「口の大きさ」です。消費者庁によると、3歳児の口の大きさは直径約4cm。これより小さい物は、子どもの口に入り、誤飲や窒息のおそれがあります。
            </p>

            <Figure title="3歳児の口の大きさは「直径約4cm」" note="出典：消費者庁「Vol.642 クリスマスやお正月―飾り物やプレゼントの誤飲に注意!」。図の円は目安で、画面によって実際の大きさとはちがいます。">
              <div className="flex flex-col sm:flex-row items-center gap-5">
                <svg viewBox="0 0 120 120" className="w-32 h-32 shrink-0" role="img" aria-label="直径約4cmの円">
                  <circle cx="60" cy="60" r="52" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" strokeDasharray="6 4" />
                  <line x1="8" y1="60" x2="112" y2="60" stroke="var(--text-dim)" strokeWidth="1.5" />
                  <text x="60" y="52" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--text-on)">約{MOUTH_CM}cm</text>
                </svg>
                <div className="text-sm">
                  <p className="font-bold text-zinc-800">この円より小さい物は、口に入る大きさです</p>
                  <ul className="mt-2 space-y-1">
                    <li>· オーナメントの飾り玉のふた・留め具</li>
                    <li>· 光る飾りの中のボタン電池</li>
                    <li>· ビーズ、小さな磁石、おもちゃの部品</li>
                  </ul>
                </div>
              </div>
            </Figure>
          </section>

          {/* ===== 年齢別グラフ ===== */}
          <section>
            <h2 className={h2}>誤飲がいちばん多いのは「6〜11か月」</h2>
            <p>
              厚生労働省は、全国の病院（小児科）に寄せられた、家庭用品などによる子どもの誤飲をまとめてきました。品目別・年齢別の内訳が出ている最後の年（2018年度）の報告では、626例のうち<strong>6〜11か月が197例（31.5%）</strong>でいちばん多く、次が12〜17か月でした。
            </p>
            <Figure title="家庭用品などを誤飲した子どもの年齢（2018年度・626例）" note={SOURCE_MHLW}>
              <BarList items={byAge} highlight="6〜11か月" />
            </Figure>
            <p>
              0〜23か月（2歳未満）を合わせると<strong>398例・63.6%</strong>と、全体の6割あまりをしめています。6〜11か月は、ハイハイやつかまり立ちを始めるころ。クリスマスツリーの下は、ちょうどこの年齢の子の手が届く場所です。
            </p>
          </section>

          {/* ===== 品目別グラフ ===== */}
          <section>
            <h2 className={h2}>何を飲みこんでいる？ 上位10品目</h2>
            <p>
              同じ報告で、原因になった物の上位は次のとおりです。いちばん多いのはたばこと薬ですが、<strong>おもちゃ（10.7%）</strong>、プラスチック製品、金属製品、電池など、クリスマスの飾りやプレゼントに関係する物も入っています。
            </p>
            <Figure title="子どもの誤飲の原因になった物 上位10（2018年度）" note={`${SOURCE_MHLW} 割合は、のべ報告件数626件に対するもの。`}>
              <BarList items={byItem} highlight="おもちゃ（玩具）" />
            </Figure>
            <p>
              同じ報告では、おもちゃの誤飲は<strong>3〜5歳児が24例</strong>と多く、ほかの物より年齢が高めなのが特徴だと書かれています。「もう大きいから大丈夫」と思いがちな年齢でも、小さな部品には気をつけたいところです。
            </p>
          </section>

          {/* ===== 早見表 ===== */}
          <section>
            <h2 className={h2}>クリスマスに気をつけたい物 早見表</h2>
            <p>
              飾りやプレゼントの中で、とくに気をつけたい物と、そのわけ・対策を表にまとめました。
            </p>

            {/* スマホではカード、タブレット以上では表 */}
            <ul className="sm:hidden mt-5 space-y-3">
              {items.map((a) => (
                <li key={a.name} className={`c-${a.color} w-card overflow-hidden`}>
                  <p className="c-tag round font-black px-4 py-2.5 flex items-center gap-2">
                    <span aria-hidden="true">{a.icon}</span>
                    {a.name}
                  </p>
                  <dl className="px-4 py-3 text-sm space-y-2">
                    <div><dt className="text-xs font-bold text-zinc-500">なぜ危ない？</dt><dd>{a.why}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">こうすると安心</dt><dd>{a.how}</dd></div>
                  </dl>
                </li>
              ))}
            </ul>

            <div className="table-scroll mt-5 hidden sm:block">
              <table className="w-full text-sm border-collapse border border-zinc-200 min-w-[600px]">
                <thead>
                  <tr>
                    <th className="text-left p-3 border border-zinc-200 font-semibold w-[170px]">気をつけたい物</th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">なぜ危ない？</th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">こうすると安心</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((a) => (
                    <tr key={a.name}>
                      <th scope="row" className={`c-${a.color} text-left p-3 border border-zinc-200 align-top`}>
                        <span className="round c-tag inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[13px] font-bold">
                          <span aria-hidden="true">{a.icon}</span>
                          {a.name}
                        </span>
                      </th>
                      <td className="p-3 border border-zinc-200 align-top">{a.why}</td>
                      <td className="p-3 border border-zinc-200 align-top">{a.how}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              消費者庁「Vol.642」「Vol.674」、国民生活センター（2024年7月）の呼びかけと事例をもとに、編集部がまとめました。
            </p>
          </section>

          {/* ===== 年齢別 ===== */}
          <section>
            <h2 className={h2}>年齢別 クリスマスの注意ポイント</h2>
            <p>子どもの成長に合わせて、気をつける場所や伝えることが変わります。</p>
            <div className="grid gap-3 sm:grid-cols-2 mt-5">
              {ages.map((a) => (
                <div key={a.age} className={`c-${a.color} w-card overflow-hidden`}>
                  <p className="c-tag round font-black px-4 py-2.5 flex items-center gap-2">
                    <span aria-hidden="true">{a.icon}</span>
                    {a.age}
                  </p>
                  <div className="px-4 py-3 text-sm space-y-2">
                    <p><span className="text-xs font-bold text-zinc-500 block">この時期は</span>{a.point}</p>
                    <p><span className="text-xs font-bold text-zinc-500 block">こうすると安心</span>{a.todo}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              編集部による目安です。成長には個人差があります。
            </p>
          </section>

          {/* ===== 事例 ===== */}
          <section>
            <h2 className={h2}>クリスマスのころに、実際にあった事故</h2>
            <p>
              消費者庁には、病院などから子どもの事故の情報が寄せられています。飲みこむだけでなく、耳に入れたり、キャンドルでやけどしたりする事故もありました。
            </p>
            <ul className="space-y-3 mt-5">
              {cases.map((c) => (
                <li key={c.age + c.icon} className="w-card p-4 flex gap-3">
                  <span className="c-green c-tag grid place-items-center w-10 h-10 rounded-full text-lg shrink-0" aria-hidden="true">{c.icon}</span>
                  <div>
                    <p className="font-bold text-zinc-800">{c.age}</p>
                    <p className="text-sm mt-1">{c.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="text-xs mt-3 text-zinc-500">
              出典：消費者庁「Vol.642」「Vol.674」の事例を、わかりやすい言葉に言いかえて紹介しています。
            </p>

            <h3 className={h3}>マグネットのおもちゃにも注意</h3>
            <p>
              消費者庁は、3歳児がマグネットボール（強い磁石のセット）を飲みこみ、腸をはさんで穴があいた事故も紹介しています。磁石のおもちゃは、上の子へのプレゼントでも、下の子の手が届かない場所で遊ぶようにしましょう。
            </p>
          </section>

          {/* ===== チェックリスト ===== */}
          <section>
            <h2 className={h2}>飾りつけ・プレゼントの 安全チェックリスト</h2>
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
            <h2 className={h2}>クリスマス前後の 安全準備スケジュール</h2>
            <p>2026年のクリスマスは12月25日（金）。飾りつけからお正月の準備まで、それぞれのタイミングで確かめたいことです。</p>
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
            <h2 className={h2}>もし、飲みこんでしまったら</h2>
            <div className="w-card p-5 c-red c-bg">
              <p>
                息ができない、声が出ない、顔色が急に悪くなった。そんな様子があったら、<strong>すぐに119番に電話して、指示にしたがってください。</strong>
              </p>
              <ul className="text-sm mt-3 space-y-1.5">
                <li>· 見つけても、急に大きな声をかけない（びっくりして飲みこんでしまうことがあります）</li>
                <li>· 口の中に残っている物は取りのぞき、飲みこんだ物を<strong>無理に吐かせない</strong></li>
                <li>· <strong>ボタン電池を飲みこんだかもしれないときは、すぐに病院へ</strong></li>
              </ul>
              <p className="text-xs mt-3 text-zinc-600">出典：国民生活センター（2024年7月31日）</p>
            </div>

            <h3 className={h3}>迷ったときの相談先</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="w-card p-4">
                <p className="round font-black text-zinc-800">こども医療でんわ相談 ♯8000</p>
                <p className="text-sm mt-1.5">休日・夜間に、子どもの具合で困ったときの電話相談。お住まいの都道府県の窓口につながります。相談できる時間は都道府県ごとにちがいます。</p>
              </div>
              <div className="w-card p-4">
                <p className="round font-black text-zinc-800">中毒110番（一般向け・無料）</p>
                <p className="text-sm mt-1.5">
                  大阪 <a href="tel:0727272499" className="underline tabular-nums">072-727-2499</a>
                  <br />
                  つくば <a href="tel:0298529999" className="underline tabular-nums">029-852-9999</a>
                  <br />
                  365日24時間。洗剤や薬などの化学物質を飲んだときの相談先です。釘・磁石・硬貨などの「異物」は対象外なので、病院に相談しましょう。
                </p>
              </div>
            </div>
            <p className="text-xs mt-3 text-zinc-500">出典：厚生労働省「子ども医療電話相談事業（♯8000）について」、日本中毒情報センター「中毒110番・電話サービス（一般専用）」</p>
          </section>

          {/* ===== FAQ ===== */}
          <section>
            <h2 className={h2}>よくある質問</h2>
            <div className="space-y-3">
              <details className="w-card p-4 group">
                <summary className="font-bold text-zinc-800 cursor-pointer list-none flex justify-between gap-3">
                  Q. 赤ちゃんがいる年は、ツリーを飾らないほうがいい？
                  <span className="c-green c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                </summary>
                <p className="text-sm mt-3">
                  飾らなくてもよいですが、工夫しだいで楽しめます。小さめのツリーを棚の上に置く、ベビーゲートで囲う、壁に貼るタペストリーや布のツリーにする、などの方法があります。下のほうに小さな飾りをつけないことが大切です。
                </p>
              </details>

              <details className="w-card p-4 group">
                <summary className="font-bold text-zinc-800 cursor-pointer list-none flex justify-between gap-3">
                  Q. 上の子へのプレゼントに、小さな部品のあるおもちゃを選んでもいい？
                  <span className="c-green c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                </summary>
                <p className="text-sm mt-3">
                  上の子の年齢に合っていれば大丈夫です。ただ、消費者庁は「上のこどもと一緒に遊ぶ際にも注意」と呼びかけています。遊ぶ場所と片づける場所を決めて、下の子の手が届かないようにしましょう。
                </p>
              </details>

              <details className="w-card p-4 group">
                <summary className="font-bold text-zinc-800 cursor-pointer list-none flex justify-between gap-3">
                  Q. ボタン電池を飲みこんだかどうか、わからないときは？
                  <span className="c-green c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                </summary>
                <p className="text-sm mt-3">
                  電池が見つからない、光る飾りのふたが開いているなど、飲みこんだかもしれないときは、様子を見ずに早めに病院を受診しましょう。国民生活センターは、ボタン電池の誤飲が疑われる場合は速やかに受診するよう呼びかけています。
                </p>
              </details>
            </div>
          </section>

          {/* ===== まとめ ===== */}
          <section>
            <h2 className={h2}>まとめ</h2>
            <p>
              クリスマスは、小さな飾りやボタン電池、キャンドルなど、ふだん家にない物がふえる時期です。誤飲がいちばん多いのは6〜11か月。ツリーの下には小さな飾りをつけない、光る飾りの電池のふたを確かめる、キャンドルからはなれない。この3つを押さえて、家族みんなで安心してクリスマスを楽しみましょう。
            </p>
            <p className="mt-3">
              プレゼント選びに迷ったら、<Link href="/gyouji/christmas/guide/present/" className="underline underline-offset-2">年齢別のプレゼントの選び方早見表</Link>もあわせてどうぞ。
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
              この記事は、子どもの安全についての一般的な情報です。具合が心配なときは、医療機関や相談窓口に相談してください。
            </p>
          </section>
        </div>

        <div className="mt-10 pt-6" style={{ borderTop: "1px solid var(--border)" }}>
          <Link href="/gyouji/christmas/" className="text-sm hover:underline" style={{ color: "var(--text-dim)" }}>
            ← クリスマストップへ戻る
          </Link>
        </div>
      </article>
    </div>
  );
}
