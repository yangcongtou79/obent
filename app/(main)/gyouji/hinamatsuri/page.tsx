import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { articles } from "@/content/articles";
import ArticleCard from "@/components/ArticleCard";

const description =
  "ひな人形を出す日・しまう日の目安など、子どもと迎えるひな祭りの準備にまつわる情報をまとめています。";

export const metadata: Metadata = {
  title: "ひな祭り",
  description,
  openGraph: {
    title: `ひな祭り | ${site.name}`,
    description,
    url: `${site.url}/gyouji/hinamatsuri/`,
  },
};

const flowSteps = [
  { label: "飾る場所を決める", note: "日光と暖房の風をさける" },
  { label: "ひな人形を出す", note: "立春のころから" },
  { label: "ごちそうの準備", note: "ちらし寿司・はまぐりなど" },
  { label: "当日にお祝い", note: "前の晩や週末でもOK" },
  { label: "晴れた日にしまう", note: "4月上旬までを目安に" },
];

export default function HinamatsuriPage() {
  const list = articles.filter((a) => a.category === "gyouji" && a.theme === "hinamatsuri");

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <nav aria-label="パンくずリスト" className="text-sm mb-8" style={{ color: "var(--text-dim)" }}>
        <ol className="flex flex-wrap gap-1 items-center">
          <li><Link href="/" className="hover:underline">ホーム</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/gyouji/" className="hover:underline">年中行事</Link></li>
          <li aria-hidden="true">/</li>
          <li style={{ color: "var(--text-on)" }}>ひな祭り</li>
        </ol>
      </nav>

      <h1 className="text-2xl font-bold mb-4" style={{ color: "var(--text-on)" }}>
        ひな祭り
      </h1>
      <p className="leading-relaxed mb-10 max-w-prose" style={{ color: "var(--text-dim)" }}>
        女の子のすこやかな成長を願う、3月3日のひな祭り。ひな人形の出し入れからごちそうまで、あわてずに準備できるよう情報をまとめています。
      </p>

      <section className="mb-12">
        <h2 className="text-lg font-semibold mb-5" style={{ color: "var(--text-on)" }}>
          ひな祭りの準備の流れ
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
