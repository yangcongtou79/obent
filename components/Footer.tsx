import Link from "next/link";
import { site } from "@/lib/site";
import { articles } from "@/content/articles";
import { articleUrl } from "@/lib/look";
import { yearEvents } from "@/content/events";
import LogoMark from "@/components/warm/LogoMark";
import { TownStrip } from "@/components/warm/Illustrations";

export default function Footer() {
  const photo = articles.filter((a) => a.theme === "photo");
  const english = articles.filter((a) => a.theme === "english");

  return (
    <footer className="mt-24" style={{ background: "var(--bg-soft)" }}>
      <TownStrip />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <LogoMark />
              <span className="round text-xl font-black">{site.name}</span>
            </Link>
            <p className="round font-black text-lg mt-4 leading-relaxed">家族の行事と子どもの節目を、<br />ちゃんと楽しむ。</p>
            <p className="text-xs mt-2 leading-relaxed" style={{ color: "var(--text-dim)" }}>
              お正月やクリスマスなどの年中行事と、七五三・入園入学など子育ての節目にまつわる情報をまとめた情報サイトです。
            </p>
          </div>
          <FooterCol
            title="年中行事"
            links={[
              { href: "/gyouji/", label: "年中行事カレンダー" },
              ...["shogatsu", "valentine", "kodomonohi", "christmas"].map((slug) => {
                const e = yearEvents.find((x) => x.slug === slug)!;
                return { href: `/gyouji/#m${e.date.month}`, label: `${e.name}の準備` };
              }),
            ]}
          />
          <FooterCol title="記念写真" links={photo.map((a) => ({ href: articleUrl(a), label: a.title }))} />
          <FooterCol title="子どもの英語" links={english.map((a) => ({ href: articleUrl(a), label: a.title }))} />
          <FooterCol
            title="サイトについて"
            links={[
              { href: "/about/", label: "運営者情報" },
              { href: "/privacy/", label: "プライバシーポリシー" },
              { href: "/kosodate/", label: "テーマ一覧" },
            ]}
          />
        </div>
        <p className="text-xs py-4" style={{ color: "var(--text-dim)", borderTop: "1px solid var(--border)" }}>
          当サイトは広告を利用しています。料金やサービスの内容は変わることがあるため、最新の情報は各社の公式サイトでご確認ください。
        </p>
        <p className="text-center text-xs pb-8" style={{ color: "var(--text-dim)", opacity: 0.8 }}>
          &copy; {new Date().getFullYear()} {site.owner}
        </p>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="round text-sm font-bold mb-3 flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--accent)" }} />
        {title}
      </p>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-[13px] leading-snug hover:text-[var(--accent)]" style={{ color: "var(--text-dim)" }}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
