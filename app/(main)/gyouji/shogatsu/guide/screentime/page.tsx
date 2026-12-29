import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { getArticle } from "@/content/articles";

const article = getArticle("screentime")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  openGraph: {
    title: `${article.title} | ${site.name}`,
    description: article.description,
    url: `${site.url}/gyouji/shogatsu/guide/screentime/`,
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

const SOURCE_NET =
  "出典：こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」（2026年3月）。";

// 年齢別のインターネット平均利用時間（平日1日・分）
const hours = [
  { label: "1歳", min: 114.0, text: "約1時間54分" },
  { label: "2歳", min: 97.5, text: "約1時間38分" },
  { label: "3歳", min: 110.9, text: "約1時間51分" },
  { label: "4歳", min: 115.5, text: "約1時間56分" },
  { label: "5歳", min: 118.1, text: "約1時間58分" },
  { label: "6歳", min: 129.2, text: "約2時間9分" },
  { label: "7歳", min: 145.7, text: "約2時間26分" },
  { label: "8歳", min: 160.1, text: "約2時間40分" },
  { label: "9歳", min: 165.5, text: "約2時間46分" },
];
const HOURS_MAX = 180;

// 動画を見る子・ゲームをする子の割合
const uses = [
  { label: "2歳", video: 98.0, game: 8.1 },
  { label: "3歳", video: 95.9, game: 16.3 },
  { label: "4歳", video: 96.4, game: 41.1 },
  { label: "5歳", video: 93.4, game: 55.3 },
  { label: "6歳", video: 93.4, game: 65.9 },
  { label: "7歳", video: 89.6, game: 75.9 },
  { label: "8歳", video: 91.3, game: 83.1 },
  { label: "9歳", video: 93.6, game: 84.0 },
];

// 家庭のルールを決めている割合
const rules = [
  { label: "1歳", value: 41.9 },
  { label: "3歳", value: 63.3 },
  { label: "5歳", value: 80.9 },
  { label: "7歳", value: 84.6 },
  { label: "9歳", value: 89.0 },
];

// 年齢別の早見表（時間の目安はWHOと日本小児科医会、ほかは編集部のまとめ）
const ages = [
  { name: "0〜1歳", icon: "🍼", color: "red", time: "画面を見せる遊びは、すすめられていない（WHO）", how: "見せる目的では使わない。祖父母とのビデオ通話は、抱っこでいっしょに短く", rule: "授乳中と食事中は、テレビも消す", play: "いないいないばあ、わらべ歌" },
  { name: "2〜4歳", icon: "🧸", color: "yellow", time: "1日1時間まで。少ないほどよい（WHO）", how: "大人がとなりで、いっしょに見る", rule: "「この1本が終わったら、おしまい」", play: "シールはり、紙ふうせん、ごっこ遊び" },
  { name: "5〜6歳", icon: "🪀", color: "green", time: "テレビ・動画・ゲームを合わせて1日2時間まで。ゲームは30分まで（日本小児科医会）", how: "リビングで、画面が見える場所で", rule: "タイマーが鳴ったら、自分で消す", play: "かるた、こま、すごろく" },
  { name: "小学生", icon: "🎮", color: "blue", time: "合わせて2時間、ゲーム30分を目安に、家族で相談", how: "終わる時刻を、始める前に本人が言う", rule: "ゲームは、宿題やお手伝いのあと。寝る1時間前には終わり", play: "トランプ、たこあげ、おせちの盛りつけ係" },
];

// 1日の組み立て例（合計2時間）
const day = [
  { time: "朝", what: "着がえ・朝ごはん・外遊び", screen: "", icon: "☀️" },
  { time: "昼前", what: "テレビか動画", screen: "30分", icon: "📺" },
  { time: "昼すぎ", what: "初詣やおさんぽ、かるた", screen: "", icon: "🎍" },
  { time: "夕方", what: "ゲーム", screen: "30分", icon: "🎮" },
  { time: "夕ごはんのあと", what: "家族でお正月番組", screen: "1時間", icon: "👨‍👩‍👧" },
  { time: "寝る1時間前〜", what: "画面はおしまい。絵本やおしゃべり", screen: "", icon: "🌙" },
];

// こんな日はどうする？
const cases = [
  { when: "帰省の長い移動", ok: "「今日は特別」と先に伝えて、長めでもOK", tip: "続けて見ないで、休憩のたびに画面を閉じる" },
  { when: "親せきの子が集まった", ok: "その日だけの約束を、みんなで決める", tip: "大人が1人、終わりの時刻を知らせる係に" },
  { when: "雨や雪で外に出られない", ok: "30分ごとに分けて、間に体を動かす", tip: "お手伝いやカード遊びを、先に用意しておく" },
  { when: "ママが手をはなせない", ok: "短い番組を1本だけ", tip: "見終わったら「何が出てきた？」とおしゃべり" },
];

const steps = [
  { t: "始める前に、終わりを決める", d: "「長い針が6まで」「この1本まで」。小さな子には、時計より本数が伝わりやすいことも。", icon: "🤝" },
  { t: "5分前に、声をかける", d: "タイマーや砂時計で、残り時間を目に見えるように。いきなり消すより、切りかえやすくなります。", icon: "⏳" },
  { t: "区切りのいいところで、自分で消す", d: "消せたら「自分で終われたね」。次の遊びやおやつに、すぐ誘えると安心です。", icon: "🙌" },
];

const checklist = [
  { t: "親のスマホを貸すときは、親のアカウントからログアウト", d: "親のアカウントのまま課金すると、親が買ったとみなされる場合もあります。" },
  { t: "子どもが使う端末は、子ども用のアカウントに", d: "「ペアレンタルコントロール」（親が見守るための設定）を使うと、課金を「親がOKしたときだけ」にできます。" },
  { t: "買うときの確認を、オンにする", d: "パスワードや指紋・顔の確認を設定。パスワードは、子どもが思いつかないものに。" },
  { t: "クレジットカードの情報を残さない", d: "子どもの端末に入力したカードの情報は、使ったら消しておきます。カードのしまい場所も見直しを。" },
  { t: "スマホ代といっしょに払う設定は、上限を低く", d: "「キャリア決済」は上限額を下げられます。使わないなら、いちばん低い額に。" },
  { t: "決済のお知らせメールを見る", d: "休みの間も、ときどき明細を確認。早く気づければ、相談も早くできます。" },
];

const schedule = [
  { when: "休みに入ったら", what: "親子で「お正月ルール」を1枚の紙に", note: "時間・場所・終わり方の3つだけ。子どもにも書いてもらうと、自分の約束になります" },
  { when: "大晦日・元日", what: "特別な日は、ゆるめてもOK", note: "「今日はお正月スペシャル」と言葉にして、ふだんとの区別をつけます" },
  { when: "1月2日・3日", what: "外で体を動かす時間を先に入れる", note: "たこあげや公園など、明るい時間の予定から決めると、画面の時間は自然にへります" },
  { when: "園や学校が始まる3日前", what: "いつもの時間にもどす", note: "寝る1時間前の「画面おしまい」から始めると、朝も起きやすくなります" },
];

const faqs = [
  {
    q: "約束の時間を、少しすぎてしまったら？",
    a: "1日すぎたからといって、がっかりしなくて大丈夫です。旭川小児科医会のリーフレットも、長い移動や体調が悪い日などは「特例」として長くなってもよいとしています。大切なのは、だらだら続けないことと、次の日にいつものリズムへもどすことです。",
  },
  {
    q: "お正月番組を家族で見る時間も、数えるの？",
    a: "日本小児科医会の「1日2時間まで」は、テレビもふくめた合計の目安です。ただ、家族でおしゃべりしながら見る時間は、ひとりで見続けるのとはちがいます。見る番組を先に決めて、終わったら消す。つけっぱなしをやめるだけでも変わります。",
  },
  {
    q: "祖父母の家で、ルールがくずれてしまう…",
    a: "着く前に「夕ごはんの前には終わりにしているので、声をかけてもらえますか」と、お願いを1つだけ伝えておくのがおすすめです。細かく言うより、協力してもらいやすくなります。",
  },
  {
    q: "お年玉をゲームに使いたいと言われたら？",
    a: "だめと決める前に、何にいくら使いたいのかを聞いてみましょう。使うなら、金額の上限を決めて、買うときは親といっしょに。ゲームの中でお金がかかるしくみを、親子で確かめるよい機会にもなります。",
  },
  {
    q: "子どもが、だまって課金していた。どうすればいい？",
    a: "まず、いつ・何に・いくら使ったかをメモし、決済メールや画面を残しておきます。保護者の同意のない未成年の契約は取り消せる場合がありますが、使ったアカウントなどで変わります。早めに消費者ホットライン「188（いやや！）」へ相談してください。年末年始は、窓口の受付日も確認を。",
  },
];

const sources = [
  { name: "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」報告書（2026年3月）", url: "https://www.cfa.go.jp/policies/youth-kankyou/internet_research/results-etc/r07" },
  { name: "同調査の「調査結果（概要）」（宮崎県のサイトに掲載のPDF）", url: "https://www.pref.miyazaki.lg.jp/documents/29442/29442_20260526104641-1.pdf" },
  { name: "WHO「To grow up healthy, children need to sit less and play more」（2019年4月24日・英語）", url: "https://www.who.int/news/item/24-04-2019-to-grow-up-healthy-children-need-to-sit-less-and-play-more" },
  { name: "日本小児科医会「『子どもとメディア』の問題に対する提言」（2004年2月6日）", url: "https://www.jpa-web.org/dcms_media/other/ktmedia_teigenzenbun.pdf" },
  { name: "旭川小児科医会「子どもとデジタルメディアの上手なつきあい方」（2026年4月）", url: "https://www.city.asahikawa.hokkaido.jp/kurashi/218/225/227/d083675_d/fil/media.pdf" },
  { name: "日本眼科医会「家でデジタル端末を使う時は」", url: "https://www.gankaikai.or.jp/info/gigaP6_A3.pdf" },
  { name: "厚生労働省 健康日本21アクション支援システム「保護者の方に知っていただきたいこどもの近視予防対策」", url: "https://kennet.mhlw.go.jp/information/information/sensory-organ/s-02-001.html" },
  { name: "国民生活センター「子どものオンラインゲーム 無断課金につながるあぶない場面に注意！！」（2024年3月13日）", url: "https://www.kokusen.go.jp/news/data/n-20240313_1.html" },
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

/** 割合の横棒1本（右に数字） */
function UseBar({ value, color, label }: { value: number; color: string; label: string }) {
  return (
    <div className="flex items-center gap-2" title={`${label}：${value.toFixed(1)}%`}>
      <span className="sr-only">{label}</span>
      <div className="flex-1">
        <div className="h-2.5 rounded-r" style={{ width: `${value}%`, background: color }} />
      </div>
      <span className="w-12 text-right text-xs font-bold tabular-nums shrink-0">{value.toFixed(1)}%</span>
    </div>
  );
}

const h2 = "text-xl font-bold text-zinc-800 mb-4";
const th = "text-left p-3 border border-zinc-200 font-semibold";
const td = "p-3 border border-zinc-200 align-top";

export default function ScreentimePage() {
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
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>ネットを使う子の平均は、平日でも<strong>5歳で約1時間58分、9歳で約2時間46分</strong></span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>目安は、<strong>2〜4歳は1日1時間まで</strong>（WHO）、<strong>テレビもふくめて1日2時間まで</strong>（日本小児科医会）</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>帰省や集まりの日は<strong>「特別な日」にしてOK</strong>。次の日にもどせば大丈夫</span></li>
            <li className="flex gap-2"><span className="flex-shrink-0">·</span><span>スマホを貸す前に、<strong>課金の設定</strong>を確認</span></li>
          </ul>
        </div>

        <div className="prose-content space-y-10 text-zinc-700 leading-relaxed">
          <section>
            <h2 className={`${h2} mt-2`}>みんなはどのくらい？年齢別の平均時間</h2>
            <p>
              「お正月休み、気づいたら一日じゅう動画とゲーム…」。寒くて外に出にくいこの時期、気になりますよね。まずは、ほかの家庭のふだんの様子を見てみましょう。こども家庭庁の調査では、ネットを使う時間は<strong>2歳から9歳まで、年齢が上がるほど長く</strong>なっていました。
            </p>
            <Figure title="インターネットの平均利用時間（平日1日あたり・年齢別）" note={`${SOURCE_NET} ネットを使っている子の保護者が答えたもの。スマホ・ゲーム機・テレビなど、機器の合計です。勉強に使う時間もふくみ、ふつうのテレビ放送は入りません。1歳は43人と、答えた人が少なめです。`}>
              <ul className="space-y-3">
                {hours.map((u) => (
                  <li key={u.label} title={`${u.label}：${u.text}`}>
                    <div className="flex justify-between gap-3 text-[13px] mb-1">
                      <span>{u.label}</span>
                      <span className="font-bold tabular-nums">{u.text}</span>
                    </div>
                    <div className="h-3 rounded-r" style={{ background: "var(--bg-soft)" }}>
                      <div className="h-3 rounded-r" style={{ width: `${(u.min / HOURS_MAX) * 100}%`, background: "var(--green)" }} />
                    </div>
                  </li>
                ))}
              </ul>
            </Figure>
            <p>
              これは平日の数字。休みの日は、もっと長くなる家庭もあるはずです。平均は「ここまで使ってよい」という目安ではないので、<strong>わが家の今を知るためのものさし</strong>として見てくださいね。
            </p>
            <Figure title="ネットで動画を見る子・ゲームをする子の割合" note={`${SOURCE_NET} ネットを使っている子の保護者が、あてはまるものをすべて選んだもの。`}>
              <Legend items={[{ label: "動画を見る", color: "var(--blue)" }, { label: "ゲームをする", color: "var(--accent)" }]} />
              <ul className="space-y-3">
                {uses.map((u) => (
                  <li key={u.label} className="flex items-center gap-3">
                    <span className="w-9 shrink-0 text-[13px]">{u.label}</span>
                    <div className="flex-1 space-y-0.5">
                      <UseBar value={u.video} color="var(--blue)" label={`${u.label} 動画を見る`} />
                      <UseBar value={u.game} color="var(--accent)" label={`${u.label} ゲームをする`} />
                    </div>
                  </li>
                ))}
              </ul>
            </Figure>
            <p>
              動画は2歳でも98.0%。ゲームは<strong>3歳の16.3%から、4歳で41.1%、5歳で55.3%</strong>へと、ぐんと増えます。4〜5歳のお正月は、ゲームの約束を始めるのにちょうどよいタイミングです。
            </p>
          </section>

          <section>
            <h2 className={h2}>年齢別 時間の目安と約束の早見表</h2>
            <p>
              世界保健機関（WHO）や日本小児科医会が出している目安を、お正月に使える約束の例といっしょにまとめました。
            </p>
            <ul className="sm:hidden mt-5 space-y-3">
              {ages.map((a) => (
                <li key={a.name} className={`c-${a.color} w-card overflow-hidden`}>
                  <p className="c-tag round font-black px-4 py-2.5 flex items-center gap-2"><span aria-hidden="true">{a.icon}</span>{a.name}</p>
                  <dl className="px-4 py-3 text-sm space-y-2">
                    <div><dt className="text-xs font-bold text-zinc-500">1日の目安</dt><dd className="font-semibold">{a.time}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">見せ方</dt><dd>{a.how}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">約束の例</dt><dd>{a.rule}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">かわりの遊び</dt><dd>{a.play}</dd></div>
                  </dl>
                </li>
              ))}
            </ul>
            <div className="table-scroll mt-5 hidden sm:block">
              <table className="w-full text-sm border-collapse border border-zinc-200 min-w-[680px]">
                <thead>
                  <tr>
                    <th scope="col" className={`${th} w-[110px]`}>年齢</th>
                    <th scope="col" className={th}>1日の目安</th>
                    <th scope="col" className={th}>見せ方</th>
                    <th scope="col" className={th}>約束の例</th>
                    <th scope="col" className={th}>かわりの遊び</th>
                  </tr>
                </thead>
                <tbody>
                  {ages.map((a) => (
                    <tr key={a.name}>
                      <th scope="row" className="text-left p-3 border border-zinc-200 align-top font-bold"><span aria-hidden="true">{a.icon}</span> {a.name}</th>
                      <td className={`${td} font-semibold`}>{a.time}</td>
                      <td className={td}>{a.how}</td>
                      <td className={td}>{a.rule}</td>
                      <td className={td}>{a.play}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              時間の目安は、WHOのガイドライン（2019年・5歳未満が対象）と日本小児科医会の提言（2004年）によるもの。日本小児科医会は、2歳まではテレビ・ビデオを控えるようすすめています。見せ方・約束・遊びは編集部がまとめた例です。
            </p>
          </section>

          <section>
            <h2 className={h2}>「2時間」はこう分ける。お正月の1日の例</h2>
            <p>
              続けて2時間より、<strong>短く分けて、間に別のことをはさむ</strong>のがコツ。5歳〜小学生の1日を組み立ててみました。
            </p>
            <Figure title="合計2時間の組み立て例" note="編集部が作った例です。家庭の予定に合わせて、入れかえて使ってください。">
              <ol className="space-y-2">
                {day.map((d) => (
                  <li
                    key={d.time}
                    className={`${d.screen ? "c-blue" : "c-green"} rounded-2xl px-4 py-3 flex items-center gap-3`}
                    style={{ background: d.screen ? "var(--cl)" : "var(--bg-soft)" }}
                  >
                    <span className="text-xl shrink-0" aria-hidden="true">{d.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-zinc-500">{d.time}</p>
                      <p className="text-sm font-semibold">{d.what}</p>
                    </div>
                    {d.screen && <span className="c-tag round font-black text-xs rounded-full px-3 py-1 shrink-0">画面 {d.screen}</span>}
                  </li>
                ))}
              </ol>
            </Figure>
            <div className="w-card p-4 mt-4" style={{ background: "var(--accent-soft)" }}>
              <p className="font-bold text-zinc-800">目を守る3つの合言葉</p>
              <ul className="text-sm mt-2 space-y-1">
                <li>📏 画面から目を<strong>30cm以上</strong>はなす</li>
                <li>👀 <strong>30分に1回、20秒以上</strong>、遠くを見る</li>
                <li>🌙 <strong>寝る1時間前</strong>からは、画面を見ない</li>
              </ul>
              <p className="text-xs mt-2">日本眼科医会のポスターより。明るい時間に外ですごすことも、近視の予防にすすめられています。</p>
            </div>
          </section>

          <section>
            <h2 className={h2}>帰省や集まりの日は、どうする？</h2>
            <p>
              お正月は、いつもどおりにいかない日ばかり。旭川小児科医会のリーフレットでも、長い移動などは<strong>「特例」として長くなる日があってもOK</strong>と紹介しています。
            </p>
            <ul className="sm:hidden mt-5 space-y-3">
              {cases.map((a) => (
                <li key={a.when} className="c-purple w-card overflow-hidden">
                  <p className="c-tag round font-black px-4 py-2.5 flex items-center gap-2">{a.when}</p>
                  <dl className="px-4 py-3 text-sm space-y-2">
                    <div><dt className="text-xs font-bold text-zinc-500">こうしてみる</dt><dd className="font-semibold">{a.ok}</dd></div>
                    <div><dt className="text-xs font-bold text-zinc-500">ひとくふう</dt><dd>{a.tip}</dd></div>
                  </dl>
                </li>
              ))}
            </ul>
            <div className="table-scroll mt-5 hidden sm:block">
              <table className="w-full text-sm border-collapse border border-zinc-200 min-w-[680px]">
                <thead>
                  <tr>
                    <th scope="col" className={`${th} w-[110px]`}>こんな日</th>
                    <th scope="col" className={th}>こうしてみる</th>
                    <th scope="col" className={th}>ひとくふう</th>
                  </tr>
                </thead>
                <tbody>
                  {cases.map((a) => (
                    <tr key={a.when}>
                      <th scope="row" className="text-left p-3 border border-zinc-200 align-top font-bold">{a.when}</th>
                      <td className={`${td} font-semibold`}>{a.ok}</td>
                      <td className={td}>{a.tip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3 text-zinc-500">
              旭川小児科医会のリーフレットを参考に、編集部がまとめました。
            </p>
          </section>

          <section>
            <h2 className={h2}>「もうおしまい」でもめない、3つのステップ</h2>
            <ol className="grid gap-3 sm:grid-cols-3 mt-5">
              {steps.map((c, i) => (
                <li key={c.t} className="c-green w-card overflow-hidden">
                  <p className="c-tag round font-black px-4 py-2.5">{i + 1}. {c.t}</p>
                  <p className="text-3xl text-center pt-4" aria-hidden="true">{c.icon}</p>
                  <p className="px-4 py-3 text-sm">{c.d}</p>
                </li>
              ))}
            </ol>
            <Figure title="ネットを使うときの「家庭のルール」を決めている割合" note={`${SOURCE_NET} ネットを使っている子の保護者が答えたもの。1〜9歳のうち、1歳おきに抜き出しています。`}>
              <ul className="space-y-3">
                {rules.map((u) => (
                  <li key={u.label} title={`${u.label}：${u.value.toFixed(1)}%`}>
                    <div className="flex justify-between gap-3 text-[13px] mb-1">
                      <span>{u.label}</span>
                      <span className="font-bold tabular-nums">{u.value.toFixed(1)}%</span>
                    </div>
                    <div className="h-3 rounded-r" style={{ background: "var(--bg-soft)" }}>
                      <div className="h-3 rounded-r" style={{ width: `${u.value}%`, background: "var(--green)" }} />
                    </div>
                  </li>
                ))}
              </ul>
            </Figure>
            <p>
              ルールを決めている家庭は、3歳で63.3%、5歳では80.9%。小さいうちから、少しずつ始めている家庭が多いようです。<strong>「時間・場所・終わり方」の3つだけ</strong>なら、お正月のうちに親子で決められます。
            </p>
          </section>

          <section>
            <h2 className={h2}>スマホを貸す前に。課金をふせぐチェックリスト</h2>
            <p>
              お年玉が入り、ゲームの時間ものびるお正月。国民生活センターによると、小・中・高校生のオンラインゲームの相談は<strong>2022年度に4,024件、契約した金額の平均は約33万円</strong>でした。親のスマホを貸したときに起きた例も紹介されています。
            </p>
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
            <p className="text-xs mt-3 text-zinc-500">
              国民生活センターの注意の呼びかけ（2024年3月）をもとに、編集部がまとめました。金額は、相談があった契約の平均です。
            </p>
          </section>

          <section>
            <h2 className={h2}>お正月休みのスケジュール</h2>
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
              動画やゲームは、お正月の楽しみのひとつ。「終わりを先に決める」「短く分ける」「特別な日は、次の日にもどす」の3つで、ぐっと付き合いやすくなります。ママも少し休みながら、いっしょに笑える時間を増やしてくださいね。
            </p>
            <p className="mt-3">
              お正月の準備には、<Link href="/gyouji/shogatsu/guide/otoshidama/" className="underline underline-offset-2">学年別のお年玉の金額と管理のしかた</Link>や、<Link href="/gyouji/shogatsu/guide/kisei/" className="underline underline-offset-2">帰省の車での過ごし方</Link>、<Link href="/gyouji/omisoka/guide/yofukashi/" className="underline underline-offset-2">お正月の生活リズムのもどし方</Link>もあわせてどうぞ。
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
              時間の目安は、健康な子どもに向けた一般的なものです。目や体、ことばのことで気になることがあるときは、かかりつけの小児科や眼科に相談してください。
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
