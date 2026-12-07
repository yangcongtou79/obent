import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { articles } from "@/content/articles";
import { eventsInMonth } from "@/content/events";
import { articleUrl, eventImage } from "@/lib/look";
import { UpcomingEvents, YearCalendar } from "@/components/warm/Events";

const description =
  "お正月・節分・バレンタイン・ひな祭り・こどもの日・クリスマスなど、子育て家庭の1年の行事を月ごとにまとめています。";

export const metadata: Metadata = {
  title: "年中行事カレンダー",
  description,
  openGraph: {
    title: `年中行事カレンダー | ${site.name}`,
    description,
    url: `${site.url}/gyouji/`,
  },
};

export default function GyoujiPage() {
  const builtAt = new Date().toISOString();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <nav aria-label="パンくずリスト" className="text-sm mb-8" style={{ color: "var(--text-dim)" }}>
        <ol className="flex flex-wrap gap-1 items-center">
          <li><Link href="/" className="hover:underline">ホーム</Link></li>
          <li aria-hidden="true">/</li>
          <li style={{ color: "var(--text-on)" }}>年中行事</li>
        </ol>
      </nav>

      <span className="w-eyebrow">年中行事</span>
      <h1 className="text-[26px] md:text-[34px] font-black leading-normal mt-1.5">年中行事カレンダー</h1>
      <p className="leading-relaxed mt-3 mb-10 max-w-2xl" style={{ color: "var(--text-dim)" }}>
        子育て中の1年は、行事の準備でいそがしくなりがちです。月ごとの行事と、早めにしておくと楽になる準備をまとめました。日付は一般的な目安で、地域や園・学校によってちがうことがあります。
      </p>

      <section className="mb-14">
        <h2 className="text-xl md:text-2xl font-black mb-5">もうすぐの行事</h2>
        <UpcomingEvents builtAt={builtAt} />
      </section>

      <section className="mb-14">
        <h2 className="text-xl md:text-2xl font-black mb-5">1年の行事</h2>
        <YearCalendar builtAt={builtAt} linkMonths />
      </section>

      <section>
        <h2 className="text-xl md:text-2xl font-black mb-5">月ごとの準備メモ</h2>
        <div className="grid gap-5">
          {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
            <div key={m} id={`m${m}`} className="w-card p-5 md:p-6 scroll-mt-24">
              <h3 className="text-lg font-black">{m}月</h3>
              <ul className="mt-3 grid gap-3 md:grid-cols-2">
                {eventsInMonth(m).map((e) => {
                  const a = e.articleSlug ? articles.find((x) => x.slug === e.articleSlug) : undefined;
                  const img = eventImage(e);
                  return (
                    <li key={e.slug} className={`c-${e.color} c-bg rounded-2xl p-4 flex gap-3`}>
                      {img ? (
                        <span className="relative shrink-0 w-14 h-14 rounded-xl overflow-hidden" aria-hidden="true">
                          <Image src={img} alt="" fill sizes="56px" className="object-cover object-[70%_50%]" />
                        </span>
                      ) : (
                        <span className="text-3xl leading-none" aria-hidden="true">{e.icon}</span>
                      )}
                      <div>
                        <p className="round font-black">
                          {e.name}
                          <span className="text-xs font-bold ml-2" style={{ color: "var(--text-dim)" }}>{e.dateLabel}</span>
                        </p>
                        <p className="text-[13px] leading-relaxed mt-1">{e.note}</p>
                        {a && (
                          <Link href={articleUrl(a)} className="round inline-block mt-2 text-xs font-bold c-tx hover:underline">
                            関連する記事：{a.title} ›
                          </Link>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
