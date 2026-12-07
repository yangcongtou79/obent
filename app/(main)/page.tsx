import type { Metadata } from "next";
import { getImageProps } from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { articles } from "@/content/articles";
import { themes } from "@/content/categories";
import ArticleCard from "@/components/ArticleCard";
import { Wave } from "@/components/warm/Illustrations";
import { articleIcon, articleUrl, themeLook } from "@/lib/look";
import { yearEvents } from "@/content/events";
import { UpcomingEvents, YearCalendar } from "@/components/warm/Events";

export const metadata: Metadata = {
  title: { absolute: `${site.name} | ${site.description}` },
  description: site.description,
  openGraph: {
    title: `${site.name} | ${site.description}`,
    description: site.description,
    url: `${site.url}/`,
  },
};

const byslug = (slug: string) => articles.find((a) => a.slug === slug);
const hrefOf = (slug: string) => {
  const a = byslug(slug);
  return a ? articleUrl(a) : "/";
};

// 子育ての節目（年齢の目安）。記事があるものだけリンクにする
const milestones: { age: string; title: string; note: string; color: string; href?: string }[] = [
  { age: "生後1か月ごろ", title: "お宮参り", note: "赤ちゃんの誕生を報告するお参り", color: "red" },
  { age: "生後100日ごろ", title: "お食い初め", note: "一生食べ物に困らないよう願う行事", color: "yellow" },
  { age: "1歳", title: "はじめての誕生日", note: "一升餅などで成長をお祝い", color: "green" },
  { age: "3歳・5歳・7歳", title: "七五三", note: "記念写真は前撮り・当日・後撮りから選べる", color: "red", href: hrefOf("timing") },
  { age: "3〜4歳ごろ", title: "入園", note: "園での生活がはじまる節目", color: "blue" },
  { age: "6歳", title: "小学校入学", note: "ランドセル姿を写真に残す家庭も", color: "purple" },
  { age: "小学3・4年", title: "外国語活動", note: "英語に「慣れ親しむ」授業がはじまる", color: "blue", href: hrefOf("school") },
  { age: "小学5・6年", title: "教科としての英語", note: "読む・書くも学ぶ、成績がつく教科に", color: "green", href: hrefOf("school") },
];

// トップのメイン画像（PCは横長、スマホは縦長に切りかえる）
function HeroImage() {
  const common = { alt: "", sizes: "100vw", priority: true };
  const {
    props: { srcSet: pcSrcSet },
  } = getImageProps({ ...common, src: "/images/hero/hero-pc.webp", width: 2400, height: 1340 });
  const {
    props: { srcSet: spSrcSet, ...rest },
  } = getImageProps({ ...common, src: "/images/hero/hero-sp.webp", width: 900, height: 1612 });
  return (
    <picture>
      <source media="(min-width: 640px)" srcSet={pcSrcSet} />
      <source srcSet={spSrcSet} />
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img {...rest} className="w-full h-full object-cover object-bottom sm:object-[right_bottom] lg:object-[right_center]" />
    </picture>
  );
}

