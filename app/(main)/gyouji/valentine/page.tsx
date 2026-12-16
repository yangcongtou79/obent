import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { articles } from "@/content/articles";
import ArticleCard from "@/components/ArticleCard";

const description =
  "子どもとチョコの付き合い方や親子の手作りなど、家族で楽しむバレンタインの準備にまつわる情報をまとめています。";

export const metadata: Metadata = {
  title: "バレンタイン",
  description,
  openGraph: {
    title: `バレンタイン | ${site.name}`,
    description,
    url: `${site.url}/gyouji/valentine/`,
  },
};

const flowSteps = [
  { label: "相手を決める", note: "園や学校の決まりも確認" },
  { label: "材料をそろえる", note: "小さな子にはナッツなしを" },
  { label: "親子で手作り", note: "年齢で作業を分ける" },
  { label: "材料メモ", note: "アレルギーの確認用に" },
  { label: "渡す・食べる", note: "量を決めておやつの時間に" },
];

export default function ValentinePage() {
  const list = articles.filter((a) => a.category === "gyouji" && a.theme === "valentine");

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <nav aria-label="パンくずリスト" className="text-sm mb-8" style={{ color: "var(--text-dim)" }}>
        <ol className="flex flex-wrap gap-1 items-center">
          <li><Link href="/" className="hover:underline">ホーム</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/gyouji/" className="hover:underline">年中行事</Link></li>
          <li aria-hidden="true">/</li>
          <li style={{ color: "var(--text-on)" }}>バレンタイン</li>
        </ol>
      </nav>

      <h1 className="text-2xl font-bold mb-4" style={{ color: "var(--text-on)" }}>
        バレンタイン
      </h1>
      <p className="leading-relaxed mb-10 max-w-prose" style={{ color: "var(--text-dim)" }}>
        大切な人にチョコレートや気持ちを届けるバレンタイン。親子で手作りを楽しんだり、友チョコを交換したりする家庭も。子どもと安心して楽しめるように情報をまとめています。
      </p>

      <section className="mb-12">
        <h2 className="text-lg font-semibold mb-5" style={{ color: "var(--text-on)" }}>
          バレンタインの準備の流れ
        </h2>
        <div className="overflow-x-auto -mx-4 px-4">
          <div className="flex items-start min-w-max">
            {flowSteps.map((step, i) => (
              <div key={step.label} className="flex items-center">
                <div className="flex flex-col items-center w-32">
                  <div className="c-red c-bg w-28 px-2 py-3 text-center rounded-2xl">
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
