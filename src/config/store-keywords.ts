// How shoppers word their search for each store's codes, so the store page uses their words.
// Read on SEARCH_WORDS_CHECKED from Google's suggestions (US) for "<brand> ", "<brand> coupon", "<brand> promo" and
// "<brand> discount", and from the queries in Search Console. The two words go in the title and H1
// ("FANG NYC Coupon & Discount Code: 15% Off"), the third in the description, so one page matches all three wordings.
// Stores not listed use Discount & Coupon: Keyword Planner (US, 2026-11-11) showed "<brand> discount code" searched
// most (watchdives 110 a month vs 20 for "promo code", jennibag 90 vs 10).
// `name`: the brand as people type it, when that differs from the store's name in the sheet; used in the title and H1.
// The user asked on 2026-12-08 to put the brands' searched keywords on the pages to get more clicks.

export type CodeWord = "Coupon" | "Promo" | "Discount";

export const SEARCH_WORDS_CHECKED = "2026-12-08";

export const DEFAULT_WORDS: [CodeWord, CodeWord] = ["Discount", "Coupon"];

export const SEARCH_WORDS: Record<string, { words: [CodeWord, CodeWord]; name?: string }> = {
  // Search Console: "fang nyc coupon" (18 impressions), "fang coupon code first order".
  "fang-nyc": { words: ["Coupon", "Discount"] },
  // Suggestions are all "godiva secret wigs …"; Search Console: "godiva coupon codes".
  "godiva-s-secret": { words: ["Coupon", "Discount"], name: "Godiva's Secret Wigs" },
  "im-peccable-chicken": { words: ["Coupon", "Discount"] },
  imagix: { words: ["Coupon", "Promo"] },
  // Suggestions: "lovful nails", "lovful nails coupon", "lovful nails discount code".
  lovful: { words: ["Discount", "Coupon"], name: "Lovful Nails" },
  "maestri-house": { words: ["Coupon", "Promo"] },
  // Suggestions (2026-12-09): "my cluck hut coupon code" ranks above "… discount code"; Search Console: "cluckin coupon code" (1 click).
  "my-cluck-hut": { words: ["Coupon", "Discount"] },
  ocoopa: { words: ["Coupon", "Discount"] },
  ododos: { words: ["Coupon", "Discount"] },
  "pj-paul-jones": { words: ["Coupon", "Discount"] },
  "sodapup-true-dogs-llc": { words: ["Coupon", "Discount"] },
  "supreme-hair-and-beauty": { words: ["Coupon", "Promo"] },
  "cowboy-colostrum": { words: ["Discount", "Promo"] },
  drleo: { words: ["Discount", "Promo"] },
  // "zuma nutrition promo code" is the only code search in the top suggestions; Search Console: "… discount code".
  "zuma-nutrition": { words: ["Promo", "Discount"] },
  // Suggestions (2026-12-10): "griffys coupon code"; nothing for "griffys discount" or "griffys promo".
  "griffy-s-organics": { words: ["Coupon", "Discount"] },
  // Suggestions (2026-12-10): "tabasquishy promo code" ranks above "tabasquishy discount" under "tabasquishy ".
  tabasquishy: { words: ["Promo", "Discount"] },
  // Suggestions (2026-12-17): "sjcam coupon", "sjcam coupon code"; only "sjcam discount code"; nothing for "sjcam promo".
  sjcam: { words: ["Coupon", "Discount"] },
  // Suggestions (2026-12-17): every "magiclight ai …" suggestion writes it as one word, as the brand does; coupon, promo and discount tie.
  "magic-light-ai": { words: ["Discount", "Coupon"], name: "Magiclight AI" },
  // Suggestions (2026-12-13): "santa barbara chocolate coupon code" and "… coupon" under the brand; "… promo code" and "… promo" vs only "… discount code".
  "premium-cocoa-powder-suppliers": { words: ["Coupon", "Promo"] },
  // Suggestions (2026-12-23): "sunrise flour mill coupon code first order", "… coupon code", "… coupon", "… coupon code free shipping"; "… discount code", "… discount"; only "… promo code", "… promo".
  "sunrise-flour-mill": { words: ["Coupon", "Discount"] },
};

const ALL: CodeWord[] = ["Discount", "Coupon", "Promo"];

/** The two title words, the third word for the description, and the brand name as people search it. */
export function searchWords(slug: string) {
  const entry = SEARCH_WORDS[slug];
  const words = entry?.words ?? DEFAULT_WORDS;
  return { words, third: ALL.find((w) => !words.includes(w))!, name: entry?.name };
}
