"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import LogoMark from "@/components/warm/LogoMark";

const nav = [
  { href: "/kosodate/", label: "子育ての節目" },
  { href: "/gyouji/", label: "年中行事" },
  { href: "/#calendar", label: "行事カレンダー" },
  { href: "/#articles", label: "記事一覧" },
  { href: "/about/", label: "運営者情報" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className="sticky top-0 z-50 transition-shadow"
      style={{
        background: "rgba(255,249,239,.92)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        borderBottom: `1px solid ${scrolled || open ? "var(--border)" : "transparent"}`,
        boxShadow: scrolled ? "0 4px 16px rgba(74,63,58,.05)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.name} トップへ`}>
          <LogoMark />
          <span>
            <span className="round block text-xl font-black leading-tight">{site.name}</span>
            <span className="block text-[10px] tracking-[0.12em]" style={{ color: "var(--text-dim)" }}>
              家族の行事と子どもの節目
            </span>
          </span>
        </Link>

        <nav aria-label="グローバルナビゲーション" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="round block text-sm font-bold px-3 py-2 rounded-full transition-colors hover:bg-[var(--bg-soft)] hover:text-[var(--accent)]"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="ml-auto lg:hidden grid place-items-center w-10 h-10 rounded-xl bg-white"
          style={{ border: "1.5px solid var(--border)" }}
          aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4A3F3A" strokeWidth="2.2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav aria-label="メニュー" className="lg:hidden px-4 pb-4">
          <ul className="grid gap-2">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="round block font-bold px-4 py-3 rounded-2xl bg-white" onClick={() => setOpen(false)}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
