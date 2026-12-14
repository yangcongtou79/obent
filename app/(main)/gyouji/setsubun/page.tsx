import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { articles } from "@/content/articles";
import ArticleCard from "@/components/ArticleCard";

const description =
  "豆まきの安全な楽しみ方など、子どもと迎える節分の準備にまつわる情報をまとめています。";

export const metadata: Metadata = {
  title: "節分",
  description,
  openGraph: {
    title: `節分 | ${site.name}`,
    description,
    url: `${site.url}/gyouji/setsubun/`,
  },
};

const flowSteps = [
  { label: "やり方を決める", note: "豆か、個包装か、紙の豆か" },
  { label: "部屋を片づける", note: "家具をよけて広く" },
  { label: "鬼は外！", note: "お面で走りまわらない" },
  { label: "すぐに片づけ", note: "落ちた豆を残さない" },
  { label: "恵方巻き", note: "子どもには小さく切って" },
];

export default function SetsubunPage() {
  const list = articles.filter((a) => a.category === "gyouji" && a.theme === "setsubun");

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <nav aria-label="パンくずリスト" className="text-sm mb-8" style={{ color: "var(--text-dim)" }}>
        <ol className="flex flex-wrap gap-1 items-center">
          <li><Link href="/" className="hover:underline">ホーム</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/gyouji/" className="hover:underline">年中行事</Link></li>
          <li aria-hidden="true">/</li>
          <li style={{ color: "var(--text-on)" }}>節分</li>
        </ol>
      </nav>

      <h1 className="text-2xl font-bold mb-4" style={{ color: "var(--text-on)" }}>
        節分
      </h1>
      <p className="leading-relaxed mb-10 max-w-prose" style={{ color: "var(--text-dim)" }}>
        「鬼は外、福は内」の豆まきと恵方巻きで、1年の元気を願う節分。小さな子どもがいる家庭でも、安心して楽しめるように情報をまとめています。
      </p>

      <section className="mb-12">
        <h2 className="text-lg font-semibold mb-5" style={{ color: "var(--text-on)" }}>
          節分の豆まきの流れ
        </h2>
        <div className="overflow-x-auto -mx-4 px-4">
          <div className="flex items-start min-w-max">
            {flowSteps.map((step, i) => (
              <div key={step.label} className="flex items-center">
                <div className="flex flex-col items-center w-32">
                  <div className="c-yellow c-bg w-28 px-2 py-3 text-center rounded-2xl">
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