export default function HomePage() {
  const builtAt = new Date().toISOString();
  const latestUpdate = articles.map((a) => a.updatedAt).sort().at(-1) ?? "";
  const photoArticles = articles.filter((a) => a.theme === "photo");
  const englishArticles = articles.filter((a) => a.theme === "english");

  return (
    <>
      {/* ===== メイン画像 ===== */}
      <section className="relative overflow-hidden min-h-[730px] md:min-h-[720px]">
        <div className="absolute inset-0" style={{ background: "#FDEBDC" }}>
          {/* タブレットは文字と重ならないよう、絵を下のほうに寄せる */}
          <div className="absolute inset-x-0 bottom-0 top-0 sm:top-[36%] lg:top-0">
            <HeroImage />
          </div>
          {/* 文字の後ろをやわらかく明るくして読みやすくする（タブレット以上） */}
          <div
            className="absolute inset-0 hidden sm:block"
            style={{ background: "radial-gradient(ellipse 55% 60% at 22% 32%, rgba(255,249,239,.92), rgba(255,249,239,0) 100%)" }}
          />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-10 md:pt-20">
          <h1 className="font-black leading-[1.5] text-[27px] sm:text-4xl md:text-[52px]">
            家族の行事と
            <br className="sm:hidden" />
            子どもの節目を、
            <br />
            <span style={{ background: "linear-gradient(transparent 62%, #FFE3A3 62%)" }}>ちゃんと楽しむ。</span>
          </h1>
          <p className="mt-5 max-w-lg text-[15px] md:text-base font-medium leading-loose">
            お正月・バレンタイン・こどもの日・クリスマス。七五三や入園入学。
            <br className="hidden sm:block" />
            毎年の行事と子どもの節目を、準備のコツや選び方といっしょに、落ち着いてまとめています。
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/gyouji/" className="w-btn w-btn-red">
              📅 行事カレンダー
            </Link>
            <Link href="/kosodate/" className="w-btn w-btn-white">
              👶 子育ての節目
            </Link>
          </div>
        </div>
      </section>

      {/* ===== よく読まれているテーマ ===== */}
      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 -mt-24 md:-mt-32" data-reveal>
        <div className="w-card grid gap-8 md:grid-cols-[1.1fr_1fr] px-5 py-6 md:px-8 md:py-7">
          <div>
            <p className="round text-sm font-bold mb-3" style={{ color: "var(--text-dim)" }}>
              まず読んでほしい3本
            </p>
            <div className="grid grid-cols-3 gap-3">
              {[
                { slug: "timing", label: "七五三の撮影時期", c: "red" },
                { slug: "cost", label: "スタジオの料金", c: "yellow" },
                { slug: "school", label: "小学校の英語", c: "blue" },
              ].map((t) => (
                <Link
                  key={t.slug}
                  href={hrefOf(t.slug)}
                  className={`c-${t.c} c-bg rounded-[18px] px-2 pt-4 pb-3 text-center transition-transform hover:-translate-y-1`}
                >
                  <span className="block text-4xl leading-tight" aria-hidden="true">
                    {articleIcon[t.slug]}
                  </span>
                  <span className="round block text-[13px] sm:text-sm font-bold mt-1.5 leading-snug">{t.label}</span>
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="round text-sm font-bold mb-3" style={{ color: "var(--text-dim)" }}>
              キーワードからさがす
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { label: "前撮り・後撮り", slug: "timing" },
                { label: "料金の内訳", slug: "cost" },
                { label: "撮影プラン", slug: "plan" },
                { label: "外国語活動", slug: "school" },
                { label: "オンライン英会話", slug: "compare" },
                { label: "無料相談", slug: "consultation" },
              ].map((k) => (
                <Link key={k.label} href={hrefOf(k.slug)} className="w-chip">
                  {k.label}
                </Link>
              ))}
            </div>
            <Link href="#articles" className="round inline-block mt-4 text-sm font-bold hover:underline" style={{ color: "var(--accent)" }}>
              記事をすべて見る ›
            </Link>
          </div>
        </div>
      </div>

      {/* ===== もうすぐの行事 ===== */}
      <section className="pt-20 md:pt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHead
            eyebrow="もうすぐの行事"
            title="次の行事まで、あと何日？"
            sub="行事は、少し前から準備しておくと気持ちに余裕ができます。近い順に並べています。"
            more={{ href: "/gyouji/", label: "行事カレンダーへ" }}
          />
          <UpcomingEvents builtAt={builtAt} />
        </div>
      </section>

      {/* ===== 記事一覧 ===== */}
      <section id="articles" className="scroll-mt-20 py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHead
            eyebrow="記事"
            title="節目の前に読んでおきたい記事"
            sub="実際に予約や申し込みをする前に、知っておくと迷いにくいことをまとめました。"
          />
          <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a, i) => (
              <ArticleCard key={a.slug} article={a} rank={i + 1} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== テーマからさがす ===== */}
      <Wave fill="#FDF1DE" />
      <section className="py-14 md:py-16" style={{ background: "var(--bg-soft)" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHead
            eyebrow="テーマ"
            title="テーマからさがす"
            sub="気になるテーマのページで、流れと記事をまとめて確認できます。"
            more={{ href: "/kosodate/", label: "テーマ一覧へ" }}
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {themes.map((t) => {
              const look = themeLook[t.slug];
              const list = articles.filter((a) => a.theme === t.slug);
              return (
                <Link key={t.slug} href={`/${t.categorySlug}/${t.slug}/`} className={`w-card c-${look?.color ?? "yellow"} p-5 md:p-6 flex flex-col`} data-reveal>
                  <div className="flex items-center gap-4">
                    <span className="c-bg grid place-items-center w-16 h-16 rounded-2xl text-4xl shrink-0" aria-hidden="true">
                      {look?.icon}
                    </span>
                    <div>
                      <h3 className="text-xl font-black">{t.title}</h3>
                      <p className="text-xs mt-0.5" style={{ color: "var(--text-dim)" }}>
                        記事 {list.length}本
                      </p>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed mt-4" style={{ color: "var(--text-dim)" }}>
                    {t.description}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {list.map((a) => (
                      <li key={a.slug} className="text-sm flex gap-2">
                        <span className="c-tx" aria-hidden="true">●</span>
                        <span>{a.title}</span>
                      </li>
                    ))}
                  </ul>
                  <span className="c-tag round self-start mt-5 text-xs font-bold px-4 py-1.5 rounded-full">
                    {t.title}のページへ ›
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <Wave fill="#FDF1DE" flip />

      {/* ===== 読む順番の案内（2つの箱） ===== */}
      <section className="pt-14 md:pt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid gap-6 md:grid-cols-2">
          <StepBox
            tone="pink"
            eyebrow="記念写真"
            icon="📷"
            title={<>七五三の写真、<br />この順番で決める。</>}
            text="いつ撮るか、いくらかかるか、どのプランにするか。3本を順に読むと、予約の前に決めることがそろいます。"
            steps={photoArticles.map((a) => ({ label: a.title, href: articleUrl(a) }))}
            cta={{ href: "/kosodate/photo/", label: "記念写真のガイドへ", cls: "w-btn-red" }}
          />
          <StepBox
            tone="mint"
            eyebrow="子どもの英語"
            icon="🔤"
            title={<>子どもの英語、<br />選ぶ前に知っておく。</>}
            text="学校で何を習うかを知ってから、教室かオンラインかを比べる。無料相談で聞くことも先に整理できます。"
            steps={englishArticles.map((a) => ({ label: a.title, href: articleUrl(a) }))}
            cta={{ href: "/kosodate/english/", label: "子どもの英語のガイドへ", cls: "w-btn-green" }}
          />
        </div>
      </section>

      {/* ===== 節目カレンダー ===== */}
      <Wave fill="#EEF6FB" />
      <section id="calendar" className="scroll-mt-20 py-14 md:py-16" style={{ background: "#EEF6FB" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHead
            eyebrow="行事カレンダー"
            title="1年の行事を、月ごとに見る"
            sub="子育て家庭の1年の主な行事です。月のマスを押すと、準備メモが読めます。"
            more={{ href: "/gyouji/", label: "行事カレンダーへ" }}
          />
          <div data-reveal>
            <YearCalendar builtAt={builtAt} linkMonths />
          </div>

          <div className="mt-14">
            <SectionHead
              eyebrow="成長の節目"
              title="子育ての節目を、年齢で見る"
              sub="生まれてから小学校までの主な節目です。年齢はおおよその目安で、地域や家庭によってちがいます。"
            />
          </div>
          <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
            {milestones.map((m, i) => {
              const inner = (
                <>
                  <div className="flex items-center gap-2">
                    <span className="round grid place-items-center w-7 h-7 rounded-full text-white text-xs font-black shrink-0" style={{ background: "var(--c)" }}>
                      {i + 1}
                    </span>
                    <span className="c-tag round text-[11px] font-bold px-2.5 py-0.5 rounded-full">{m.age}</span>
                  </div>
                  <p className="round text-lg font-black mt-3">{m.title}</p>
                  <p className="text-[13px] leading-relaxed mt-1" style={{ color: "var(--text-dim)" }}>
                    {m.note}
                  </p>
                  {m.href && (
                    <span className="round inline-block mt-3 text-xs font-bold c-tx">関連する記事を読む ›</span>
                  )}
                </>
              );
              return (
                <li key={m.title} className={`c-${m.color}`}>
                  {m.href ? (
                    <Link href={m.href} className="w-card block h-full p-5">
                      {inner}
                    </Link>
                  ) : (
                    <div className="w-card h-full p-5">{inner}</div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>
      <Wave fill="#EEF6FB" flip />

      {/* ===== このサイトの記事づくり ===== */}
      <section className="pt-14 md:pt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHead
            eyebrow="安心して読めるように"
            title="公式の情報をもとに、落ち着いて伝える。"
            sub="行事や節目の準備は、家族にとって大切な時間です。あおらず、わかりやすく、確かめられる形でまとめることを大切にしています。"
          />
          <div className="grid gap-4 grid-cols-2 lg:grid-cols-4" data-reveal>
            <Stat color="red" label="公開中の記事" value={String(articles.length)} unit="本" />
            <Stat color="yellow" label="テーマ" value={String(themes.length)} unit="つ" />
            <Stat color="green" label="とりあげる行事・節目" value={String(yearEvents.length + milestones.length)} unit="こ" />
            <Stat color="blue" label="最終更新" value={latestUpdate.slice(5).replace("-", "/")} unit={latestUpdate.slice(0, 4)} />
          </div>
          <div className="grid gap-4 md:grid-cols-3 mt-5" data-reveal>
            <Reason color="blue" icon="🏛️" title="公式の情報がもと" text="記事の内容は、各種の公式情報にもとづいて作成しています。最終的な確認は各社の公式サイトでお願いしています。" />
            <Reason color="green" icon="🗓️" title="公開日・更新日を表示" text="すべての記事に公開日と更新日をのせています。料金や条件は変わることがあるため、日付もあわせて確認できます。" />
            <Reason color="red" icon="🏷️" title="広告はわかるように" text="広告を含むページには「PR・広告」と表示しています。特定のサービスを根拠なくすすめることはしません。" />
          </div>
          <p className="text-xs mt-5" style={{ color: "var(--text-dim)" }}>
            運営：{site.owner}
            <Link href="/about/" className="font-bold hover:underline" style={{ color: "var(--accent)" }}>
              運営者情報と広告について ›
            </Link>
          </p>
        </div>
      </section>

      {/* ===== 最後のよびかけ ===== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-20" data-reveal>
        <div className="rounded-[32px] grid gap-8 md:grid-cols-[220px_1fr] items-center px-6 py-9 md:p-12 text-center md:text-left" style={{ background: "var(--yellow-soft)" }}>
          <div className="mx-auto grid place-items-center w-40 h-40 md:w-[200px] md:h-[200px] rounded-full bg-white text-7xl md:text-8xl" style={{ border: "10px solid #F3DDA8" }} aria-hidden="true">
            🎍
          </div>
          <div>
            <h2 className="text-[22px] md:text-[28px] font-black leading-relaxed">
              まずは、いちばん近い
              <br />
              行事から準備してみませんか？
            </h2>
            <p className="text-sm mt-2" style={{ color: "var(--text-dim)" }}>
              次の行事まで、あとどれくらい。早めに知っておくと、選べることが増えます。
            </p>
            <div className="mt-6 flex flex-wrap gap-3 justify-center md:justify-start">
              <Link href="/gyouji/" className="w-btn w-btn-red">📅 行事カレンダー</Link>
              <Link href="/kosodate/" className="w-btn w-btn-green">👶 子育ての節目</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function SectionHead({
  eyebrow,
  title,
  sub,
  more,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  more?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 md:mb-9" data-reveal>
      <div>
        <span className="w-eyebrow">{eyebrow}</span>
        <h2 className="text-[22px] md:text-[34px] font-black leading-normal mt-1.5">{title}</h2>
        {sub && (
          <p className="text-sm md:text-[15px] mt-1.5 max-w-2xl" style={{ color: "var(--text-dim)" }}>
            {sub}
          </p>
        )}
      </div>
      {more && (
        <Link href={more.href} className="w-btn w-btn-more self-start sm:self-auto">
          {more.label} ›
        </Link>
      )}
    </div>
  );
}

function StepBox({
  tone,
  eyebrow,
  icon,
  title,
  text,
  steps,
  cta,
}: {
  tone: "pink" | "mint";
  eyebrow: string;
  icon: string;
  title: React.ReactNode;
  text: string;
  steps: { label: string; href: string }[];
  cta: { href: string; label: string; cls: string };
}) {
  const bg = tone === "pink" ? "var(--accent-soft)" : "var(--green-soft)";
  const main = tone === "pink" ? "var(--accent)" : "var(--green)";
  return (
    <div className="relative rounded-[28px] p-6 md:p-9 overflow-hidden" style={{ background: bg }} data-reveal>
      <span className="absolute right-5 top-5 md:right-7 md:top-7 text-5xl md:text-6xl" aria-hidden="true">
        {icon}
      </span>
      <span className="w-eyebrow" style={{ color: main }}>
        {eyebrow}
      </span>
      <h3 className="text-[21px] md:text-[26px] font-black leading-normal mt-2 pr-14">{title}</h3>
      <p className="text-sm mt-3 mb-5 max-w-sm" style={{ color: "var(--text-dim)" }}>
        {text}
      </p>
      <ol className="grid gap-2 mb-6">
        {steps.map((s, i) => (
          <li key={s.href}>
            <Link href={s.href} className="flex items-center gap-2.5 bg-white rounded-full pl-1.5 pr-4 py-1.5 text-[13px] font-medium hover:shadow-md transition-shadow">
              <span className="round grid place-items-center w-6 h-6 rounded-full text-white text-[11px] font-black shrink-0" style={{ background: main }}>
                {i + 1}
              </span>
              <span className="leading-snug">{s.label}</span>
            </Link>
          </li>
        ))}
      </ol>
      <Link href={cta.href} className={`w-btn ${cta.cls}`}>
        {cta.label}
      </Link>
    </div>
  );
}

function Stat({ color, label, value, unit }: { color: string; label: string; value: string; unit: string }) {
  return (
    <div className={`c-${color} c-bg rounded-[18px] p-4 text-center`}>
      <small className="block text-xs font-medium">{label}</small>
      <b className="round c-tx text-3xl md:text-[40px] font-black leading-snug">{value}</b>
      <i className="c-tx not-italic text-[13px] font-bold ml-1">{unit}</i>
    </div>
  );
}

function Reason({ color, icon, title, text }: { color: string; icon: string; title: string; text: string }) {
  return (
    <div className={`w-card c-${color} p-5 md:p-6`}>
      <h3 className="text-[17px] font-black flex items-center gap-2.5">
        <span className="c-bg grid place-items-center w-9 h-9 rounded-xl text-lg" aria-hidden="true">
          {icon}
        </span>
        {title}
      </h3>
      <p className="text-[13px] leading-relaxed mt-2.5" style={{ color: "var(--text-dim)" }}>
        {text}
      </p>
    </div>
  );
}
