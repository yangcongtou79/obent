export type Theme = {
  slug: string;
  categorySlug: string;
  title: string;
  description: string;
};

export type Category = {
  slug: string;
  title: string;
  description: string;
};

export const categories: Category[] = [
  {
    slug: "kosodate",
    title: "子育て",
    description:
      "お宮参り・誕生日・七五三・入園入学など、子育ての節目にまつわる情報をまとめています。",
  },
  {
    slug: "gyouji",
    title: "年中行事",
    description:
      "お正月・節分・バレンタイン・こどもの日・クリスマスなど、家族で楽しむ1年の行事にまつわる情報をまとめています。",
  },
];

export const themes: Theme[] = [
  {
    slug: "photo",
    categorySlug: "kosodate",
    title: "記念写真",
    description:
      "フォトスタジオの選び方から料金の仕組み、撮影当日の流れまで、記念写真にまつわる情報をまとめています。",
  },
  {
    slug: "english",
    categorySlug: "kosodate",
    title: "子どもの英語",
    description:
      "小学校での英語学習の仕組みや、教室・オンラインの選び方など、子どもの英語にまつわる情報をまとめています。",
  },
  {
    slug: "christmas",
    categorySlug: "gyouji",
    title: "クリスマス",
    description:
      "年齢に合ったプレゼントの選び方や予算の目安など、子どもと過ごすクリスマスの準備にまつわる情報をまとめています。",
  },
  {
    slug: "omisoka",
    categorySlug: "gyouji",
    title: "大晦日",
    description:
      "年越しそばや夜の過ごし方など、子どもと迎える大晦日の準備にまつわる情報をまとめています。",
  },
  {
    slug: "shogatsu",
    categorySlug: "gyouji",
    title: "お正月",
    description:
      "お年玉の管理のしかたなど、子どもと迎えるお正月の準備にまつわる情報をまとめています。",
  },
  {
    slug: "setsubun",
    categorySlug: "gyouji",
    title: "節分",
    description:
      "豆まきの安全な楽しみ方など、子どもと迎える節分の準備にまつわる情報をまとめています。",
  },
  {
    slug: "valentine",
    categorySlug: "gyouji",
    title: "バレンタイン",
    description:
      "子どもとチョコの付き合い方や親子の手作りなど、家族で楽しむバレンタインの準備にまつわる情報をまとめています。",
  },
  {
    slug: "hinamatsuri",
    categorySlug: "gyouji",
    title: "ひな祭り",
    description:
      "ひな人形を出す日・しまう日の目安など、子どもと迎えるひな祭りの準備にまつわる情報をまとめています。",
  },
];

export function getThemesByCategory(categorySlug: string): Theme[] {
  return themes.filter((t) => t.categorySlug === categorySlug);
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getTheme(
  categorySlug: string,
  themeSlug: string
): Theme | undefined {
  return themes.find(
    (t) => t.categorySlug === categorySlug && t.slug === themeSlug
  );
}
