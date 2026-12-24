import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { getArticle } from "@/content/articles";

const article = getArticle("kisei")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  openGraph: {
    title: `${article.title} | ${site.name}`,
    description: article.description,
    url: `${site.url}/gyouji/shogatsu/guide/kisei/`,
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

const SOURCE_JAM =
  "出典：NEXCO東日本・中日本・西日本、JB本四高速、日本道路交通情報センター「年末年始期間の高速道路における渋滞予測について【全国版】」（2026年12月1日発表）。";
const SOURCE_SEAT =
  "出典：警察庁・日本自動車連盟（JAF）「チャイルドシート使用状況全国調査」（2026年5月実施）。";

// 10km以上の渋滞の予測回数（日ごと・全国）
const jams = [
  { date: "12/25", day: "金", down: 10, up: 24 },
  { date: "12/26", day: "土", down: 11, up: 5 },
  { date: "12/27", day: "日", down: 11, up: 5 },
  { date: "12/28", day: "月", down: 9, up: 10 },
  { date: "12/29", day: "火", down: 8, up: 9 },
  { date: "12/30", day: "水", down: 14, up: 8 },
  { date: "12/31", day: "木", down: 2, up: 0 },
  { date: "1/1", day: "金・祝", down: 2, up: 4 },
  { date: "1/2", day: "土", down: 19, up: 45 },
  { date: "1/3", day: "日", down: 8, up: 39 },
  { date: "1/4", day: "月", down: 0, up: 5 },
];
const JAM_MAX = 45;

// 時間をずらしたときの所要時間（予測）
const shifts = [
  { road: "東名・下り", when: "12月30日（水）", section: "東京IC → 綾瀬スマートIC", peak: "9〜14時", peakTime: "約1時間", off: "6時より前か、18時以降", offTime: "約15分" },
  { road: "関越道・下り", when: "12月30日（水）", section: "大泉JCT → 東松山IC", peak: "8〜10時", peakTime: "約1時間", off: "5時より前か、13時以降", offTime: "約25分" },
  { road: "名神・上り", when: "1月2日（土）", section: "高槻JCT → 大津IC", peak: "11〜19時", peakTime: "約1時間40分", off: "9時より前か、21時以降", offTime: "約20分" },
  { road: "関越道・上り", when: "1月2日（土）", section: "藤岡JCT → 鶴ヶ島IC", peak: "18〜20時", peakTime: "約1時間30分", off: "14時より前か、翌0時以降", offTime: "約30分" },
];

// 年齢別の早見表（公的な情報をもとに編集部がまとめた目安）
const ages = [
  { name: "0歳", icon: "🍼", color: "red", seat: "乳児用シート。寝ていても抱っこにかえない", rest: "授乳とおむつ替えに合わせて、早めに", play: "音の出る布おもちゃ、いつもの歌", pack: "おむつ・着がえ・ミルクを多めに" },
  { name: "1〜2歳", icon: "🧸", color: "yellow", seat: "体に合ったシート。ベルトから腕がぬけていないか見る", rest: "ぐずる前に外へ。少し歩かせる", play: "シールブック、窓の外の「はたらく車」さがし", pack: "こぼれにくいマグ、食べなれたおやつ" },
  { name: "3〜5歳", icon: "🚗", color: "green", seat: "6歳になるまでは法律で使う決まり。5歳も忘れずに", rest: "「出てない」と言っても、休憩のたびにトイレへ", play: "しりとり、なぞなぞ、歌のクイズ", pack: "着がえ1組、携帯トイレ、ビニール袋" },
  { name: "小学生", icon: "🎒", color: "blue", seat: "ベルトが首やおなかにかかる子は、学童用シートを", rest: "トイレと、体をのばす時間をいっしょに", play: "音声のお話、ナンバープレートの地名さがし", pack: "酔いやすい子は袋とタオルを手元に" },
];

// 年齢別のチャイルドシート使用率
const usage = [
  { label: "1歳未満", value: 94.8 },
  { label: "1〜4歳", value: 86.9 },
  { label: "5歳", value: 65.7 },
];

// 正しく座れていた割合
const seated = [
  { label: "乳児用シート", ok: 59.0, ng: 41.0 },
  { label: "幼児用シート", ok: 52.2, ng: 47.8 },
  { label: "学童用シート", ok: 65.0, ng: 35.0 },
];

const coatSteps = [
  { t: "上着をぬがせる", d: "ダウンやもこもこの上着は、乗る前にぬいで。車の中を先に暖めておくとスムーズです。", icon: "🧥" },
  { t: "ベルトを体にぴったり", d: "肩と腰のベルトのねじれを直し、体にそわせてしめます。", icon: "🔒" },
  { t: "上から毛布や上着をかける", d: "ベルトの「外側」にかければ、あたたかく、暑くなったらすぐ外せます。", icon: "🧣" },
];

const checklist = [
  { t: "チャイルドシートがぐらつかないか", d: "取りつけのまちがいで一番多いのは「腰ベルトのしめつけ不足」。シートに体重をかけて沈ませながら、しっかり固定します。" },
  { t: "携帯トイレを、手がとどく場所に", d: "渋滞中はすぐに止まれません。荷物の奥ではなく、座席のそばへ。大人の分もあると安心です。" },
  { t: "飲み物とおやつ", d: "のどにつまりやすい、かたい豆やナッツ、あめはさけて。走っている間より、休憩中に食べるほうが落ち着きます。" },
  { t: "着がえと袋は、1セットずつ小分けに", d: "着がえ・タオル・ビニール袋をひとまとめに。車酔いやおもらしのときに、さっと出せます。" },
  { t: "雪の地域へ行くなら、冬の備えも", d: "スコップ、手袋、毛布、防寒着、水、食べ物、スマホの充電器。冬用タイヤの準備と、出発前の道路情報の確認も。" },
  { t: "母子健康手帳・保険の資格がわかるもの・お薬手帳", d: "帰省先で急に具合が悪くなったときのために。マイナ保険証や受給者証など、ふだん病院で使うものを。" },
];

const schedule = [
  { when: "出発の2〜3日前", what: "渋滞予測を見て、出る時間を決める", note: "NEXCO各社のサイトで、通る道の予測を確認。止まるサービスエリアも2つほど候補を" },
  { when: "前の日", what: "荷物をつんで、シートを点検。早めに寝る", note: "運転する人も子どもも、ねぶそくは大敵。車酔いの予防にもなります" },
  { when: "出発の1時間前", what: "軽く食べて、トイレへ", note: "空腹も食べすぎも車酔いのもと。酔い止めを使うなら、年齢と飲む時間を箱で確認" },
  { when: "走りはじめたら", what: "2時間たつ前に、1回目の休憩", note: "渋滞に入る前のサービスエリアで、早めにトイレをすませておくと気持ちが楽です" },
  { when: "着いたら", what: "まず体を動かして、水分をとる", note: "「がんばって乗れたね」のひとことも。帰りの日の渋滞予測も見ておきましょう" },
];

const faqs = [
  {
    q: "渋滞で止まっている間なら、抱っこや授乳をしてもいい？",
    a: "渋滞中は、急に動いたり、後ろから追突されたりすることがあります。シートからおろすのは、サービスエリアやパーキングエリアに止まってからにしましょう。授乳の時間が近いときは、おなかがすく前に早めの休憩を。",
  },
  {
    q: "夜中に出発して、寝ている間に移動するのはあり？",
    a: "渋滞をさけやすく、子どもが寝てくれることも多い方法です。ただし、運転する人のねむけが心配。昼のうちに寝ておく、運転を交代できる人がいる、という日だけにするのがおすすめです。ねむくなったら、サービスエリアなどに止まって20分ほど仮眠を。",
  },
  {
    q: "6歳になったら、チャイルドシートはもういらない？",
    a: "法律で使う決まりがあるのは6歳未満です。ただ、警察庁は6歳以上でも、体格の都合でシートベルトをきちんと着けられない子には使うようすすめています。JAFの目安は身長150cm未満。ベルトが首やおなかにかかるなら、まだ必要なサインです。",
  },
  {
    q: "車酔いしてしまったら、どうする？",
    a: "JAFは「降りて休むのが一番」と案内しています。近くのサービスエリアなどに止まり、服をゆるめて、すずしい場所で休ませましょう。においのこもりをへらすため、ふだんからこまめな換気もおすすめです。",
  },
  {
    q: "寝ている子を車に残して、トイレに行ってもいい？",
    a: "少しの間でも、子どもだけを車に残すのはさけましょう。大人が2人いれば交代で。1人のときは、いっしょに連れていきます。",
  },
];

const sources = [
  { name: "NEXCO東日本ほか「年末年始期間の高速道路における渋滞予測について【全国版】」（2026年12月1日）", url: "https://www.e-nexco.co.jp/pressroom/head_office/2026/1201/00016899.html" },
  { name: "警察庁「子供を守るチャイルドシート」", url: "https://www.npa.go.jp/bureau/traffic/anzen/childseat.html" },
  { name: "警察庁・JAF「チャイルドシート使用状況全国調査」（2026年）", url: "https://www.npa.go.jp/bureau/traffic/anzen/img/childseat/CSR_2026.pdf" },
  { name: "JAF「チャイルドシートの使用率は過去最高の84.0％」（2026年9月15日）", url: "https://jaf.or.jp/common/news/2026/20260915-001" },
  { name: "JAF「高速道路での居眠り運転を防止するための対策とは？」", url: "https://jaf.or.jp/common/kuruma-qa/category-drive/subcategory-technique/faq114" },
  { name: "NEXCO東日本 ドラぷら「STOP!! 居眠り運転」", url: "https://www.driveplaza.com/safetydrive/base/stop_sleep.html" },
  { name: "JAF「同乗者の乗り物酔いを防ぐには?」", url: "https://jaf.or.jp/common/kuruma-qa/category-trouble/subcategory-prevention/faq244" },
  { name: "JAF Mate Online「医師が解説。車酔いの原因と酔いやすい人の特徴とは？」（2025年7月17日）", url: "https://jafmate.jp/drive/sp_20250717.html" },
  { name: "JAF Mate Online（冬の立ち往生への備え、2026年1月2日）", url: "https://jafmate.jp/safety/sp_20260102_1198446.html" },
  { name: "マキシコシ「冬のチャイルドシートの着用方法！」（2021年11月27日）", url: "https://www.maxicosi.jp/blog/winter-crs/" },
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

function Legend({ items }: { items: { label: string; color: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[13px] mb-4">
      {items.map((i) => (
        <li key={i.label} className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm" style={{ background: i.color }} aria-hidden="true" />
          {i.label}
        </li>
      ))}
    </ul>
  );
}

/** 渋滞の回数の横棒1本（右に数字） */
function JamBar({ value, color, label }: { value: number; color: string; label: string }) {
  return (
    <div className="flex items-center gap-2" title={`${label}：${value}回`}>
      <span className="sr-only">{label}</span>
      <div className="flex-1">
        <div className="h-2.5 rounded-r" style={{ width: `${(value / JAM_MAX) * 100}%`, background: color }} />
      </div>
      <span className="w-9 text-right text-xs font-bold tabular-nums shrink-0">{value}回</span>
    </div>
  );
}

const h2 = "text-xl font-bold text-zinc-800 mb-4";
const th = "text-left p-3 border border-zinc-200 font-semibold";
const td = "p-3 border border-zinc-200 align-top";

export default function KiseiPage() {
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
          height={900}
          priority
          sizes="(min-width: 768px) 736px, 100vw"
          className="w-full h-auto rounded-[22px] mb-8"
          style={{ boxShadow: "var(--shadow)" }}
        />

        <div className="summary-box">
          <p className="text-sm font-semibold mb-3" style={{ color: "var(--text-on)" }}>この記事のポイント</p>
          <ul className="space-y-1.5 text-sm text-zinc-600">
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>渋滞が多い予測なのは、<strong>下りが12月30日と1月2日、上りが12月25日と1月2日・3日</strong></span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>休憩は<strong>2時間に1回以上</strong>が目安。子どもに合わせて、もっと早めでもOK</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span><strong>5歳のチャイルドシート使用率は65.7%</strong>。6歳になるまでは使う決まりです</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>もこもこの上着は<strong>ぬいでからベルト</strong>。毛布はベルトの上からかける</span></li>
          </ul>
        </div>

        <div className="prose-content space-y-10 text-zinc-700 leading-relaxed">
          <section>
            <h2 className={`${h2} mt-2`}>いつ混む？2026〜2027年の年末年始の渋滞予測</h2>
            <p>
              「渋滞にはまって、子どもが泣きだしたらどうしよう」。帰省の前に、いちばん気になるところですよね。高速道路の会社が発表した予測では、12月25日〜1月4日の11日間に、<strong>10km以上の渋滞が全国で248回</strong>。行きと帰りで、混む日がちがいます。
            </p>
            <Figure title="10km以上の渋滞の予測回数（全国・日ごと）" note={`${SOURCE_JAM} 予定されている工事による渋滞もふくみます。事故や天気で、実際とはちがうことがあります。`}>
              <Legend items={[{ label: "下り（合計94回）", color: "var(--blue)" }, { label: "上り（合計154回）", color: "var(--accent)" }]} />
              <ul className="space-y-2.5">
                {jams.map((j) => (
                  <li key={j.date} className="flex items-center gap-3">
                    <span className="w-[74px] shrink-0 text-[13px] tabular-nums">
                      {j.date}<span className="text-xs">（{j.day}）</span>
                    </span>
                    <div className="flex-1 space-y-0.5">
                      <JamBar value={j.down} color="var(--blue)" label="下り" />
                      <JamBar value={j.up} color="var(--accent)" label="上り" />
                    </div>
                  </li>
                ))}
              </ul>
            </Figure>
            <p>
              下り・上りの両方が少ないのは<strong>12月31日、1月1日、1月4日</strong>。日にちを動かせるなら、大晦日や元日の移動も選べます。なお、この期間は<strong>高速道路の休日割引がありません</strong>。
            </p>

            <p className="mt-3">
              九州へ行く人は、九州道にも注意。熊本地震の復旧工事による車線の規制があり、上りの人吉IC → 八代ICは、1月2日・3日の混む時間に<strong>約3時間</strong>（ふだんは約20分）かかる予測です。
            </p>

            <h3 className="font-bold text-zinc-800 mt-6 mb-3">日にちが動かせないなら、時間をずらす</h3>
            <p>同じ日でも、通る時間でこんなに変わる予測です。</p>
            <ul className="sm:hidden mt-4 space-y-3">
              {shifts.map((s) => (
                <li key={s.road} className="c-blue w-card overflow-hidden">
                  <p className="c-tag round font-black px-4 py-2.5">{s.road}</p>
                  <div className="px-4 py-3 text-sm">
                    <p>{s.when}<br />{s.section}</p>
                    <dl className="mt-2 space-y-2">
                      <div><dt className="text-xs font-bold text-zinc-500">混む時間（{s.peak}）</dt><dd>{s.peakTime}</dd></div>
                      <div><dt className="text-xs font-bold text-zinc-500">ずらすと（{s.off}）</dt><dd className="font-bold">{s.offTime}</dd></div>
                    </dl>
                  </div>
                </li>
              ))}
            </ul>
            <div className="table-scroll mt-4 hidden sm:block">
              <table className="w-full text-sm border-collapse border border-zinc-200">
                <thead>
                  <tr>
                    <th scope="col" className={th}>道路と区間</th>
                    <th scope="col" className={th}>混む時間に通ると</th>
                    <th scope="col" className={th}>ずらすと</th>
                  </tr>
                </thead>
                <tbody>
                  {shifts.map((s) => (
                    <tr key={s.road}>
                      <th scope="row" className="text-left p-3 border border-zinc-200 align-top font-normal">
                        <span className="font-bold">{s.road}</span>　{s.when}<br />{s.section}
                      </th>
                      <td className={td}><span className="font-bold">{s.peakTime}</span><br />{s.peak}</td>
                      <td className={td}><span className="font-bold">{s.offTime}</span><br />{s.off}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              {SOURCE_JAM} 時刻は、区間のはじめの地点を通る時刻。ほかの道路や最新の予測は、各社のサイトで確認してください。
            </p>
          </section>

          <section>
            <h2 className={h2}>年齢別 車での過ごし方の早見表</h2>
            <p>
              休憩は、JAFもNEXCO東日本も<strong>「2時間に1回」</strong>をすすめています。これは運転する人のための目安。小さな子がいるときは、授乳やトイレ、きげんに合わせて、もっと早めに止まるつもりで計画すると気持ちが楽です。
            </p>
            <ul className="sm:hidden mt-5 space-y-3">
              {ages.map((a) => (
                <li key={a.name} className={`c-${a.color} w-card overflow-hidden`}>
                  <p className="c-tag round font-black px-4 py-2.5 flex items-center gap-2"><span aria-hidden="true">{a.icon}</span>{a.name}</p>
                  <dl className="px-4 py-3 text-sm space-y-2">
                    <div><dt className="text-xs font-bold text-zinc-500">座り方</dt><dd className="font-semibold">{a.seat}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">休憩</dt><dd>{a.rest}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">車内の遊び</dt><dd>{a.play}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">手元に置くもの</dt><dd>{a.pack}</dd></div>
                  </dl>
                </li>
              ))}
            </ul>
            <div className="table-scroll mt-5 hidden sm:block">
              <table className="w-full text-sm border-collapse border border-zinc-200 min-w-[680px]">
                <thead>
                  <tr>
                    <th scope="col" className={`${th} w-[100px]`}>年齢</th>
                    <th scope="col" className={th}>座り方</th>
                    <th scope="col" className={th}>休憩</th>
                    <th scope="col" className={th}>車内の遊び</th>
                    <th scope="col" className={th}>手元に置くもの</th>
                  </tr>
                </thead>
                <tbody>
                  {ages.map((a) => (
                    <tr key={a.name}>
                      <th scope="row" className="text-left p-3 border border-zinc-200 align-top font-bold"><span aria-hidden="true">{a.icon}</span> {a.name}</th>
                      <td className={`${td} font-semibold`}>{a.seat}</td>
                      <td className={td}>{a.rest}</td>
                      <td className={td}>{a.play}</td>
                      <td className={td}>{a.pack}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              座り方は警察庁とJAFの情報をもとに、休憩・遊び・持ち物は編集部がまとめた目安です。チャイルドシートは、製品ごとの説明書にある対象の身長・体重や、続けて使う時間の目安を優先してください。
            </p>
          </section>

          <section>
            <h2 className={h2}>5歳がいちばん「座っていない」。チャイルドシートを見直そう</h2>
            <p>
              6歳未満の子を車に乗せるときは、チャイルドシートを使うことが法律で決まっています。それでも年齢が上がるほど、使う割合は下がっていました。
            </p>
            <Figure title="チャイルドシートを使っていた子の割合" note={SOURCE_SEAT}>
              <ul className="space-y-3">
                {usage.map((u) => (
                  <li key={u.label} title={`${u.label}：${u.value}%`}>
                    <div className="flex justify-between gap-3 text-[13px] mb-1">
                      <span>{u.label}</span>
                      <span className="font-bold tabular-nums">{u.value}%</span>
                    </div>
                    <div className="h-3 rounded-full" style={{ background: "var(--bg-soft)" }}>
                      <div className="h-3 rounded-full" style={{ width: `${u.value}%`, background: "var(--green)" }} />
                    </div>
                  </li>
                ))}
              </ul>
            </Figure>
            <p>
              警察庁によると、使っていない場合の致死率（事故で亡くなる割合）は、正しく使っている場合の<strong>約5.3倍</strong>。「祖父母の車に乗りかえて、ちょっとそこまで」というときも、シートを移して使いたいですね。
            </p>
            <Figure title="シートに正しく座れていた割合" note={`${SOURCE_SEAT} チャイルドシートを使っていた6歳未満の子651人を調べたもの。`}>
              <Legend items={[{ label: "正しく座れていた", color: "var(--blue)" }, { label: "どこかにまちがいがあった", color: "var(--accent)" }]} />
              <ul className="space-y-4">
                {seated.map((s) => (
                  <li key={s.label} title={`${s.label}：正しく座れていた ${s.ok.toFixed(1)}%、まちがいがあった ${s.ng.toFixed(1)}%`}>
                    <div className="flex flex-wrap justify-between gap-x-3 text-[13px] mb-1">
                      <span>{s.label}</span>
                      <span className="tabular-nums"><strong>{s.ok.toFixed(1)}%</strong> ／ {s.ng.toFixed(1)}%</span>
                    </div>
                    <div className="flex gap-0.5 h-3">
                      <div className="rounded-l" style={{ width: `${s.ok}%`, background: "var(--blue)" }} />
                      <div className="rounded-r" style={{ width: `${s.ng}%`, background: "var(--accent)" }} />
                    </div>
                  </li>
                ))}
              </ul>
            </Figure>
            <p>
              乳児用・幼児用で一番多かったまちがいは、<strong>体をとめるベルト（ハーネス）のしめ方</strong>。まちがいのうち、乳児用で52.1%、幼児用で47.9%をしめていました。
            </p>
          </section>

          <section>
            <h2 className={h2}>冬の落とし穴。上着は「ぬいでからベルト」</h2>
            <p>
              ベルトがゆるむ原因になりやすいのが、冬の厚い上着です。チャイルドシートのメーカーは、<strong>ダウンなどの上からしめると、しっかりしまって見えてもゆるい状態</strong>だと注意を呼びかけています。ぶつかったときに上着がつぶれて、体とベルトの間にすき間ができるためです。
            </p>
            <ol className="grid gap-3 sm:grid-cols-3 mt-5">
              {coatSteps.map((c, i) => (
                <li key={c.t} className="c-green w-card overflow-hidden">
                  <p className="c-tag round font-black px-4 py-2.5">{i + 1}. {c.t}</p>
                  <p className="text-3xl text-center pt-4" aria-hidden="true">{c.icon}</p>
                  <p className="px-4 py-3 text-sm">{c.d}</p>
                </li>
              ))}
            </ol>
            <p className="text-xs mt-3 text-zinc-500">
              マキシコシのブログ「冬のチャイルドシートの着用方法！」をもとに、編集部がまとめました。赤ちゃんは、毛布が顔にかからないように気をつけてください。
            </p>
          </section>

          <section>
            <h2 className={h2}>車酔いをふせぐ4つのコツ</h2>
            <p>
              体のバランスをとる脳のはたらきは、子どものうちはまだ育っている途中。そのため、<strong>大人より子どものほうが酔いやすい</strong>と、JAFの情報サイトで医師が説明しています。
            </p>
            <div className="grid gap-3 sm:grid-cols-2 mt-4">
              {[
                { c: "purple", t: "😴 前の日は早く寝る", d: "ねぶそくは酔いやすさにつながります。" },
                { c: "yellow", t: "🍙 おなかは「ほどほど」", d: "空腹も食べすぎもさけて、軽めの食事に。" },
                { c: "blue", t: "📱 下を向かない遊びを", d: "スマホや絵本より、歌・しりとり・お話を。" },
                { c: "green", t: "🌬️ 換気して、やさしい運転", d: "においをこもらせず、急発進・急ブレーキをさけます。" },
              ].map((x) => (
                <div key={x.t} className={`c-${x.c} rounded-2xl p-4`} style={{ background: "var(--cl)" }}>
                  <p className="font-bold" style={{ color: "var(--text-on)" }}>{x.t}</p>
                  <p className="text-sm mt-1">{x.d}</p>
                </div>
              ))}
            </div>
            <p className="mt-4">
              酔い止めの薬は、使える年齢や飲むタイミングが商品でちがいます。箱の表示を見て、迷ったら薬剤師さんに聞いてみましょう。
            </p>
          </section>

          <section>
            <h2 className={h2}>出発前のチェックリスト</h2>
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
            <div className="w-card p-4 mt-4" style={{ background: "var(--accent-soft)" }}>
              <p className="font-bold text-zinc-800">雪で車が動けなくなったら</p>
              <p className="text-sm mt-1">
                排気口（マフラー）が雪でふさがると、排気ガスが車の中に入り、一酸化炭素中毒になるおそれがあります。エンジンをかけている間は、マフラーのまわりの雪をこまめにどけること。休むときはエンジンを止め、毛布や防寒着であたたかくして助けを待ちましょう。
              </p>
            </div>
          </section>

          <section>
            <h2 className={h2}>出発までと当日のスケジュール</h2>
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
                    <span className="c-red c-tx shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">＋</span>
                  </summary>
                  <p className="text-sm mt-3">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section>
            <h2 className={h2}>まとめ</h2>
            <p>
              帰省の車移動は、「混む時間をずらす」「早めに休む」「上着をぬいでベルト」の3つから。予定より遅れても、着いた時間がわが家の到着時刻です。サービスエリアの寄り道も楽しみながら、ゆっくり向かってくださいね。
            </p>
            <p className="mt-3">
              着いてからの準備には、<Link href="/gyouji/shogatsu/guide/osechi/" className="underline underline-offset-2">子どもが食べられるおせちの早見表</Link>や、<Link href="/gyouji/shogatsu/guide/otoshidama/" className="underline underline-offset-2">学年別のお年玉の金額と管理のしかた</Link>もあわせてどうぞ。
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
              渋滞予測は2026年12月1日の発表にもとづきます。出発前に、最新の道路と天気の情報を確認してください。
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
