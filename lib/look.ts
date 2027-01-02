import { articles } from "@/content/articles";

// 見た目だけの設定（テーマごとの色と絵文字、記事ごとの絵文字）
export type ColorKey = "red" | "green" | "blue" | "yellow" | "purple";

export const themeLook: Record<string, { color: ColorKey; icon: string; label: string }> = {
  photo: { color: "red", icon: "📷", label: "記念写真" },
  english: { color: "blue", icon: "🔤", label: "子どもの英語" },
  christmas: { color: "green", icon: "🎄", label: "クリスマス" },
  omisoka: { color: "purple", icon: "🎆", label: "大晦日" },
  shogatsu: { color: "red", icon: "🎍", label: "お正月" },
  setsubun: { color: "yellow", icon: "👹", label: "節分" },
  valentine: { color: "red", icon: "🍫", label: "バレンタイン" },
  hinamatsuri: { color: "purple", icon: "🎎", label: "ひな祭り" },
};

export const articleIcon: Record<string, string> = {
  timing: "🗓️",
  cost: "💴",
  plan: "📋",
  school: "🏫",
  compare: "⚖️",
  consultation: "💬",
  present: "🎁",
  soba: "🍜",
  otoshidama: "🧧",
  mamemaki: "🫘",
  choco: "🍫",
  kazari: "🎄",
  yofukashi: "🌙",
  osechi: "🍱",
  ehomaki: "🍣",
  eisei: "🧼",
  osouji: "🧹",
  kisei: "🚗",
  oni: "👹",
  tomochoco: "💝",
  kyubyou: "🤒",
  screentime: "🎮",
  yurai: "📅",
  hinakazari: "🎎",
};

export function articleUrl(a: { category: string; theme: string; slug: string }) {
  return `/${a.category}/${a.theme}/guide/${a.slug}/`;
}

/** 行事の記事に画像があれば、その画像のパス（なければ undefined → 絵文字を出す） */
export function eventImage(e: { articleSlug?: string }) {
  if (!e.articleSlug) return undefined;
  return articles.find((x) => x.slug === e.articleSlug)?.image?.fv;
}
