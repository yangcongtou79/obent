"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { articles } from "@/content/articles";
import { eventsInMonth, upcomingEvents, type YearEvent } from "@/content/events";
import { articleUrl, eventImage } from "@/lib/look";

// ページは前もって作られるので、まず作った日の日付で表示し、
// ブラウザで開いたときに「今日」の日付に入れかえる
function useToday(builtAt: string) {
  const [today, setToday] = useState(() => new Date(builtAt));
  useEffect(() => setToday(new Date()), []);
  return today;
}

function eventArticle(e: YearEvent) {
  return e.articleSlug ? articles.find((x) => x.slug === e.articleSlug) : undefined;
}

function articleHref(e: YearEvent) {
  const a = eventArticle(e);
  return a ? articleUrl(a) : undefined;
}

/** もうすぐの行事（あと何日かつき） */
export function UpcomingEvents({ builtAt, count = 4 }: { builtAt: string; count?: number }) {
  const today = useToday(builtAt);
  const list = upcomingEvents(today, count);

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {list.map(({ event: e, days }, i) => {
        const href = articleHref(e);
        const img = eventImage(e);
        const inner = (
          <>
            <div className="c-bg relative grid place-items-center aspect-[16/5] sm:aspect-[16/8] text-5xl rounded-t-[22px] overflow-hidden" aria-hidden="true">
              {img ? (
                <Image src={img} alt="" fill sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              ) : (
                e.icon
              )}
              {i === 0 && (
                <span className="round absolute z-10 top-2.5 left-2.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white" style={{ color: "var(--accent)" }}>
                  いちばん近い行事
                </span>
              )}
            </div>
            <div className="px-4 pt-3.5 pb-4 flex flex-col flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <p className="round text-lg font-black">{e.name}</p>
                <p className="round shrink-0 text-xs font-bold c-tx">
                  {days === 0 ? "きょう！" : (
                    <>
                      あと<span className="text-2xl font-black mx-0.5">{days}</span>日
                    </>
                  )}
                </p>
              </div>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-dim)" }}>
                {e.dateLabel}
              </p>
              <p className="text-[13px] leading-relaxed mt-2">{e.note}</p>
              {href && <span className="round mt-auto pt-3 text-xs font-bold c-tx">関連する記事を読む ›</span>}
            </div>
          </>
        );
        return (
          <div key={e.slug} className={`c-${e.color}`} data-reveal>
            {href ? (
              <Link href={href} className="w-card flex flex-col h-full">
                {inner}
              </Link>
            ) : (
              <div className="w-card flex flex-col h-full">{inner}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/** 1年の行事カレンダー（12か月のマス目。今月に印） */
export function YearCalendar({ builtAt, linkMonths = false }: { builtAt: string; linkMonths?: boolean }) {
  const today = useToday(builtAt);
  const thisMonth = today.getMonth() + 1;

  return (
    <ol className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => {
        const evs = eventsInMonth(m);
        const isNow = m === thisMonth;
        const body = (
          <>
            <div className="flex items-center justify-between">
              <p className="round font-black text-lg">
                {m}
                <span className="text-sm ml-0.5">月</span>
              </p>
              {isNow && (
                <span className="round text-[11px] font-bold px-2 py-0.5 rounded-full text-white" style={{ background: "var(--accent)" }}>
                  今月
                </span>
              )}
            </div>
            <ul className="mt-2 space-y-1">
              {evs.map((e) => {
                const img = eventImage(e);
                return (
                  <li key={e.slug} className="flex items-center gap-1.5 text-[13px] leading-snug">
                    {img ? (
                      <span className="relative shrink-0 w-6 h-6 rounded-full overflow-hidden" aria-hidden="true">
                        <Image src={img} alt="" fill sizes="24px" className="object-cover object-[70%_50%]" />
                      </span>
                    ) : (
                      <span aria-hidden="true">{e.icon}</span>
                    )}
                    <span className="font-medium">{e.name}</span>
                  </li>
                );
              })}
            </ul>
          </>
        );
        const style = isNow ? { boxShadow: "0 0 0 2.5px var(--accent), var(--shadow)" } : undefined;
        return (
          <li key={m}>
            {linkMonths ? (
              <Link href={`/gyouji/#m${m}`} className="w-card block h-full p-4" style={style}>
                {body}
              </Link>
            ) : (
              <div className="w-card h-full p-4" style={style}>
                {body}
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
