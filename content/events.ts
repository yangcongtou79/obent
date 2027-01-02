// 年中行事のデータ（行事カレンダー・「もうすぐの行事」で使う）
// 日付の決まり方：
//   fixed   … 毎年同じ日（例：12/25）
//   nth     … 「〇月の第n△曜日」（例：母の日＝5月の第2日曜）
//   none    … 日付が決まっていない（例：運動会）。あと何日かは出さない
import type { ColorKey } from "@/lib/look";

export type EventDate =
  | { kind: "fixed"; month: number; day: number }
  | { kind: "nth"; month: number; nth: number; weekday: number } // weekday: 0=日 … 6=土
  | { kind: "none"; month: number };

export type YearEvent = {
  slug: string;
  name: string;
  icon: string;
  color: ColorKey;
  date: EventDate;
  dateLabel: string;
  note: string; // ママ目線の準備メモ
  articleSlug?: string; // 関連する記事があるとき
};

export const yearEvents: YearEvent[] = [
  { slug: "shogatsu", name: "お正月", icon: "🎍", color: "red", date: { kind: "fixed", month: 1, day: 1 }, dateLabel: "1月1日", note: "おせち・お年玉・初詣。人気のおせちは秋ごろから予約がはじまります。", articleSlug: "otoshidama" },
  { slug: "setsubun", name: "節分", icon: "👹", color: "yellow", date: { kind: "fixed", month: 2, day: 3 }, dateLabel: "2月3日ごろ", note: "豆まきと恵方巻き。小さな子は豆をのどにつまらせないよう気をつけて。", articleSlug: "mamemaki" },
  { slug: "valentine", name: "バレンタイン", icon: "🍫", color: "red", date: { kind: "fixed", month: 2, day: 14 }, dateLabel: "2月14日", note: "親子で手づくりチョコを楽しむ家庭も。材料は早めにそろえておくと安心。", articleSlug: "choco" },
  { slug: "hinamatsuri", name: "ひな祭り", icon: "🎎", color: "purple", date: { kind: "fixed", month: 3, day: 3 }, dateLabel: "3月3日", note: "ひな人形は立春のころから飾りはじめる家庭が多い行事です。", articleSlug: "hinakazari" },
  { slug: "whiteday", name: "ホワイトデー", icon: "🍬", color: "blue", date: { kind: "fixed", month: 3, day: 14 }, dateLabel: "3月14日", note: "バレンタインのお返し。子ども同士のやりとりも増える時期です。" },
  { slug: "nyuen", name: "入園・入学", icon: "🌸", color: "green", date: { kind: "none", month: 4 }, dateLabel: "4月", note: "持ち物の名前つけや通園・通学グッズは3月中にそろえると落ち着けます。" },
  { slug: "kodomonohi", name: "こどもの日", icon: "🎏", color: "blue", date: { kind: "fixed", month: 5, day: 5 }, dateLabel: "5月5日", note: "こいのぼりや五月人形、かしわもちで子どもの成長をお祝い。" },
  { slug: "hahanohi", name: "母の日", icon: "💐", color: "red", date: { kind: "nth", month: 5, nth: 2, weekday: 0 }, dateLabel: "5月の第2日曜", note: "子どもと一緒に、おばあちゃんへのプレゼントを選ぶ家庭も。" },
  { slug: "chichinohi", name: "父の日", icon: "👔", color: "blue", date: { kind: "nth", month: 6, nth: 3, weekday: 0 }, dateLabel: "6月の第3日曜", note: "子どもの似顔絵や手紙を添えると、記念にも残ります。" },
  { slug: "tanabata", name: "七夕", icon: "🎋", color: "green", date: { kind: "fixed", month: 7, day: 7 }, dateLabel: "7月7日", note: "短冊に願いごと。園や学校の行事になっていることも多い日です。" },
  { slug: "natsuyasumi", name: "夏休み", icon: "🍉", color: "yellow", date: { kind: "none", month: 7 }, dateLabel: "7月下旬〜8月", note: "毎日のお昼ごはん、自由研究、旅行。始まる前に段取りを決めておくと楽に。" },
  { slug: "obon", name: "お盆", icon: "🏮", color: "purple", date: { kind: "fixed", month: 8, day: 13 }, dateLabel: "8月13日〜16日ごろ", note: "帰省や親戚の集まり。手みやげや移動の準備は早めに。" },
  { slug: "keironohi", name: "敬老の日", icon: "🍵", color: "green", date: { kind: "nth", month: 9, nth: 3, weekday: 1 }, dateLabel: "9月の第3月曜", note: "祖父母へのプレゼントや、子どもからの手紙を贈る日に。" },
  { slug: "undoukai", name: "運動会", icon: "🏃", color: "yellow", date: { kind: "none", month: 9 }, dateLabel: "9〜10月ごろ", note: "お弁当と、写真・動画の準備。場所取りのルールも先に確認を。" },
  { slug: "halloween", name: "ハロウィン", icon: "🎃", color: "yellow", date: { kind: "fixed", month: 10, day: 31 }, dateLabel: "10月31日", note: "仮装の衣装は10月中旬までに。お菓子の配り方も家族で決めておくと安心。" },
  { slug: "shichigosan", name: "七五三", icon: "👘", color: "red", date: { kind: "fixed", month: 11, day: 15 }, dateLabel: "11月15日", note: "記念写真は前撮り・当日・後撮りから選べます。秋の土日は早めの予約を。", articleSlug: "timing" },
  { slug: "christmas", name: "クリスマス", icon: "🎄", color: "green", date: { kind: "fixed", month: 12, day: 25 }, dateLabel: "12月25日", note: "プレゼントとケーキ。人気のおもちゃは品切れになることもあります。", articleSlug: "present" },
  { slug: "omisoka", name: "大晦日", icon: "🎆", color: "purple", date: { kind: "fixed", month: 12, day: 31 }, dateLabel: "12月31日", note: "大掃除と年越しそば。おせちの受け取り日もここで確認。", articleSlug: "soba" },
];

/** その年の行事の日付（日付が決まっていない行事は null） */
export function eventDateInYear(e: YearEvent, year: number): Date | null {
  const d = e.date;
  if (d.kind === "fixed") return new Date(year, d.month - 1, d.day);
  if (d.kind === "nth") {
    const first = new Date(year, d.month - 1, 1);
    const offset = (d.weekday - first.getDay() + 7) % 7;
    return new Date(year, d.month - 1, 1 + offset + (d.nth - 1) * 7);
  }
  return null;
}

/** 今日から見て、これから来る行事を近い順に（今日の行事もふくむ） */
export function upcomingEvents(today: Date, count: number) {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const list = yearEvents
    .map((e) => {
      let date = eventDateInYear(e, start.getFullYear());
      if (date && date < start) date = eventDateInYear(e, start.getFullYear() + 1);
      return date ? { event: e, date, days: Math.round((date.getTime() - start.getTime()) / 86400000) } : null;
    })
    .filter((x): x is { event: YearEvent; date: Date; days: number } => x !== null)
    .sort((a, b) => a.days - b.days);
  return list.slice(0, count);
}

export function eventsInMonth(month: number) {
  return yearEvents.filter((e) => e.date.month === month);
}
