// What real shoppers say about the stores we have codes for, shown on /savings-tips.
// Every number comes from a public review page (linked), never from us; "checked" is the day it was read.
// Rule: list every source with 10+ reviews, good or bad, and sum up what reviewers say in our own words
// (no copied review text). Stores with no such source go in NOT_ENOUGH_REVIEWS. Refreshed weekly.

export type ReviewSource = {
  /** e.g. "Trustpilot", "Judge.me", or the store's own site for a product's reviews */
  site: string;
  rating: number;
  count: number;
  url: string;
  /** Set when the rating is for one product rather than the whole store */
  product?: string;
};

export type ShopperReviews = { sources: ReviewSource[]; liked?: string; disliked?: string };

export const REVIEWS_CHECKED = "2026-12-20";

/** Keyed by store slug, in the order shown. */
export const SHOPPER_REVIEWS: Record<string, ShopperReviews> = {
  watchdives: {
    sources: [{ site: "Trustpilot", rating: 4.8, count: 440, url: "https://www.trustpilot.com/review/watchdives.com" }],
    liked: "Watches that feel well finished for the price, careful packaging and helpful support. The latest reviews are almost all 5-star.",
  },
  "my-cluck-hut": {
    sources: [{ site: "Judge.me", rating: 4.97, count: 3405, url: "https://judge.me/reviews/stores/mycluckhut.com" }],
    liked: "The soap bars are the most reviewed items, and each best-selling scent is rated 4.9 or higher.",
  },
  jennibag: {
    sources: [
      { site: "Judge.me", rating: 4.85, count: 53324, url: "https://judge.me/reviews/stores/jennibag.com" },
      { site: "Trustpilot", rating: 2.9, count: 428, url: "https://www.trustpilot.com/review/jennibag.com" },
    ],
    liked: "Fits under the seat as a personal item, so many travellers skip the carry-on fee.",
    disliked: "Recent Trustpilot reviews mention orders still missing after about a month and a compression bag that did not work well.",
  },
  "sodapup-true-dogs-llc": {
    sources: [{ site: "Judge.me", rating: 4.85, count: 1106, url: "https://judge.me/reviews/stores/sodapup.com" }],
    liked: "Lick mats and slow-feeder trays, the best sellers, are rated 4.8 to 5 by buyers.",
  },
  comenii: {
    sources: [{ site: "Trustpilot", rating: 3.9, count: 305, url: "https://www.trustpilot.com/review/comenii.com" }],
    liked: "Soft, light fabric that holds up, a good fit and handy pockets for long shifts.",
    disliked: "Some buyers waited a long time for delivery or found returns hard.",
  },
  "atk-gaming-gear": {
    sources: [{ site: "Trustpilot", rating: 4.0, count: 394, url: "https://www.trustpilot.com/review/atk.store" }],
    liked: "Very light mice, solid build and fair prices, with discounts through the year.",
    disliked: "Most of the latest reviews are about orders that arrived late or not at all, and one buyer got the wrong item.",
  },
  drleo: {
    sources: [
      {
        site: "drleo.com",
        product: "Deep Pore Clay Mask",
        rating: 4.8,
        count: 372,
        url: "https://drleo.com/products/dr-leo-amazon-white-deep-pore-cleansing-purifying-clay-mask",
      },
      {
        site: "drleo.com",
        product: "Acne Buster",
        rating: 4.9,
        count: 25069,
        url: "https://drleo.com/products/acne-buster",
      },
    ],
  },
  "supreme-hair-and-beauty": {
    sources: [
      {
        site: "supremebeauty.com",
        product: "Carotone Clarifying Cream",
        rating: 4.9,
        count: 92,
        url: "https://www.supremebeauty.com/products/natural-glow-carotone-clarifying-cream-choose-your-size",
      },
    ],
  },
  "godiva-s-secret": {
    sources: [{ site: "Trustpilot", rating: 2.9, count: 49, url: "https://www.trustpilot.com/review/godivassecretwigs.com" }],
    liked: "Easy, wearable wigs and friendly help over the phone.",
    disliked: "Some dislike the return policy or the shipping and import costs, and a few got a wig or item that didn't match what they ordered.",
  },
  trivita: {
    sources: [
      { site: "trivita.com", product: "Nopalea", rating: 4.7, count: 175, url: "https://www.trivita.com/products/nopalea" },
      { site: "trivita.com", product: "Slow Dissolve Super B-12", rating: 4.8, count: 71, url: "https://www.trivita.com/products/slow-dissolve-super-b-12" },
    ],
  },
  "matcha-sunday": {
    sources: [{ site: "Judge.me", rating: 4.89, count: 164, url: "https://judge.me/reviews/stores/matchasunday.com" }],
    liked: "Buyers like the bright green colour and smooth, creamy taste, in drinks and in baking.",
  },
  lovful: {
    sources: [
      { site: "Judge.me", rating: 4.91, count: 2042, url: "https://judge.me/reviews/stores/lovful.com" },
      { site: "Trustpilot", rating: 2.7, count: 24, url: "https://www.trustpilot.com/review/lovful.com" },
    ],
    liked: "Buyers say the press-on nails look salon-made, fit well and last a long time.",
    disliked: "A few Trustpilot reviewers say promised free items were missing from their order.",
  },
  skymd: {
    sources: [{ site: "tryskymd.com", product: "Daily Hydration", rating: 4.9, count: 2741, url: "https://tryskymd.com/products/hydration" }],
  },
  "6am-nutrition": {
    sources: [
      { site: "6amrun.com", product: "Marathon", rating: 4.89, count: 342, url: "https://6amrun.com/products/marathon" },
      { site: "Trustpilot", rating: 1.4, count: 92, url: "https://www.trustpilot.com/review/6amrun.com" },
    ],
    disliked: "Recent Trustpilot reviews report missing or wrong items, slow refunds and marketing emails that are hard to stop.",
  },
  mewcats: {
    sources: [
      {
        site: "mewcats.com",
        product: "Luxury Detachable Cat Carrier Rolling Stroller",
        rating: 4.89,
        count: 131,
        url: "https://www.mewcats.com/products/luxury-large-detachable-pet-carrier",
      },
      {
        site: "mewcats.com",
        product: "Stylish Detachable Cat Stroller",
        rating: 4.9,
        count: 99,
        url: "https://www.mewcats.com/products/stylish-detachable-cat-stroller-3-color-pet-carrier-on-wheels",
      },
    ],
  },
  "litlookz-studio": {
    sources: [
      { site: "Trustpilot", rating: 3.6, count: 45, url: "https://www.trustpilot.com/review/litlookzstudio.com" },
      {
        site: "litlookzstudio.com",
        product: "You Are My Everything Ring",
        rating: 4.71,
        count: 24,
        url: "https://www.litlookzstudio.com/products/you-are-my-everything-ring",
      },
    ],
    liked: "Shoppers like the low prices, the many styles to choose from and pieces that hold up.",
    disliked: "Some orders took weeks to arrive or did not match the photos.",
  },
  gelshadow: {
    sources: [{ site: "Trustpilot", rating: 2.4, count: 64, url: "https://www.trustpilot.com/review/gelshadow.com" }],
    liked: "A few buyers got knives and slingshots for much less than elsewhere.",
    disliked: "Many reviews mention very slow delivery, wrong or missing items and slow replies.",
  },
  "all-naturell-healing": {
    sources: [{ site: "Judge.me", rating: 4.89, count: 3696, url: "https://judge.me/reviews/stores/allnaturellhealing.com" }],
  },
  mauvstudio: {
    sources: [
      { site: "Trustpilot", rating: 1.9, count: 39, url: "https://www.trustpilot.com/review/www.mauv-studio.com" },
      {
        site: "mauv-studio.com",
        product: "Reversible Oversize Fleece Hooded Jacket",
        rating: 4.9,
        count: 15,
        url: "https://mauv-studio.com/products/reversible-oversize-fleece-hooded-jacket",
      },
      { site: "mauv-studio.com", product: "NY Full-Zip Hoodie", rating: 5.0, count: 11, url: "https://mauv-studio.com/products/ny-full-zip-hoodie" },
    ],
    disliked: "Most Trustpilot reviews describe orders that came very late or never, thin fabric and emails about refunds left unanswered.",
  },
  "zuma-nutrition": {
    sources: [
      {
        site: "zumanutrition.com",
        product: "Fulvic Acid Trace Ocean Minerals",
        rating: 4.9,
        count: 1417,
        url: "https://www.zumanutrition.com/products/fulvic-acid-trace-ocean-minerals",
      },
      { site: "Trustpilot", rating: 4.3, count: 18, url: "https://www.trustpilot.com/review/zumanutrition.com" },
    ],
    liked: "Long-time customers praise the clean ingredients and a helpful owner who sorts out lost parcels.",
    disliked: "One reviewer could not easily stop a subscription.",
  },
  "spinefitter-by-sissel": {
    sources: [{ site: "Judge.me", rating: 4.59, count: 228, url: "https://judge.me/reviews/stores/spinefitter.com" }],
  },
  "cowboy-colostrum": {
    sources: [
      {
        site: "cowboycolostrum.com",
        product: "Nature's Gold Vanilla Colostrum",
        rating: 4.9,
        count: 1908,
        url: "https://cowboycolostrum.com/products/natures-gold-vanilla-colostrum",
      },
      {
        site: "cowboycolostrum.com",
        product: "Cowboy Starter Kit (Vanilla)",
        rating: 4.9,
        count: 687,
        url: "https://cowboycolostrum.com/products/cowboy-starter-kit-vanilla",
      },
    ],
  },
  "im-peccable-chicken": {
    sources: [
      {
        site: "impeccablechicken.shop",
        product: "Im'peccable Chicken Variety Bundle",
        rating: 4.0,
        count: 929,
        url: "https://impeccablechicken.shop/products/impeccable-chicken-variety-bundle",
      },
    ],
  },
  "tarkine-athletics": {
    sources: [{ site: "Judge.me", rating: 4.87, count: 2936, url: "https://judge.me/reviews/stores/tarkine.com" }],
  },
  "intense-oud": {
    sources: [{ site: "Trustpilot", rating: 3.0, count: 11, url: "https://www.trustpilot.com/review/www.intenseoud.com" }],
    liked: "Some buyers mention same-day shipping and staff who stepped in to sort out import duty charges.",
    disliked: "Others report wrong or late parcels and returns that were refused.",
  },
  ocoopa: {
    sources: [{ site: "Trustpilot", rating: 1.8, count: 39, url: "https://www.trustpilot.com/review/ocoopa.com" }],
    disliked: "Most recent reviews are about a fire-risk recall of some hand warmers and refunds that were slow or never came.",
  },
  "pj-paul-jones": {
    sources: [{ site: "Trustpilot", rating: 2.8, count: 75, url: "https://www.trustpilot.com/review/pjpauljones.com" }],
    disliked: "Many reviewers say orders took weeks, arrived only in part or not at all, and emails went unanswered.",
  },
  "official-tymo-beauty": {
    sources: [{ site: "Trustpilot", rating: 4.2, count: 5407, url: "https://www.trustpilot.com/review/tymobeauty.com" }],
    liked: "Most reviewers say the hair tools are easy to use and leave hair smooth and straight in minutes.",
    disliked: "Some mention slow or lost parcels, hard-to-reach support and tools that stopped working.",
  },
  pelsbarn: {
    sources: [{ site: "Trustpilot", rating: 4.0, count: 5283, url: "https://www.trustpilot.com/review/pelsbarn.co" }],
    liked: "Most recent reviewers say their dogs love the beds, couch covers and car seats, and that shipping was quick.",
    disliked: "One recent reviewer says the dog bed they got looked used.",
  },
  tabasquishy: {
    sources: [{ site: "Trustpilot", rating: 1.7, count: 42, url: "https://www.trustpilot.com/review/tabasquishy.com" }],
    liked: "A few buyers like the cute designs and careful packaging, and gave the toys as gifts.",
    disliked: "Most reviews say the squishies tore or turned sticky soon, and that refunds meant paying to ship items back abroad.",
  },
  "griffy-s-organics": {
    sources: [
      {
        site: "griffysorganics.com",
        product: "Signature Vanilla Protein",
        rating: 5.0,
        count: 11,
        url: "https://griffysorganics.com/products/griffys-signature-vanilla-protein",
      },
    ],
  },
  "premium-cocoa-powder-suppliers": {
    sources: [{ site: "santabarbarachocolate.com", rating: 4.9, count: 2602, url: "https://www.santabarbarachocolate.com/" }],
  },
  rockbros: {
    sources: [
      { site: "Trustpilot", rating: 4.0, count: 85, url: "https://www.trustpilot.com/review/rockbrosbike.us" },
      {
        site: "rockbrosbike.us",
        product: "360° Adjustable Handlebar Bike Mirror",
        rating: 4.61,
        count: 67,
        url: "https://rockbrosbike.us/products/rockbros-360-adjustable-handlebar-bike-mirror-with-anti-glare-glass",
      },
    ],
    liked: "Riders say the bags, clothing and accessories are good value and hold up over thousands of miles, and that support replies quickly.",
    disliked: "Some mention parcels that took weeks to arrive and returns that were hard to arrange.",
  },
  knork: {
    sources: [{ site: "Trustpilot", rating: 4.7, count: 213, url: "https://www.trustpilot.com/review/knork.net" }],
    liked: "Buyers like the solid, comfortable feel of the flatware, fast shipping and sets that last through years of dishwashing.",
  },
  outdoormaster: {
    sources: [{ site: "Trustpilot", rating: 4.2, count: 369, url: "https://www.trustpilot.com/review/outdoormaster.com" }],
    liked: "Reviewers praise the paddleboard pumps and ski goggles, and a support team that sends replacements under warranty.",
    disliked: "A few got the wrong item or waited long for parts of an order.",
  },
  simpletics: {
    sources: [
      {
        site: "simpletics.com",
        product: "Sea Salt Spray",
        rating: 4.3,
        count: 891,
        url: "https://simpletics.com/products/salt-spray",
      },
      { site: "Trustpilot", rating: 1.8, count: 25, url: "https://www.trustpilot.com/review/simpletics.com" },
    ],
    disliked: "Trustpilot reviewers mention orders that never arrived, unanswered emails and a subscription they did not mean to start.",
  },
  lensmart: {
    sources: [{ site: "Trustpilot", rating: 4.5, count: 12265, url: "https://www.trustpilot.com/review/lensmartonline.com" }],
    liked: "Shoppers like the wide choice of stylish, light frames at low prices, and support that fixes order mistakes.",
    disliked: "Some reviewers waited a long time for delivery.",
  },
  "magic-john": {
    sources: [
      { site: "Trustpilot", rating: 4.2, count: 882, url: "https://www.trustpilot.com/review/magicjohn.com" },
      {
        site: "magicjohn.com",
        product: "Gen 3 Screen Protector",
        rating: 4.89,
        count: 307,
        url: "https://magicjohn.com/products/magic-john-upgraded-screen-protector-automatic-dust-free-without-bubbles",
      },
    ],
    liked: "Screen protectors and cases are easy to put on, and support often sends free replacements when something does not fit.",
    disliked: "Some mention slow shipping, and a few could not reach support.",
  },
  niepce: {
    sources: [
      { site: "Judge.me", rating: 4.55, count: 1666, url: "https://judge.me/reviews/stores/niepceinc.com" },
      { site: "Trustpilot", rating: 2.5, count: 12, url: "https://www.trustpilot.com/review/niepceinc.com" },
    ],
    liked: "Buyers like the soft hoodies and the 90s-style sneakers.",
    disliked: "Some got a different size or item than ordered, and a few Trustpilot reviewers complain about slow tracking.",
  },
  syncwire: {
    sources: [
      { site: "Trustpilot", rating: 3.9, count: 61, url: "https://www.trustpilot.com/review/syncwire.com" },
      {
        site: "syncwire.com",
        product: "Ultra-Slim Dual Ring Stand",
        rating: 4.6,
        count: 96,
        url: "https://www.syncwire.com/products/ultra-slim-dual-ring-stand-magnetic-phone-ring-holder",
      },
      {
        site: "syncwire.com",
        product: "Magnetic 360Grip Phone Ring Stand",
        rating: 3.8,
        count: 100,
        url: "https://www.syncwire.com/products/magnetic-360grip-pastel-collection-phone-ring-stand",
      },
    ],
    liked: "Many reviewers say support answers emails and sends replacements quickly.",
    disliked: "A few say a warranty claim was not honoured or the replacement was the wrong size.",
  },
  joyroom: {
    sources: [
      { site: "Judge.me", rating: 4.35, count: 247, url: "https://judge.me/reviews/stores/www.joyroom.com" },
      {
        site: "joyroom.com",
        product: "PODIX 140W 5-Port GaN Charger",
        rating: 4.38,
        count: 13,
        url: "https://www.joyroom.com/products/joyroom-jr-trd01-podix-140w-5-port-desktop-gan-charger",
      },
    ],
    liked: "Buyers like the small watch chargers and magnetic cable organizers, and say they work well.",
  },
  "finisher-secrets": {
    sources: [{ site: "Trustpilot", rating: 4.6, count: 29, url: "https://www.trustpilot.com/review/finishersecrets.com" }],
    liked: "Buyers find the Finisher's Journal simple and well organised, and say it helps them stick to their goals.",
  },
  "gimsun-custom": {
    sources: [{ site: "Trustpilot", rating: 4.2, count: 15, url: "https://www.trustpilot.com/review/gimsuncustom.com" }],
    liked: "Buyers like the quality of the custom keyboards and keycaps, and the helpful support.",
    disliked: "One buyer says the symbols on some keys did not match their functions.",
  },
  tabs: {
    sources: [{ site: "Trustpilot", rating: 2.0, count: 10, url: "https://www.trustpilot.com/review/tabs.co" }],
    disliked: "Reviewers mention slow or missing orders, chocolate that did nothing for them and trouble getting help.",
  },
  yofidra: {
    sources: [{ site: "Trustpilot", rating: 3.5, count: 59, url: "https://www.trustpilot.com/review/yofidratool.com" }],
    liked: "Recent buyers like the price and quality of the tools, and support that replaced a wrong charger quickly.",
    disliked: "One buyer never got their order and was sent to the courier, and another felt their tool was unsafe.",
  },
};

/** Stores we have codes for but found no review source with 10+ reviews. */
export const NOT_ENOUGH_REVIEWS = ["maestri-house", "ododos", "imagix", "americas-favorite-toffee", "fang-nyc", "7artisans", "sjcam", "magic-light-ai"];
