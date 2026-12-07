import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/content/articles";
import { articleIcon, articleUrl, themeLook } from "@/lib/look";

interface ArticleCardProps {
  article: Article;
  rank?: number;
}

export default function ArticleCard({ article, rank }: ArticleCardProps) {
  const look = themeLook[article.theme] ?? { color: "yellow", icon: "📄", label: "" };

  return (
    <article className={`c-${look.color} h-full`} data-reveal>
      <Link href={articleUrl(article)} className="w-card flex flex-col h-full overflow-hidden">
        <div className="c-bg relative grid place-items-center aspect-[16/7] sm:aspect-[16/9] text-5xl" aria-hidden="true">
          {rank !== undefined && (
            <span className="round absolute z-10 top-2.5 left-2.5 grid place-items-center w-7 h-7 rounded-full bg-white text-sm font-black shadow-sm">
              {rank}
            </span>
          )}
          {article.image ? (
            <Image
              src={article.image.fv}
              alt=""
              fill
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            (articleIcon[article.slug] ?? look.icon)
          )}
        </div>
        <div className="flex flex-col flex-1 px-4 pt-3.5 pb-4">
          {look.label && (
            <span className="c-tag round self-start text-[11px] font-bold px-2.5 py-0.5 rounded-full">{look.label}</span>
          )}
          <h3 className="text-[15px] font-bold leading-relaxed mt-2">{article.title}</h3>
          <p className="text-[13px] leading-relaxed mt-1.5" style={{ color: "var(--text-dim)" }}>
            {article.description}
          </p>
          <time dateTime={article.updatedAt} className="block mt-auto pt-3 text-xs" style={{ color: "var(--text-dim)", opacity: 0.8 }}>
            更新 {article.updatedAt.replace(/-/g, "/")}
          </time>
        </div>
      </Link>
    </article>
  );
}
