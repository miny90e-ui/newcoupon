import type { ShopperReviews } from "@/config/shopper-reviews";
import { liveWays, type StoreFacts } from "@/config/store-facts";
import { DEFAULT_WORDS, type CodeWord } from "@/config/store-keywords";
import { formatDate } from "@/lib/utils";

// Search wording for store pages.
// A store page answers "<store> discount code" (someone ready to buy); its article answers "how to save at <store>"
// (someone still finding out). Promo code, coupon code and discount code mean the same thing to Google, so one
// page per store targets all three and the article targets a different question, instead of both chasing one keyword.
// The title and H1 carry the two wordings shoppers type most for that brand ("FANG NYC Coupon & Discount Code"), the
// description the third, per config/store-keywords.ts (Google's suggestions and Search Console, 2026-12-08; the
// user asked for the brands' searched keywords on 2026-12-08). Before that every title led with "Discount Code"
// alone, from Keyword Planner (US): watchdives 110 a month vs 20 for "promo code", jennibag 90 vs 10.

type Offer = { code: string | null; discountLabel: string | null; title: string };

/** The id of a store's card on /savings-tips. It was the address of the store's article, which now redirects to the store page. */
export const savingsSlug = (storeSlug: string) => `how-to-save-at-${storeSlug}`;

/** "10% OFF" → "10% Off", "12%" → "12% Off", "FREE SHIP" → "Free Shipping". */
export function labelWords(label: string) {
  if (/^free ship/i.test(label)) return "Free Shipping";
  const words = label.toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase());
  return /^(\d+\s*%|\$\d+)$/.test(words.trim()) ? `${words.trim()} Off` : words;
}

const pct = (l: string) => Number(l.match(/^(\d+)\s*%/)?.[1] ?? 0);
const usd = (l: string) => Number(l.match(/^\$(\d+)/)?.[1] ?? 0);

/** The offer to lead with: codes before deals, then the biggest percentage, then the biggest dollar amount. */
export function headlineOffer<T extends Offer>(offers: T[]): T | undefined {
  return offers
    .filter((o) => o.discountLabel)
    .sort((a, b) => Number(!!b.code) - Number(!!a.code) || pct(b.discountLabel!) - pct(a.discountLabel!) || usd(b.discountLabel!) - usd(a.discountLabel!))[0];
}

const isFreeShipping = (o: Offer) => /free ship/i.test(`${o.discountLabel} ${o.title}`);

/** "Comenii Discount Code: 10% Off": the store page's keyword and its best discount, used as its H1 and to start its title. */
export function storeHeading(name: string, offers: Offer[], codeWords: [CodeWord, CodeWord] = DEFAULT_WORDS) {
  const top = headlineOffer(offers);
  const words = top?.discountLabel ? labelWords(top.discountLabel) : null;
  // A store with no code keeps "Coupons": a title promising a promo code it doesn't have would mislead.
  const kind = offers.some((o) => o.code) ? `${codeWords[0]} & ${codeWords[1]} Code` : "Coupons";
  return words ? `${name} ${kind}: ${words}` : `${name} Discount Codes & Coupons`;
}

const shortMonth = (d: Date) => new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" }).format(d);

/** What else the page answers, in the words people search next to the brand ("reviews", "free shipping", …). */
function pageTopics(facts: StoreFacts | undefined, reviews: ShopperReviews | undefined) {
  const topics: string[] = [];
  if (reviews?.sources.length) topics.push("reviews");
  if (facts?.shipping) topics.push(/free/i.test(facts.shipping) ? "free shipping" : "shipping");
  for (const w of liveWays(facts)) if (w.q && topics.length < 3) topics.push(w.title.toLowerCase());
  if (facts?.returns && topics.length < 3) topics.push("returns");
  return topics.slice(0, 3);
}

const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

/**
 * Title and description for a store page: the brand and the searched code wordings first, then the discount and the
 * date, like the pages that rank for it. A code the weekly check tested says so, with the day; the description ends
 * with the other questions the page answers, in searched words.
 */
export function storeMeta({
  name,
  offers,
  codeWords = DEFAULT_WORDS,
  thirdWord = "Promo",
  searchName,
  testedOn,
  facts,
  reviews,
}: {
  name: string;
  offers: Offer[];
  codeWords?: [CodeWord, CodeWord];
  thirdWord?: CodeWord;
  /** The brand as people type it (config/store-keywords.ts), for the title */
  searchName?: string;
  testedOn?: Date | null;
  facts?: StoreFacts;
  reviews?: ShopperReviews;
}) {
  const top = headlineOffer(offers);
  const hasCode = offers.some((o) => o.code);
  const words = top?.discountLabel ? labelWords(top.discountLabel) : null;
  const heading = storeHeading(searchName ?? name, offers, codeWords);
  const title = hasCode && testedOn ? `${heading} (Tested ${shortMonth(testedOn)})` : `${heading} — ${shortMonth(new Date())}`;
  const topics = pageTopics(facts, reviews);
  const also = topics.length ? ` Also here: ${name} ${list(topics)}.` : "";
  const third = thirdWord.toLowerCase();
  // "Save $10 at X", "Get free shipping at X"
  const lead = !words ? "Save" : /\s+off$/i.test(words) ? `Save ${words.replace(/\s+off$/i, "")}` : `Get ${words.toLowerCase()}`;
  const description = hasCode
    ? testedOn
      ? `${name} ${third} code${words ? ` for ${words.toLowerCase()}` : ""}, tested in the store's own cart on ${formatDate(testedOn)} and working on a first order.${also}`
      : `${lead} at ${name} with this ${third} code, checked against the store's cart.${also}`
    : words
      ? `${words} at ${name}, no promo code needed: every ${name} coupon and deal in one place.${also}`
      : `The latest ${name} coupon codes, promo codes and deals, verified by Offers Coupon.${also}`;
  return { title, description };
}

