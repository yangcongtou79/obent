import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { getArticle } from "@/content/articles";

const article = getArticle("present")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  openGraph: {
    title: `${article.title} | ${site.name}`,
    description: article.description,
    url: `${site.url}/gyouji/christmas/guide/present/`,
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

// バンダイ「クリスマスに関する調査」2026年（3〜12歳の子どもを持つ親600人）
const BUDGET_2026 = 9125;
const BUDGET_2025 = 8378; // 2026年の発表「昨年より747円アップ」から

const budgetChange = [
  { label: "増やした", value: 22.2, color: "var(--green)" },
  { label: "変わらない", value: 70.7, color: "#d9cfc2" },
  { label: "減らした", value: 6.0, color: "var(--accent)" },
];

const wants = [
  { label: "おもちゃ", value: 37.4 },
  { label: "ゲーム（ソフト・本体）", value: 18.0 },
  { label: "学び・教育関連", value: 5.5 },
  { label: "衣類・食品などの日用品", value: 4.8 },
];

const ages = [
  {
    age: "0〜1歳",
    icon: "🍼",
    color: "red",
    play: "見る・さわる・なめて確かめる。音や動きに反応する",
    tip: "口に入れても大丈夫な大きさと素材。子供PSCマークを確認",
    genre: "布の絵本、音の鳴るおもちゃ、歯がため、手で押して動くおもちゃ",
  },
  {
    age: "2歳",
    icon: "🧸",
    color: "yellow",
    play: "大人のまねっこ。指先を使う遊びがぐんと増える",
    tip: "取れやすい小さな部品がないか。上の子のおもちゃとまぜない",
    genre: "ままごとセット、型はめ・パズル、大きめのブロック、乗って遊ぶおもちゃ",
  },
  {
    age: "3〜4歳",
    icon: "🦸",
    color: "purple",
    play: "ごっこ遊び・なりきり遊びがさかん。好きなキャラクターがはっきりする",
    tip: "今いちばん好きなもの・キャラクターから選ぶと外れにくい",
    genre: "なりきりおもちゃ、ぬいぐるみ、ブロック、お絵かきセット",
  },
  {
    age: "5〜6歳",
    icon: "🧩",
    color: "green",
    play: "作る・組み立てる。ルールのある遊びを友だちとできる",
    tip: "入学前なので、文字や数にふれられるものも喜ばれやすい",
    genre: "工作キット、ボードゲーム、図鑑、自転車",
  },
  {
    age: "小学1〜2年",
    icon: "🃏",
    color: "blue",
    play: "友だちとの遊びが中心に。集める・競うのが好き",
    tip: "友だちの間ではやっているものを本人に聞いてみる",
    genre: "カードゲーム、ゲームソフト、スポーツ用品、学習系のおもちゃ",
  },
  {
    age: "小学3〜4年",
    icon: "🔬",
    color: "yellow",
    play: "自分の「好き」や趣味がはっきりしてくる",
    tip: "本人に直接聞くのがいちばん確実。サプライズにこだわりすぎない",
    genre: "ゲーム、科学・プログラミングのキット、本、趣味の道具",
  },
];

const playTypes = [
  { q: "体を動かすのが好き", a: "外遊び・スポーツ用品", icon: "⚽" },
  { q: "作る・組み立てるのが好き", a: "ブロック・工作キット", icon: "🧱" },
  { q: "なりきる・お世話するのが好き", a: "ごっこ遊び・ぬいぐるみ", icon: "🧸" },
  { q: "「なんで？」が多い", a: "図鑑・科学キット・ボードゲーム", icon: "🔭" },
];

const timeline = [
  { when: "3週間前", date: "12月4日ごろ", what: "欲しいものを聞く・予算を決める", note: "きょうだいの分、祖父母からの分もまとめて考える" },
  { when: "2週間前", date: "12月11日ごろ", what: "買う", note: "人気のおもちゃは品切れになることも。ネットで買うなら届く日を確認" },
  { when: "1週間前", date: "12月18日ごろ", what: "中身を確かめて、かくす", note: "こわれていないか、電池が必要かをチェック" },
  { when: "前日", date: "12月24日", what: "包む・電池を入れておく", note: "電池や充電が必要なものは、すぐ遊べるようにしておく" },
  { when: "当日", date: "12月25日", what: "プレゼントをわたす", note: "あそぶ前に、使い方の注意を一緒に読む" },
];

const saving = [
  { label: "ポイントが貯まる・使える店やサイトで買う", value: 35.3 },
  { label: "セールの時期（ブラックフライデーなど）に買う", value: 29.2 },
  { label: "クーポンや割引券を使う", value: 27.3 },
];

const sources = [
  { name: "バンダイ「バンダイこどもアンケートレポート Vol.264 クリスマスに関する調査」（2026年11月26日）", url: "https://www.bandai.co.jp/press/2026/261126.php" },
  { name: "経済産業省「乳幼児用玩具に対して新しい規制が導入されました」", url: "https://www.meti.go.jp/product_safety/kodomo/gangu_kisei.html" },
  { name: "消費者庁「こども向けの製品に関する新しい制度、『子供PSCマーク』がはじまりました!」（Vol.677）", url: "https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20260123/" },
  { name: "消費者庁「『磁石』や『吸水樹脂ボール』の誤飲に注意!」", url: "https://www.caa.go.jp/policies/policy/consumer_safety/caution/caution_058/" },
  { name: "国民生活センター「ボタン電池の誤飲事故に注意！」（第220号）", url: "https://www.kokusen.go.jp/mimamori/kmj_mailmag/kmj-support220.html" },
  { name: "国民生活センター「坂道や道路でのペダルなし二輪遊具の事故に注意！」", url: "https://www.kokusen.go.jp/news/data/n-20250319_1.html" },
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
function BarList({ items, color = "var(--green)", unit = "%" }: { items: { label: string; value: number }[]; color?: string; unit?: string }) {
  const max = Math.max(...items.map((i) => i.value));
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
            <div className="h-3 rounded-full" style={{ width: `${(i.value / max) * 100}%`, background: color }} />
          </div>
        </li>
      ))}
    </ul>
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

