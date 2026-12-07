import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { articles } from "@/content/articles";
import ArticleCard from "@/components/ArticleCard";

const description =
  "年越しそばや夜の過ごし方など、子どもと迎える大晦日の準備にまつわる情報をまとめています。";

export const metadata: Metadata = {
  title: "大晦日",
  description,
  openGraph: {
    title: `大晦日 | ${site.name}`,
    description,
    url: `${site.url}/gyouji/omisoka/`,
  },
};

const flowSteps = [
  { label: "病院の休みを確認", note: "かかりつけの年末年始の予定" },
  { label: "#8000をメモ", note: "受付時間は都道府県ごと" },
  { label: "食べ慣れた食材で", note: "はじめての食材は平日の午前に" },
  { label: "家族の分と分ける", note: "子どもは月齢に合ったかたさ" },
  { label: "いっしょに年越し", note: "眠くなったら無理せずに" },
];

export default function OmisokaPage() {
  const list = articles.filter((a) => a.category === "gyouji" && a.theme === "omisoka");

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <nav aria-label="パンくずリスト" className="text-sm mb-8" style={{ color: "var(--text-dim)" }}>
        <ol className="flex flex-wrap gap-1 items-center">
          <li><Link href="/" className="hover:underline">ホーム</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/gyouji/" className="hover:underline">年中行事</Link></li>
          <li aria-hidden="true">/</li>
          <li style={{ color: "var(--text-on)" }}>大晦日</li>
        </ol>
      </nav>

      <h1 className="text-2xl font-bold mb-4" style={{ color: "var(--text-on)" }}>
        大晦日
      </h1>
      <p className="leading-relaxed mb-10 max-w-prose" style={{ color: "var(--text-dim)" }}>
        1年のしめくくりの大晦日。大掃除や年越しそばなど、家族の予定がつまった1日を、子どもと落ち着いて過ごせるよう情報をまとめています。
      </p>

      <section className="mb-12">
        <h2 className="text-lg font-semibold mb-5" style={{ color: "var(--text-on)" }}>
          大晦日までの準備の流れ
        </h2>
        <div className="overflow-x-auto -mx-4 px-4">
          <div className="flex items-start min-w-max">
            {flowSteps.map((step, i) => (
              <div key={step.label} className="flex items-center">
                <div className="flex flex-col items-center w-32">
                  <div className="c-purple c-bg w-28 px-2 py-3 text-center rounded-2xl">
                    <span className="text-xs font-semibold leading-tight" style={{ color: "var(--text-on)" }}>
                      {step.label}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-center leading-snug px-1" style={{ color: "var(--text-dim)" }}>
                    {step.note}
                  </p>
                </div>
                {i < flowSteps.length - 1 && (
                  <svg className="flex-shrink-0 w-6 h-6 -mt-6" style={{ color: "var(--text-dim)" }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-4" style={{ color: "var(--text-on)" }}>
          記事一覧
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {list.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>
    </div>
  );
}
