import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { getArticle } from "@/content/articles";

const article = getArticle("eisei")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  openGraph: {
    title: `${article.title} | ${site.name}`,
    description: article.description,
    url: `${site.url}/gyouji/valentine/guide/eisei/`,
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

const SOURCE_NORO =
  "出典：厚生労働省「ノロウイルスに関するQ&A」（令和7年の食中毒発生状況。総患者数24,727名のうち、ノロウイルスは18,566名）。";
const SOURCE_HAND =
  "出典：厚生労働省・経済産業省・消費者庁のチラシ「身のまわりを清潔にしましょう。」（森功次他：感染症学雑誌、80:496-500,2006 から作成）。手洗いなしを約100万個としたときの残りの数です。";

const NORO = "var(--accent)";
const OTHER = "var(--green)";

const noro = { value: 18566, pct: 75.1 };
const other = { value: 24727 - 18566, pct: 24.9 };

// 手洗いでウイルスはどこまで減るか（約100万個から）
const handSteps = [
  { label: "手洗いなし", count: "約100万個", pct: "", dots: 100 },
  { label: "石けんで10秒もみ洗い＋流水で15秒すすぐ（1回）", count: "数百個", pct: "約0.01%", dots: 6 },
  { label: "同じ手洗いを2回くり返す", count: "数個", pct: "約0.0001%", dots: 1 },
];

// チョコの種類別 保存の早見表
const kinds = [
  {
    kind: "型で固めたチョコ",
    sub: "溶かして固める・トッピング",
    icon: "🍫",
    color: "red",
    place: "15〜18℃くらいの涼しい場所が理想。市販の板チョコは「28℃以下」と書かれていることが多い",
    care: "温度の変化や結露で、表面が白っぽくなる（ブルーム）。暖房や日の当たる場所はさける",
    give: "冷蔵庫に入れたときは、袋に入れたまま15〜30分かけて室温にもどしてから包む",
  },
  {
    kind: "生チョコ・トリュフ",
    sub: "生クリーム入り",
    icon: "🧁",
    color: "purple",
    place: "冷蔵庫へ。家庭の冷蔵庫は10℃以下に保つのが目安",
    care: "水分が多く、カビが生えることがある。市販品でも賞味期限は当日〜数日と短いものがほとんど",
    give: "渡す前日か当日に作る。「冷蔵庫に入れて、早めに食べてね」とひとこと添える",
  },
  {
    kind: "チョコの焼き菓子",
    sub: "ブラウニー・クッキーなど",
    icon: "🍪",
    color: "yellow",
    place: "よく冷ましてから包む。暖かい部屋に長く置かない",
    care: "盛りつけ・包む作業は、洗った手と清潔な道具で",
    give: "保冷が必要かどうか、渡す相手の家までの時間も考えて",
  },
];

const checklist = [
  { t: "作る前は、石けんで手を洗う（2回洗うとさらに安心）", d: "石けんで10秒もみ洗いして流水で15秒すすぐと、ウイルスは約100万個から数百個に。2回くり返すと数個まで減ります。" },
  { t: "爪は短く、指輪や時計は外しておく", d: "厚生労働省の手洗いポスターでも、手洗いの前にすることとして呼びかけています。指先・爪の間・手首も忘れずに。" },
  { t: "手に切り傷がある人は、チョコに直接さわらない", d: "東京都は、手指に切り傷や化膿したところがある人は、食品に直接ふれたり調理をしたりしないよう呼びかけています。" },
  { t: "おなかの調子が悪い日は、作るのをお休みする", d: "おう吐や下痢があるときは、家族も含めて無理に作らず、日をずらしましょう（編集部）。" },
  { t: "タオル・ふきんは清潔なものに交換する", d: "厚生労働省「家庭でできる食中毒予防の6つのポイント」のひとつです。ボウルやヘラも洗ってから使います。" },
  { t: "味見のスプーンは、使うたびに分ける", d: "なめたスプーンをチョコにもどさないように、味見用のスプーンを何本か用意しておくと安心です（編集部）。" },
  { t: "できたら長い時間、室温に置かない", d: "生チョコは冷蔵庫へ。家庭の冷蔵庫は10℃以下に保つのが目安です。" },
];

const timeline = [
  { when: "1週間前", what: "作るもの・渡す相手を決める", note: "園や学校で、お菓子の交換をしてよいか確かめる。材料とラッピング、味見用のスプーンもそろえる" },
  { when: "2〜3日前", what: "型で固めるチョコを作る", note: "日持ちの短い生チョコは、まだ作らない" },
  { when: "前日", what: "生チョコ・トリュフを作る", note: "できたらすぐ冷蔵庫へ。材料メモのカードもこのとき書く" },
  { when: "2月14日（日）", what: "渡す", note: "生チョコは「冷蔵庫に入れて、早めに食べてね」とひとこと" },
];

const sources = [
  { name: "厚生労働省「ノロウイルスに関するQ&A」", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/shokuhin/syokuchu/kanren/yobou/040204-1.html" },
  { name: "厚生労働省・経済産業省・消費者庁 チラシ「身のまわりを清潔にしましょう。」（手洗いによる残存ウイルス）", url: "https://www.mhlw.go.jp/content/000645543.pdf" },
  { name: "首相官邸・厚生労働省 ポスター「手洗い」（正しい手の洗い方）", url: "https://www.mhlw.go.jp/content/10900000/000593494.pdf" },
  { name: "厚生労働省「家庭でできる食中毒予防の6つのポイント」", url: "https://www.mhlw.go.jp/topics/syokuchu/dl/point0709.pdf" },
  { name: "東京都保健医療局「食品衛生の窓」黄色ブドウ球菌", url: "https://www.hokeniryo1.metro.tokyo.lg.jp/shokuhin/micro/oushoku.html" },
  { name: "明治 Hello, Chocolate「チョコレートの正しい保存方法は？冷蔵庫保管する際のポイントを解説」", url: "https://www.meiji.co.jp/hello-chocolate/column/34/" },
  { name: "明治 Hello, Chocolate「チョコレートの賞味期限はどれくらい？種類で異なる理由と保存方法を紹介」", url: "https://www.meiji.co.jp/hello-chocolate/column/210/" },
  { name: "明治 Hello, Chocolate「チョコレートが白くなる？ブルーム現象の原因や防ぐ方法、おいしい再利用法まで」", url: "https://www.meiji.co.jp/hello-chocolate/column/106/" },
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

export default function EiseiPage() {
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
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>ノロウイルスは<strong>11月ごろから増え、12〜1月がピーク</strong>。バレンタインのころも、まだ気をつけたい季節</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>石けんで10秒もみ洗い＋流水15秒で、手のウイルスは<strong>約100万個から数百個</strong>に。2回くり返すと数個まで減る</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>型で固めたチョコは<strong>涼しい場所</strong>、生クリーム入りの生チョコは<strong>冷蔵庫</strong>で。生チョコは前日か当日に作る</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>手に切り傷がある人は、チョコに直接さわる作業をしない</span></li>
          </ul>
        </div>

        <div className="prose-content space-y-10 text-zinc-700 leading-relaxed">
          {/* ===== 結論 ===== */}
          <section>
            <h2 className={`${h2} mt-2`}>手作りチョコは「手」と「温度」に気をつければ安心</h2>
            <p>
              手作りチョコは、火を通さずに溶かして固めるだけのものも多く、作る人の<strong>手</strong>がそのまま食べる人の口に届きます。また、チョコは温度に弱く、生クリームを使う生チョコは日持ちが短いお菓子です。
            </p>
            <p className="mt-3">
              むずかしいことはありません。<strong>作る前の手洗い</strong>と、<strong>種類に合った保存</strong>の2つをおさえれば、友だちにも安心して渡せます。この記事では、その2つを図と早見表でまとめました。
            </p>
          </section>

          {/* ===== グラフ ===== */}
          <section>
            <h2 className={h2}>冬はノロウイルスの季節。食中毒の患者さんの4人に3人</h2>
            <p>
              厚生労働省によると、ノロウイルスは<strong>11月くらいから発生が増えはじめ、12〜翌年1月がピーク</strong>になる傾向があります。2月のバレンタインのころも、まだ流行が続く季節です。
            </p>
            <Figure title="2025年（令和7年）の食中毒の患者数（人）" note={SOURCE_NORO}>
              <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs mb-4" aria-label="凡例">
                <li className="flex items-center gap-1.5">
                  <span className="inline-block w-3 h-3 rounded-sm" style={{ background: NORO }} aria-hidden="true" />
                  ノロウイルス
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="inline-block w-3 h-3 rounded-sm" style={{ background: OTHER }} aria-hidden="true" />
                  それ以外の原因
                </li>
              </ul>
              <div
                className="flex h-8 rounded-full overflow-hidden gap-[2px]"
                style={{ background: "var(--surface, #fff)" }}
                role="img"
                aria-label="食中毒の患者数24,727名のうち、ノロウイルスは18,566名（75.1%）、それ以外は6,161名（24.9%）"
              >
                <div style={{ width: `${noro.pct}%`, background: NORO }} title={`ノロウイルス：${noro.value.toLocaleString()}人（${noro.pct}%）`} />
                <div style={{ width: `${other.pct}%`, background: OTHER }} title={`それ以外の原因：${other.value.toLocaleString()}人（${other.pct}%）`} />
              </div>
              <div className="flex justify-between gap-3 text-sm mt-3">
                <span>
                  ノロウイルス<br />
                  <strong className="text-zinc-800 tabular-nums">{noro.value.toLocaleString()}人（{noro.pct}%）</strong>
                </span>
                <span className="text-right">
                  それ以外<br />
                  <strong className="text-zinc-800 tabular-nums">{other.value.toLocaleString()}人（{other.pct}%）</strong>
                </span>
              </div>
            </Figure>
            <p>
              2025年の食中毒の患者さん24,727人のうち、<strong>18,566人（75.1%）がノロウイルス</strong>によるものでした。厚生労働省は、手洗いを「手指に付着しているノロウイルスを減らす最も有効な方法」としています。
            </p>
          </section>

          {/* ===== 手洗いの図 ===== */}
          <section>
            <h2 className={h2}>手洗いで、ウイルスはどこまで減る？</h2>
            <p>
              国のチラシでは、石けんやハンドソープを使った手洗いで、手に残るウイルスがどれだけ減るかが紹介されています。ていねいに洗えば、<strong>さらにアルコール消毒液を使う必要はない</strong>とされています。
            </p>
            <Figure title="手洗いのしかたと、手に残るウイルスの数" note={SOURCE_HAND}>
              <ol className="space-y-4">
                {handSteps.map((s, i) => (
                  <li key={s.label}>
                    <div className="flex justify-between gap-3 text-sm mb-1.5">
                      <span>
                        <span className="round font-black mr-1.5" aria-hidden="true">{i + 1}</span>
                        {s.label}
                      </span>
                      <span className="font-bold tabular-nums text-zinc-800 shrink-0 text-right">
                        {s.count}
                        {s.pct && <span className="block text-xs font-normal text-zinc-500">{s.pct}</span>}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-[3px]" role="img" aria-label={`${s.label}：${s.count}${s.pct ? `（${s.pct}）` : ""}`}>
                      {Array.from({ length: s.dots }).map((_, j) => (
                        <span key={j} className="inline-block w-2 h-2 rounded-full" style={{ background: i === 0 ? NORO : OTHER }} />
                      ))}
                    </div>
                  </li>
                ))}
              </ol>
              <p className="text-xs mt-4 text-zinc-500">
                点の数は、減り方の大きさをイメージするための絵です（実際の数の比ではありません）。
              </p>
            </Figure>

            <h3 className={h3}>子どもと一緒にできる 手洗いの6ステップ</h3>
            <ol className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-3">
              {["手のひらをこする", "手の甲をのばすように", "指先・爪の間", "指の間", "親指をねじり洗い", "手首も忘れずに"].map((t, i) => (
                <li key={t} className="w-card p-3 text-sm flex gap-2 items-start">
                  <span className="c-green c-tag grid place-items-center w-6 h-6 rounded-full text-xs font-black shrink-0" aria-hidden="true">{i + 1}</span>
                  <span className="font-semibold">{t}</span>
                </li>
              ))}
            </ol>
            <p className="text-xs mt-3 text-zinc-500">首相官邸・厚生労働省のポスター「手洗い」の正しい手の洗い方より。洗い終わったら、清潔なタオルやペーパータオルでよくふきます。</p>
          </section>

          {/* ===== 早見表 ===== */}
          <section>
            <h2 className={h2}>チョコの種類別 保存と渡し方の早見表</h2>
            <p>
              同じ手作りチョコでも、生クリームを入れるかどうかで日持ちや置き場所が変わります。作るものに合わせて確かめましょう。
            </p>

            {/* スマホではカード、タブレット以上では表 */}
            <ul className="sm:hidden mt-5 space-y-3">
              {kinds.map((k) => (
                <li key={k.kind} className={`c-${k.color} w-card overflow-hidden`}>
                  <p className="c-tag round font-black px-4 py-2.5 flex items-center gap-2">
                    <span aria-hidden="true">{k.icon}</span>
                    {k.kind}
                    <span className="text-xs font-bold opacity-80">（{k.sub}）</span>
                  </p>
                  <dl className="px-4 py-3 text-sm space-y-2">
                    <div><dt className="text-xs font-bold text-zinc-500">置き場所</dt><dd className="font-semibold">{k.place}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">気をつけること</dt><dd>{k.care}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">渡すときのコツ</dt><dd>{k.give}</dd></div>
                  </dl>
                </li>
              ))}
            </ul>

            <div className="table-scroll mt-5 hidden sm:block">
              <table className="w-full text-sm border-collapse border border-zinc-200 min-w-[600px]">
                <thead>
                  <tr>
                    <th className="text-left p-3 border border-zinc-200 font-semibold w-[130px]">種類</th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">置き場所</th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">気をつけること</th>
                    <th className="text-left p-3 border border-zinc-200 font-semibold">渡すときのコツ</th>
                  </tr>
                </thead>
                <tbody>
                  {kinds.map((k) => (
                    <tr key={k.kind}>
                      <th scope="row" className={`c-${k.color} text-left p-3 border border-zinc-200 align-top`}>
                        <span className="round c-tag inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[13px] font-bold whitespace-nowrap">
                          <span aria-hidden="true">{k.icon}</span>
                          {k.kind}
                        </span>
                        <span className="block text-xs font-normal text-zinc-500 mt-1.5">{k.sub}</span>
                      </th>
                      <td className="p-3 border border-zinc-200 align-top font-semibold">{k.place}</td>
                      <td className="p-3 border border-zinc-200 align-top">{k.care}</td>
                      <td className="p-3 border border-zinc-200 align-top">{k.give}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              温度や日持ちは、明治「Hello, Chocolate」と厚生労働省「家庭でできる食中毒予防の6つのポイント」（冷蔵庫は10℃以下）によります。手作りのお菓子の日持ちに国の決まった目安はないため、渡し方のコツは編集部による目安です。
            </p>

            <h3 className={h3}>冷蔵庫に入れるときは「結露」に注意</h3>
            <p>
              冷蔵庫の中は3〜6℃前後。冷えたチョコを急に暖かい部屋に出すと、表面に水滴がついて白っぽくなることがあります。明治は、アルミ箔の上からキッチンペーパーで包み、ファスナー付きの袋に入れておく方法を紹介しています。
            </p>
          </section>

          {/* ===== チェックリスト ===== */}
          <section>
            <h2 className={h2}>親子で手作りする前の 衛生チェックリスト</h2>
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
            <p className="mt-4">
              手には、黄色ブドウ球菌という食中毒の原因になる菌がいることがあります。東京都によると、この菌が出す毒素は<strong>100℃で20分加熱しても分解されません</strong>。あとから温め直しても安心とは言えないので、「作る前に手を清潔にする」ことがいちばんの対策です。トリュフを丸めるときは、ラップごしに丸めると手が直接ふれません。
            </p>
          </section>

          {/* ===== スケジュール ===== */}
          <section>
            <h2 className={h2}>作る日から渡す日までの段取り</h2>
            <p>2027年のバレンタインは2月14日（日）。日持ちの短いものほど、渡す日に近づけて作ります。</p>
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
              友チョコに添える材料メモや、子どものチョコのカフェインの目安は、
              <Link href="/gyouji/valentine/guide/choco/" className="underline underline-offset-2 hover:opacity-80">
                子どものチョコ、カフェインはどのくらい？
              </Link>
              の記事にまとめています。
            </p>
          </section>

          {/* ===== FAQ ===== */}
          <section>
            <h2 className={h2}>よくある質問</h2>
            <div className="space-y-3">
              <details className="w-card p-4 group">
                <summary className="font-bold text-zinc-800 cursor-pointer list-none flex justify-between gap-3">
                  Q. 手洗いのあと、アルコール消毒もしたほうがいい？
                  <span className="c-red c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                </summary>
                <p className="text-sm mt-3">
                  国のチラシでは、石けんやハンドソープでていねいに手を洗えば十分にウイルスを除去でき、さらにアルコール消毒液を使う必要はないとしています。厚生労働省のQ&Aでは、石けんそのものにノロウイルスをこわす力はないものの、手からはがれやすくする効果があると説明しています。
                </p>
              </details>

              <details className="w-card p-4 group">
                <summary className="font-bold text-zinc-800 cursor-pointer list-none flex justify-between gap-3">
                  Q. チョコの表面が白っぽくなったのはなぜ？
                  <span className="c-red c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                </summary>
                <p className="text-sm mt-3">
                  「ブルーム」と呼ばれる現象です。明治によると、温度が高くなってココアバターがとけたあと冷えて固まったときや、結露でついた水に砂糖がとけて固まったときに起こります。渡す前に白くなってしまったら、おうちで食べる分にして、渡す分は作り直すと気持ちよく渡せます。
                </p>
              </details>

              <details className="w-card p-4 group">
                <summary className="font-bold text-zinc-800 cursor-pointer list-none flex justify-between gap-3">
                  Q. 生チョコは何日くらい持つ？
                  <span className="c-red c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                </summary>
                <p className="text-sm mt-3">
                  手作りの生チョコの日持ちに、国の決まった目安はありません。明治は、市販の生チョコでも賞味期限が当日から数日と短いものがほとんどだと伝えています。手作りなら、渡す前日か当日に作り、冷蔵庫に入れて早めに食べてもらうのが安心です。
                </p>
              </details>

              <details className="w-card p-4 group">
                <summary className="font-bold text-zinc-800 cursor-pointer list-none flex justify-between gap-3">
                  Q. 子どもが鼻をかんだり、顔をさわったりしたら？
                  <span className="c-red c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                </summary>
                <p className="text-sm mt-3">
                  東京都によると、黄色ブドウ球菌は健康な人でも、のどや鼻の中などから高い割合で見つかります。作っている途中で鼻をかんだり顔をさわったりしたら、もう一度手を洗ってから作業にもどりましょう。
                </p>
              </details>
            </div>
          </section>

          {/* ===== まとめ ===== */}
          <section>
            <h2 className={h2}>まとめ</h2>
            <p>
              バレンタインのころは、まだノロウイルスに気をつけたい季節です。作る前は石けんでていねいに手を洗い、手に切り傷がある人はチョコに直接さわらないように。型で固めたチョコは涼しい場所、生チョコは冷蔵庫で、渡す日に近づけて作れば、友だちにも安心して手作りチョコを渡せます。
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
              この記事は、家庭でのお菓子作りについての一般的な情報です。体調のことで心配なときは、かかりつけの医師に相談してください。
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