export default function PresentPage() {
  const yen = (n: number) => n.toLocaleString("ja-JP");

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
          height={893}
          priority
          sizes="(min-width: 768px) 736px, 100vw"
          className="w-full h-auto rounded-[22px] mb-8"
          style={{ boxShadow: "var(--shadow)" }}
        />

        <div className="summary-box">
          <p className="text-sm font-semibold mb-3" style={{ color: "var(--text-on)" }}>この記事のポイント</p>
          <ul className="space-y-1.5 text-sm text-zinc-600">
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>2026年のプレゼント予算の平均は{yen(BUDGET_2026)}円。いちばん多いのは「5,000円〜1万円」</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>3歳未満のおもちゃは「子供PSCマーク」か「STマーク」を確認</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>3歳以上は「最近よくしている遊び」から選ぶと外れにくい</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>小学生は本人に聞くのがいちばん確実</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>人気のおもちゃは品切れになることも。2週間前には買っておくと安心</span></li>
          </ul>
        </div>

        <div className="prose-content space-y-10 text-zinc-700 leading-relaxed">
          {/* ===== 予算 ===== */}
          <section>
            <h2 className={`${h2} mt-2`}>みんなの予算はいくら？</h2>
            <p>
              おもちゃメーカーのバンダイが、3〜12歳の子どもがいる親600人に聞いた2026年の調査によると、クリスマスプレゼントの予算の平均は<strong>{yen(BUDGET_2026)}円</strong>でした。前の年より747円上がっていて、3年続けて前の年より高くなっています。
            </p>

            <Figure title="プレゼント予算の平均（子ども1人あたり）" note="出典：バンダイ「クリスマスに関する調査」2026年。2025年の金額は、2026年の発表の「昨年より747円アップ」から計算。">
              <div className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-3">
                {[
                  { y: "2025年", v: BUDGET_2025, c: "#d9cfc2" },
                  { y: "2026年", v: BUDGET_2026, c: "var(--green)" },
                ].map((r) => (
                  <div key={r.y} className="contents" title={`${r.y}：${yen(r.v)}円`}>
                    <span className="text-[13px]">{r.y}</span>
                    <div className="flex items-center gap-2">
                      <div className="h-7 rounded-r-md" style={{ width: `${(r.v / BUDGET_2026) * 75}%`, background: r.c }} />
                      <span className="round font-black tabular-nums text-[15px] shrink-0">{yen(r.v)}円</span>
                    </div>
                  </div>
                ))}
              </div>
            </Figure>

            <p>
              予算でいちばん多かったのは「5,000円以上〜1万円未満」、次が「1万円以上〜2万円未満」です。前の年より予算を増やした家庭は2割をこえていて、物の値段が上がっていても、子どもの希望はかなえてあげたいという親が多いようです。
            </p>

            <Figure title="前の年とくらべて、予算は？" note="出典：バンダイ「クリスマスに関する調査」2026年（n=600）">
              <div className="flex h-8 w-full gap-[2px] rounded-md overflow-hidden" role="img" aria-label="予算を増やした22.2%、変わらない70.7%、減らした6.0%">
                {budgetChange.map((b) => (
                  <div key={b.label} title={`${b.label}：${b.value}%`} style={{ width: `${b.value}%`, background: b.color }} />
                ))}
              </div>
              <ul className="flex flex-wrap gap-x-5 gap-y-1.5 mt-3 text-[13px]">
                {budgetChange.map((b) => (
                  <li key={b.label} className="flex items-center gap-1.5">
                    <span className="inline-block w-3 h-3 rounded-sm" style={{ background: b.color }} aria-hidden="true" />
                    {b.label}
                    <span className="font-bold tabular-nums">{b.value.toFixed(1)}%</span>
                  </li>
                ))}
              </ul>
            </Figure>

            <h3 className={h3}>子どもが欲しいものは「おもちゃ」が1位</h3>
            <p>
              同じ調査で、子どもが欲しいプレゼントをジャンル別に見ると、1位は「おもちゃ」、2位は「ゲーム」でした。おもちゃの中では、ぬいぐるみの人気が上がってきています。
            </p>
            <Figure title="子どもが欲しいクリスマスプレゼント（ジャンル別・上位4つ）" note="出典：バンダイ「クリスマスに関する調査」2026年（n=600、ひとつだけ回答）">
              <BarList items={wants} />
            </Figure>
          </section>

          {/* ===== 早見表 ===== */}
          <section>
            <h2 className={h2}>年齢別・選び方の早見表</h2>
            <p>
              子どもの遊び方は、年齢でぐんと変わります。「今どんな遊びをしているか」に合ったものを選ぶと、長く遊んでもらいやすくなります。成長には個人差があるので、年齢はあくまで目安にしてください。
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
                    <div><dt className="text-xs font-bold text-zinc-500">遊び方の特徴</dt><dd>{a.play}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">選ぶときのコツ</dt><dd>{a.tip}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">おすすめのジャンル</dt><dd className="font-semibold">{a.genre}</dd></div>
                  </dl>
                </li>
              ))}
            </ul>

            <div className="table-scroll mt-5 hidden sm:block">
              <table className="w-full text-sm border-collapse border border-zinc-200 min-w-[640px]">
                <thead>
                  <tr>
                    <th className="text-left p-3 border border-zinc-200 font-semibold w-[110px]">年齢</th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">遊び方の特徴</th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">選ぶときのコツ</th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">おすすめのジャンル</th>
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
                      <td className="p-3 border border-zinc-200 align-top">{a.play}</td>
                      <td className="p-3 border border-zinc-200 align-top">{a.tip}</td>
                      <td className="p-3 border border-zinc-200 align-top">{a.genre}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ===== 選び方チャート ===== */}
          <section>
            <h2 className={h2}>迷ったときの選び方チャート</h2>
            <p>何をあげるか決まらないときは、上から順番にたどってみてください。</p>

            <div className="w-card p-5 md:p-6 mt-5" role="group" aria-label="プレゼントの選び方チャート">
              <div className="c-red c-tag round rounded-2xl px-4 py-3 text-center font-black">Q1. あげる子は何歳？</div>
              <Arrow />
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <div className="rounded-2xl px-4 py-2 text-center text-sm font-bold" style={{ background: "var(--bg-soft)" }}>3歳未満</div>
                  <Arrow />
                  <div className="c-green c-bg rounded-2xl p-4 text-sm">
                    <p className="round font-black c-tx">安全マークがあるものから選ぶ</p>
                    <p className="mt-1.5">子供PSCマークかSTマークを確認して、音・手ざわり・動きを楽しめるおもちゃを。</p>
                  </div>
                </div>
                <div>
                  <div className="rounded-2xl px-4 py-2 text-center text-sm font-bold" style={{ background: "var(--bg-soft)" }}>3歳以上</div>
                  <Arrow />
                  <div className="c-red c-tag round rounded-2xl px-4 py-3 text-center font-black">Q2. 欲しいものは決まってる？</div>
                  <Arrow />
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="c-blue c-bg rounded-2xl p-3">
                      <p className="round font-black c-tx">決まっている</p>
                      <p className="mt-1 text-[13px]">それを第一候補に。予算と対象年齢だけ確認</p>
                    </div>
                    <div className="c-yellow c-bg rounded-2xl p-3">
                      <p className="round font-black c-tx">決まっていない</p>
                      <p className="mt-1 text-[13px]">下のQ3へ</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5" style={{ borderTop: "2px dashed var(--border)" }}>
                <div className="c-red c-tag round rounded-2xl px-4 py-3 text-center font-black">Q3. 最近よくしている遊びは？</div>
                <ul className="grid gap-3 sm:grid-cols-2 mt-4">
                  {playTypes.map((p) => (
                    <li key={p.q} className="c-yellow c-bg rounded-2xl p-3 flex items-center gap-3">
                      <span className="text-2xl leading-none" aria-hidden="true">{p.icon}</span>
                      <div className="text-sm">
                        <p className="text-[13px]">{p.q}</p>
                        <p className="round font-black">→ {p.a}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-5">
              バンダイの調査でも、プレゼントを決めた理由のトップは「子どもの欲しがる度合いを見て」（40.7%）でした。欲しいものを知る方法は「本人に直接聞いた」（48.7%）がいちばん多く、次が「ふだんの会話から考えた」（29.4%）です。
            </p>
          </section>

          {/* ===== 安全 ===== */}
          <section>
            <h2 className={h2}>安全チェック（とくに3歳未満）</h2>
            <p>
              2025年12月25日から、3歳未満向けのおもちゃには国のルールで「子供PSCマーク」が必要になりました。お店やネットで選ぶときに見ておきたい2つのマークをくらべてみます。
            </p>

            <div className="table-scroll mt-5">
              <table className="w-full text-sm border-collapse border border-zinc-200 min-w-[560px]">
                <thead>
                  <tr>
                    <th className="text-left p-3 border border-zinc-200 font-semibold w-[110px]"></th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">子供PSCマーク</th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">STマーク</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row" className="text-left p-3 border border-zinc-200 font-semibold">だれの印？</th>
                    <td className="p-3 border border-zinc-200">国（法律で決まった印）</td>
                    <td className="p-3 border border-zinc-200">日本玩具協会（おもちゃメーカーなどの団体）</td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-left p-3 border border-zinc-200 font-semibold">どんなもの？</th>
                    <td className="p-3 border border-zinc-200">3歳未満向けのおもちゃ</td>
                    <td className="p-3 border border-zinc-200">子ども向けのおもちゃ</td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-left p-3 border border-zinc-200 font-semibold">何がわかる？</th>
                    <td className="p-3 border border-zinc-200">国の安全の基準に合っていて、対象年齢や使うときの注意が書かれている</td>
                    <td className="p-3 border border-zinc-200">外の検査機関で、安全の基準に合うか検査を受けて合格している</td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-left p-3 border border-zinc-200 font-semibold">注意点</th>
                    <td className="p-3 border border-zinc-200">2025年12月25日より前に作られた品は、マークがなくても売られていることがある</td>
                    <td className="p-3 border border-zinc-200">PSCマークがない3歳未満向けの品は、STマークを目安に</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className={h3}>買う前・わたす前のチェックリスト</h3>
            <ul className="space-y-3">
              {[
                { t: "対象年齢を守る", d: "パッケージの対象年齢を確認。上の子のおもちゃに小さな部品があるときは、下の子が飲みこまないように気をつけましょう。" },
                { t: "口に入る大きさではないか", d: "消費者庁によると、3歳児の口の大きさは約4cm。トイレットペーパーの芯を通るくらいのものは、口に入ると考えておくと安心です。" },
                { t: "ボタン電池のふたが簡単に開かないか", d: "飲みこむと体の中を傷つけるおそれがあります。ネジでとめるなど、電池のふたが簡単に開かないものを選びましょう。" },
                { t: "磁石や、水でふくらむボールがないか", d: "飲みこんで手術が必要になった事故も起きています。小さな子の手が届くところに置かないで。" },
                { t: "キックバイクは使う場所を決めておく", d: "ペダルのない二輪のおもちゃは、坂道や道路で使わないこと。ヘルメットをかぶり、大人がそばで見守りましょう。" },
              ].map((c) => (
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
            <h2 className={h2}>いつ買う？準備のスケジュール</h2>
            <p>
              人気のおもちゃは、12月に入ると品切れになることもあります。12月25日から逆算した、あわてないための目安です。
            </p>
            <ol className="relative mt-6 ml-3 pl-6 space-y-5" style={{ borderLeft: "3px solid var(--green-soft)" }}>
              {timeline.map((t, i) => (
                <li key={t.when} className="relative">
                  <span
                    className="absolute -left-[35px] top-0.5 grid place-items-center w-5 h-5 rounded-full text-[10px] font-black text-white"
                    style={{ background: i === timeline.length - 1 ? "var(--accent)" : "var(--green)" }}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <p className="round font-black text-zinc-800">
                    {t.when}
                    <span className="text-xs font-bold ml-2 text-zinc-500">{t.date}</span>
                  </p>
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
                  Q. きょうだいでプレゼントの値段に差があってもいい？
                  <span className="c-red c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                </summary>
                <p className="text-sm mt-3">
                  年齢によって欲しいものの値段は変わるので、差が出るのはよくあることです。気になるときは、包みの数や大きさをそろえる、手紙をそえるなど、「見た目」をそろえる工夫をする家庭もあります。
                </p>
              </details>

              <details className="w-card p-4 group">
                <summary className="font-bold text-zinc-800 cursor-pointer list-none flex justify-between gap-3">
                  Q. 欲しいものが予算より高いときは？
                  <span className="c-red c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                </summary>
                <div className="text-sm mt-3">
                  <p>祖父母と一緒に贈る、誕生日と分けて考える、という方法があります。買い方を工夫している親も多く、調査では次のような答えが上位でした。</p>
                  <div className="mt-4">
                    <BarList items={saving} color="var(--blue)" />
                  </div>
                  <p className="text-xs mt-3 text-zinc-500">出典：バンダイ「クリスマスに関する調査」2026年（n=600、複数回答）</p>
                </div>
              </details>

              <details className="w-card p-4 group">
                <summary className="font-bold text-zinc-800 cursor-pointer list-none flex justify-between gap-3">
                  Q. 「サンタさんから」と「親から」、2つ用意するもの？
                  <span className="c-red c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                </summary>
                <p className="text-sm mt-3">
                  決まりはなく、家庭それぞれです。サンタさんからは1つだけにして、親からは本や服など毎日使うものにする家庭もあります。きょうだいや祖父母とのバランスも見ながら決めると安心です。
                </p>
              </details>

              <details className="w-card p-4 group">
                <summary className="font-bold text-zinc-800 cursor-pointer list-none flex justify-between gap-3">
                  Q. プレゼント選びにAIを使ってもいい？
                  <span className="c-red c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                </summary>
                <p className="text-sm mt-3">
                  2026年の調査では、プレゼント選びにAIを使った親は23.5%で、約4人に1人でした。値段の相場や、子どもが好きなものを調べるのに使われています。ただ、最後は子どもの声をいちばん大事にして決める親が多いようです。
                </p>
              </details>
            </div>
          </section>

          {/* ===== まとめ ===== */}
          <section>
            <h2 className={h2}>まとめ</h2>
            <p>
              プレゼント選びで迷ったら、「今どんな遊びをしているか」を見るのがいちばんの近道です。3歳未満なら安全マークを、小学生なら本人の希望を先に確かめましょう。人気のものは早めに用意しておくと、当日をゆったり迎えられます。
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
              年齢ごとの遊び方やおすすめのジャンルは一般的な目安です。対象年齢や使い方は、かならず商品の表示を確認してください。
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