const rating = (r: number) => r.toFixed(Math.round(r * 100) % 10 ? 2 : 1);

/**
 * The questions shoppers ask about a store (Google's "People also ask" and suggestions), answered only with what we
 * know: the live offers, the shop's own products, its own shipping and return policies and the public ratings.
 * A question we can't answer truthfully is left out.
 */
export function storeFaq({
  name,
  intro,
  offers,
  reviews,
  facts,
  testedOn,
  codeWords = DEFAULT_WORDS,
}: {
  name: string;
  intro: string | null;
  offers: Offer[];
  reviews: ShopperReviews | undefined;
  facts?: StoreFacts;
  /** The day the weekly check last tried this store's codes in its cart, if it did. */
  testedOn?: Date | null;
  codeWords?: [CodeWord, CodeWord];
}) {
  const faq: { q: string; a: string }[] = [];
  const top = headlineOffer(offers);
  const code = offers.find((o) => o.code);

  if (code) {
    faq.push({
      q: `Does ${name} have a promo code right now?`,
      a: `Yes${code.discountLabel ? `, one for ${labelWords(code.discountLabel).toLowerCase()}` : ""}. Tap Get Code to see it; ${name} opens in a new tab so you can shop while the code stays on this page.`,
    });
    faq.push({
      q: `How do I use a promo code at ${name}?`,
      a: `Tap Get Code and copy the code. Add what you want to your ${name} cart, paste the code in the discount code box at checkout and tap Apply. The discount shows before you pay.`,
    });
    // "<brand> discount code first order" is among the most common suggestions; the weekly test is a new cart, so a
    // tested code is known to work on a first order. A store's own first-order offer answers it instead (its way's q).
    const firstOrderWay = liveWays(facts).some((w) => w.q && /first/i.test(w.q));
    if (testedOn && code.discountLabel && !firstOrderWay) {
      faq.push({
        q: `Is there a ${name} ${codeWords[0].toLowerCase()} code for a first order?`,
        a: `Yes: the code on this page gives ${labelWords(code.discountLabel).toLowerCase()} and works on a first order. We tested it in a new ${name} cart on ${formatDate(testedOn)}.`,
      });
    }
  } else if (top) {
    faq.push({
      q: `Do I need a promo code for ${name}?`,
      a: `Not right now: ${top.title.charAt(0).toLowerCase() + top.title.slice(1)}. Tap Get Deal to go to ${name}; the offer applies without a code.`,
    });
  }

  const ship = offers.find(isFreeShipping);
  // The store's own policy says more than the offer's title (times, costs below the minimum), so it answers when we have it.
  if (facts?.shipping) {
    faq.push({
      q: /free/i.test(facts.shipping) ? `Does ${name} offer free shipping?` : `How does ${name} shipping work?`,
      a: facts.shipping,
    });
  } else if (ship) faq.push({ q: `Does ${name} offer free shipping?`, a: `Yes: ${ship.title.charAt(0).toLowerCase() + ship.title.slice(1)}.` });

  for (const w of liveWays(facts)) if (w.q) faq.push({ q: w.q, a: w.text });

  if (reviews?.sources.length) {
    const lines = reviews.sources.map((s) =>
      s.product
        ? `${s.product} is rated ${rating(s.rating)}/5 from ${s.count.toLocaleString("en-US")} reviews on ${s.site}`
        : `${name} is rated ${rating(s.rating)}/5 from ${s.count.toLocaleString("en-US")} reviews on ${s.site}`
    );
    faq.push({ q: `What do ${name} reviews say?`, a: `${lines.join(", and ")}.${reviews.liked ? ` ${reviews.liked}` : ""}` });
  }

  if (facts?.returns) faq.push({ q: `What is ${name}'s return policy?`, a: facts.returns });

  if (intro) faq.push({ q: `What does ${name} sell?`, a: intro });

  if (code) {
    faq.push({
      q: `How often are ${name} codes checked?`,
      a: `Every week. We fill a cart at ${name}, apply each code and note what it takes off, so the discount shown here is what the code really gives.${testedOn ? ` The last check was on ${formatDate(testedOn)}.` : ""}`,
    });
  }
  return faq;
}

/**
 * A category page with fewer stores than this is too thin to stand as a search result (Search Console showed
 * Travel with one store and Sports with two as "discovered – not indexed"). It stays on the site for shoppers,
 * but is noindex and left out of the sitemap until it has more stores.
 */
export const MIN_INDEXED_CATEGORY_STORES = 3;
