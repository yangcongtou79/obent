import { Zen_Maru_Gothic } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/warm/Reveal";

// 見出し用の丸ゴシック（LPには読み込まない）
const round = Zen_Maru_Gothic({
  weight: ["500", "700", "900"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-round",
  preload: false,
});

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`site-warm ${round.variable}`}>
      <Header />
      <main>{children}</main>
      <Footer />
      <Reveal />
    </div>
  );
}
