// What shoppers search next to "<store> promo code" (Google's suggestions: "free shipping", "returns",
// "student discount", "birthday discount", "discount code first order"), answered from each store's own
// shipping policy, return policy and program pages, in our own words. Keyed by store slug.
// Rule: only what the store's own pages say; a store whose page says nothing on a point leaves it out.
// The store page shows all of these: shipping, returns and the ways with a question `q` as FAQ answers, the other ways
// under "More ways to save".

export type SaveWay = {
  /** Short name, e.g. "Student discount" */
  title: string;
  text: string;
  /** The search question this answers, added to the store's FAQ */
  q?: string;
  /** Last day the offer runs (yyyy-mm-dd); hidden after it */
  until?: string;
  /** A few words for the home page's seasonal banner, e.g. "40% off sitewide"; only on dated sales */
  short?: string;
};

export type StoreFacts = {
  /** Day the store's pages were read (yyyy-mm-dd) */
  checked: string;
  shipping?: string;
  returns?: string;
  ways?: SaveWay[];
};

export const STORE_FACTS: Record<string, StoreFacts> = {
  "28pilates": {
    checked: "2026-12-04",
    shipping:
      "28 Pilates ships only within the US, and shipping is free on every order. Orders are processed in 1–2 business days and arrive in about 5–7 business days by DHL or FedEx.",
    returns:
      "US buyers can return an unused item in its original packaging within 30 days of receiving it; email 28 Pilates first for instructions. Faulty or wrong items go back free; after a change of mind, the buyer pays the return shipping.",
    ways: [
      {
        title: "Classes trial",
        text: "28 Pilates includes 30 days of its online classes free. After that the membership costs $39.99 a month unless you cancel, which you can do at any time from your account.",
      },
    ],
  },
  "6am-nutrition": {
    checked: "2026-12-14",
    shipping:
      "6AM Run's shipping policy says every order ships free by USPS Priority, though its refund page still mentions a $40 minimum after discounts, so check the shipping line at checkout. Orders can take 3–10 business days to arrive.",
    returns:
      "6AM Run's money-back guarantee: take a product daily for at least two weeks, and if it doesn't work for you, contact 6AM Run within 30 days of the order date for a refund plus a $10 gift card, without sending anything back. The refund usually shows within 3–10 business days, and damaged or wrong items are replaced.",
    ways: [
      { title: "Build a bundle", text: "Picking 3 to 5 formulas on 6AM Run's bundle page takes 35% off; there are ready-made sets of three at the same saving." },
      { title: "Reward points", text: "6AM Run's free rewards program gives points for every dollar spent, which can be redeemed for a discount on a later order." },
    ],
  },
  "7artisans": {
    checked: "2026-12-16",
    shipping:
      "7Artisans ships to most countries, free on orders of $150 or more. Orders to the US, the EU and Brazil leave from local warehouses in those regions when the item is in stock, with duties and taxes already in the price; other orders ship from China and the buyer pays any import fees. Orders leave within 48 hours, and the delivery estimate is shown at checkout.",
    returns:
      "7Artisans takes return or exchange requests within 14 days of delivery for unused items in their original packaging, with proof of purchase; email the store before sending anything back. After a change of mind the buyer pays return shipping, which comes off the refund; damaged or wrong items go back at no cost. Exchanges are only for defective or damaged items, and cancelling an order before it ships carries a 5% fee.",
    ways: [
      {
        title: "Sign-up saving",
        text: "The store's announcement bar offers $5 off for joining, with a code shown in the bar.",
      },
      {
        title: "Used lenses",
        text: "7Artisans also sells used copies of some of its lenses in its own store, next to the new ones.",
      },
    ],
  },
  "all-naturell-healing": {
    checked: "2026-12-19",
    shipping:
      "Standard US shipping is free on orders of $250 or more. Orders ship within 3–5 business days, by USPS unless you pick another option, with a tracking number; eBooks can be downloaded right away. Orders over $500 need a signature on delivery, and a lost or stolen package has to be reported within 5 days of delivery.",
    returns:
      "Herbs, herbal products, capsules and cookbooks can't be returned or refunded. A damaged or wrong item must be reported within 7 business days of delivery; for anything else, email All Naturell Healing first to ask whether it can be returned or exchanged.",
    ways: [
      { title: "Reward points", text: "All Naturell Healing runs a points program, and its site explains how to redeem points on an order." },
      { title: "Buy 3, save 10%", text: "When we checked on December 19, All Naturell Healing's banner said buying 3 or more eligible items takes 10% off automatically." },
    ],
  },
  "americas-favorite-toffee": {
    checked: "2026-12-25",
    shipping:
      "US orders over $50 ship free, as long as the total is still over $50 after a coupon code is applied; below that, the cost depends on weight and distance from Michigan. Orders usually ship the next day, except on weekends and holidays. Dave's Sweet Tooth also ships to Canada, without the free shipping offer. An address can only be changed before the tracking number is issued.",
    returns:
      "Toffee is perishable, so all sales are final and Dave's Sweet Tooth asks buyers not to mail it back; gift cards can't be returned either. If the wrong product arrives, or the toffee arrives melted, email the store: it offers a refund or replacement, depending on the shipping method you chose.",
    ways: [
      { title: "Bundles and variety packs", text: "Dave's Sweet Tooth sells toffee bundles and variety packs. When we checked on December 25, four of its five bundles were on sale, including the 12-flavor pack at $69.99 instead of $101.88." },
      { title: "Mailing list", text: "Dave's Sweet Tooth sends member-only deals to its mailing list." },
    ],
  },
  "atk-gaming-gear": {
    checked: "2027-01-01",
    shipping:
      "Most orders leave within 1–3 business days, though busy sale periods can stretch that to 15. Standard shipping takes 3–16 business days and includes taxes for most countries; DHL Express takes 1–4 business days and costs more.",
    returns:
      "A return can be requested within 7 days of receiving the item, unused and in its original packaging with proof of purchase, and the buyer pays the return shipping. ATK takes returns only for quality problems its support team can't fix; sale items and gift cards can't be returned. An order can be cancelled before it is dispatched.",
    ways: [
      { title: "Biggest Savings", text: "ATK's Biggest Savings page lists selected gear, including some of its mice, mouse pads and headphones, that comes with free standard shipping." },
      { title: "ATK Rewards", text: "ATK Rewards gives points for shopping and other actions; points can be swapped for a reward code, such as one for a free gift added to an order." },
    ],
  },
  comenii: {
    checked: "2027-01-02",
    shipping:
      "Shipping to the US and Canada is $5 and free on orders over $50 (UK: free over £50, Australia: free over $80, Ireland: free over €48). Orders leave the warehouse in 1–2 days and arrive in 6–12 working days. One discount code works per order, and it cannot be combined with another offer.",
    returns:
      "Unworn, unwashed items with their tags and packaging can be returned within 30 days of purchase, after asking Comenii's customer service for approval. The buyer pays return shipping unless the item is faulty or wrong, and the refund reaches the original payment method in about 5–7 business days. Final-sale and embroidered items cannot be returned.",
    ways: [
      {
        title: "Student discount",
        q: "Does Comenii have a student discount?",
        text: "Yes: students get 15% off. Enter a student email on Comenii's Student Program page and confirm it to receive the code.",
      },
      {
        title: "Comenii Rewards",
        text: "Members get 200 points for joining, 5 points per $1 spent, 200 points on their birthday and extra points for a review with a photo or video, and trade points for discount coupons. A friend you refer gets a discount too.",
      },
    ],
  },
  "cowboy-colostrum": {
    checked: "2026-12-20",
    shipping:
      "Cowboy Colostrum ships to the US and Canada, and shipping is free on orders over $100. Once a package is handed to USPS it usually arrives in 3–5 business days. A package that arrives damaged or open is replaced after you email the store.",
    returns:
      "Because colostrum is a food, only unopened bottles with the tamper seal intact can be returned. Email Cowboy Colostrum first for a return label; approved refunds go back to the original payment method within 10 business days.",
    ways: [
      {
        title: "Subscribe and save",
        text: "Subscribing takes 25% off Cowboy Colostrum's tubs, and the subscription can be edited, paused, skipped or cancelled from your account. Discount codes don't work on subscriptions or on items already marked down.",
      },
      {
        title: "Rewards",
        text: "Cowboy Colostrum's rewards program gives points for orders, sign-ups, reviews and birthdays; 100 points take $5 off and 500 points $25 off.",
      },
    ],
  },
  drleo: {
    checked: "2026-12-31",
    shipping:
      "US shipping, Alaska and Hawaii included, is free on orders over $30 and $5 below that. DrLeo ships to the US and Mexico only; orders leave the same or the next business day and take 3–5 business days in transit, by USPS in the US.",
    returns:
      "You have 30 days after delivery to ask for a return of an unopened, unused item in its original packaging. For an ordinary return the buyer pays return shipping and the original shipping isn't refunded; DrLeo covers shipping when an item is faulty, damaged or wrong. Refunds go back to the original payment method within 10 business days.",
    ways: [
      {
        title: "Holiday Savings Event",
        text: "When we checked on December 31, DrLeo's Holiday Savings Event took 40% off sitewide, with some items up to 62% off. The countdown on its site ends that night.",
        until: "2026-12-31",
        short: "40% off sitewide",
      },
      { title: "Sets and Hot Sale", text: "DrLeo sells skincare sets, and its Hot Sale collection lists marked-down products." },
    ],
  },
  "fang-nyc": {
    checked: "2026-12-25",
    shipping:
      "US orders of $150 or more ship free; below that, standard shipping is a flat $10 and takes 2–8 business days, and express is $30 for 2–3 business days. Outside the US, express shipping is free from $150 and $15 below that, with duties and taxes included. Orders are processed in 1–3 business days and can't be cancelled.",
    returns:
      "Full-priced items, unworn and with their tags, can be returned or exchanged within 14 days of delivery, after emailing FANG first; underwear, swimwear and sale items are final sale. In the US, FANG sends a return label and takes its cost out of the refund; from other countries, the buyer pays for the return.",
    ways: [
      {
        title: "Newsletter coupon",
        q: "Is there a FANG NYC discount for signing up?",
        text: "Yes: FANG NYC's site offers 10% off for subscribing to its email list.",
      },
      { title: "Sale", text: "FANG NYC keeps a Sale collection of marked-down styles, with 79 products in it when we checked on December 25. Sale items can't be returned." },
    ],
  },
  fabscrap: {
    checked: "2026-12-29",
    shipping:
      "Fabric orders over $100 ship free with no code; yarn cones, faux fur, upholstery, leather hides and wholesale items don't count. Below that, shipping depends on weight, or you can pick up free at the Brooklyn warehouse. Orders take about 3–5 business days to pack and 2–5 to arrive. FABSCRAP doesn't ship outside the US. The warehouse is closed until January 6, 2027, so orders placed now ship after it reopens.",
    returns:
      "All FABSCRAP sales are final, with no refunds. You can cancel an online order by email within 12 hours of placing it, as long as it hasn't shipped. If there's a problem with an order, FABSCRAP asks you to email its online store team with the order number.",
    ways: [
      {
        title: "Gift card offer",
        text: "Through January 4, 2027, one gift card is free when you put three in your cart, with no code needed. The cards never expire and work online and in the Brooklyn store.",
        until: "2027-01-04",
      },
      { title: "Sale and scrap packs", text: "FABSCRAP keeps a Sale collection of marked-down cuts, and sells packs of smaller pieces sorted by color or material, such as denim, lace, leather and knit." },
    ],
  },
  "finisher-secrets": {
    checked: "2026-12-29",
    shipping:
      "Finisher Secrets' pages disagree on free US shipping: the home page says orders over $75, the shipping policy says $50 or more in the continental US, so check the total at checkout. Orders are processed in 1 business day, then take 3–7 business days, or 2–3 expedited. It also ships to select countries in about 7–21 business days, with duties paid by the buyer.",
    returns:
      "Finisher Secrets gives a full refund on returns requested within 90 days of delivery, even if the product has been used, as long as it isn't damaged by misuse. Email support for a return number first; the store pays the return shipping. Report a damaged or missing parcel within 7 days.",
    ways: [
      {
        title: "Bulk orders",
        text: "Finisher Secrets lists its own codes for bulk journal orders: 25% off 10–29 journals, 30% off 30–49, 35% off 50 or more and 40% off 100.",
      },
      { title: "Sets", text: "The 2027 Finisher System puts the wall calendar, a journal, a pen and quarterly planning templates in one set that costs less than its listed regular price and ships free. Finisher Cards also come in quarterly and annual kits." },
    ],
  },
  "gimsun-custom": {
    checked: "2026-12-29",
    shipping:
      "Standard shipping is free on eligible orders of $50 or more; it depends on the destination, so Gimsun Custom asks you to confirm yours before ordering. Orders ship from China: about 10–15 business days by standard shipping or 5–7 by express, which costs extra. Custom keycaps first need your approval of the design, then 2–3 business days of printing. Gimsun Custom says it covers taxes and import charges where it ships.",
    returns:
      "Custom keycaps are only 30% refundable, so check the design proof carefully. Other items can be returned within 30 days of purchase, unused and in the original packaging, with return shipping and import tax paid by the buyer. Sale items can't be refunded.",
    ways: [
      { title: "Special Sale", text: "Gimsun Custom has a Special Sale collection of ready-made mechanical keyboards." },
      { title: "Bulk and business orders", text: "Companies and group buyers can ask for a quote on larger runs of custom keycaps and keyboards, with logos and packaging." },
    ],
  },
  "godiva-s-secret": {
    checked: "2027-01-02",
    shipping:
      "US orders over $99 (after discounts) can ship free by USPS Priority Mail. In-stock orders ship within 2–5 business days, in a plain package labelled Godiva's Secret. It also ships to Canada and abroad by USPS or DHL Express, but not to the EU, EFTA countries, Brazil, Mexico, Saudi Arabia or the UAE.",
    returns:
      "Unworn items in their original packaging with tags can be returned within 20 days of the day they shipped. You choose store credit for the full amount paid, or a refund minus a $10 restocking fee; US return labels cost $9.95. Final-sale items cannot be returned, and buyers outside the US arrange and pay for their own return shipping.",
    ways: [
      {
        title: "Birthday code",
        q: "Does Godiva's Secret have a birthday discount?",
        text: "Yes: leave your email and birthday on the Birthday Rewards page and Godiva's Secret emails a 25% off code for one whole order on your birthday, valid for 30 days.",
      },
      {
        title: "Godiva's Rewards",
        text: "Earn 1 point per $1 spent; every 100 points is a $5 credit. A friend you refer gets 15% off and you get 200 points.",
      },
      {
        title: "First order",
        text: "The store's Special Offers page lists 10% off for new customers. Compare it with the codes on this page before you pay.",
      },
      {
        title: "Weekly spotlight",
        text: "Each week the Special Offers page puts a client favorite on sale with its own code and end date. The same page links to buy-more-and-save kits and multi-packs.",
      },
      {
        title: "Sale page",
        text: "Godiva's Secret keeps a Sale page of brand-new wigs, toppers and accessories at reduced prices. Most are marked Final Sale, so check the color and size first.",
      },
      {
        title: "Free wig drawing",
        text: "One person a month wins a wig worth up to $300. Entry is a short form on the Wig Giveaway page, one per person each month.",
      },
    ],
  },
  "griffy-s-organics": {
    checked: "2027-01-01",
    shipping:
      "Standard shipping is free on orders over $99 and a flat $10 below that. Local delivery costs $6.95 where Griffy's offers it, and orders can also be picked up at its shops, usually ready in 10 to 15 minutes. Juice ships in packs of six.",
    returns:
      "Raw juice, wellness shots, sea moss and other refrigerated items can't be returned. If an order arrives damaged or wrong, keep it cold and email photos and the order number right away: one of Griffy's policy pages gives 2 days after delivery, another 3. Sale items and gift cards can't be returned either. Approved refunds go back to the original payment method.",
    ways: [
      { title: "Subscribe & Save", text: "Griffy's takes 15% off products ordered on a repeat Subscribe & Save delivery. You can skip a delivery, change the timing or cancel from your account." },
      { title: "30-day supplement guarantee", text: "Griffy's refunds a first purchase of an eligible supplement, protein powder or electrolyte powder if you ask within 30 days of delivery, even if it has been opened. It covers one unit per product, and the original shipping isn't refunded." },
    ],
  },
  "im-peccable-chicken": {
    checked: "2026-12-20",
    shipping:
      "Orders ship Monday to Wednesday by UPS in insulated boxes with cold packs and arrive 1–3 business days later, within the continental US only (no PO boxes or military addresses). Shipping is free on orders over $100; below that it's worked out at checkout and isn't refunded.",
    returns:
      "First orders come with a 30-day guarantee: if you're not happy, contact Im'peccable Chicken within 30 days of delivery for a refund of 60% of the product price, without sending anything back. A spoiled or damaged box must be reported within 8 hours of delivery, with photos.",
    ways: [
      { title: "AutoShip and save", text: "Im'peccable Chicken sells its packs as one-time orders or on AutoShip, which takes 10% off and can be skipped, paused or cancelled from your account." },
      { title: "Loyalty program", text: "Im'peccable Chicken runs a loyalty program." },
    ],
  },
  "htvront-uk-store": {
    checked: "2026-12-27",
    shipping:
      "Standard delivery is free over £39 in mainland UK and over £89 in Northern Ireland, and £7.99 below that. Orders are processed within 48 hours on business days, then take 3–7 business days. Priority delivery takes 2–5 and costs £12 above those amounts or £18 below. Heat presses can't go to a P.O. box, and an order may arrive in several parcels.",
    returns:
      "HTVRONT UK takes returns within 30 days of delivery if the item is unused, with its tags, original packaging and proof of purchase; email support first, as unannounced returns aren't accepted. Sale items and gift cards can't be returned. Report a damaged parcel or missing items with photos within 3 business days.",
    ways: [
      {
        title: "Christmas and New Year gift",
        text: "Until January 7, HTVRONT UK adds £10 of free materials for every £100 spent, and says the offer can be combined with codes.",
        until: "2027-01-07",
      },
      { title: "New subscriber page", text: "HTVRONT UK has a page for new subscribers with codes for individual machines and a free gift, one per order." },
      { title: "Machine kits and multi-buy deals", text: "Heat presses also come in kits with materials and accessories, and a Multi-Buy page collects vinyl, phone case and heat press supplies that cost less when you buy more." },
    ],
  },
  imagix: {
    checked: "2027-01-02",
    shipping:
      "The Imagix Crystal Ball comes with free shipping within the US, except to California, where the store says a state law on AI toys stops it from shipping. Orders are processed within 1–3 business days, Monday to Friday, and standard delivery takes about 3–7 business days; faster options are offered at checkout.",
    returns:
      "Orders from myimagix.com can be returned like new, with all packaging and parts, within 30 days of delivery; bundles go back whole. The refund reaches the original payment method 5–10 business days after the return arrives; the buyer pays return shipping unless the item is faulty or wrong.",
    ways: [
      {
        title: "First year of content included",
        text: "The Crystal Ball comes with a year of new stories and activities and a 1-year warranty. After that year, content plans are optional.",
      },
    ],
  },
  "intense-oud": {
    checked: "2026-12-20",
    shipping:
      "US shipping is free on orders over $69.99; otherwise the cost is worked out at checkout from the destination, weight and method. Orders to Canada or the UK may owe duties and taxes if they aren't collected at checkout.",
    returns:
      "Unused, unopened items in their original packaging can be returned within 30 days of delivery; email Intense Oud first for a return label. Opened fragrances and oils can't be returned unless they arrived damaged, and sale, custom and gift-card purchases are final.",
    ways: [
      { title: "Intense Rewards", text: "Intense Rewards gives 3 points per $1 spent, plus points for joining, your birthday and reviews; 500 points take $5 off, and 100 points can take $1 off any order." },
      { title: "Refer a friend", text: "Intense Oud's referral link gives a friend $10 off their first order, and you get $10 off once they buy." },
    ],
  },
  jennibag: {
    checked: "2026-12-25",
    shipping:
      "JenniBag charges one flat rate to ship anywhere in the world. Orders take 2–5 business days to reach the carrier, or up to 10 days around major holidays, then about 7–14 business days to the US, 10–14 to Canada and Europe and 10–21 to Australia and New Zealand. Import duties, if any, are the buyer's to pay.",
    returns:
      "Undamaged items in their original packaging can be returned or exchanged within 30 days of purchase, after emailing JenniBag, and the buyer pays return shipping. A damaged or faulty item has to be reported within 48 hours of delivery.",
    ways: [
      {
        title: "Newsletter welcome code",
        q: "Is there a JenniBag discount code for a first order?",
        text: "Yes: JenniBag emails a welcome discount code when you sign up for its newsletter, and it announces seasonal sales to that list first.",
      },
      {
        title: "Free gifts without a code",
        text: "JenniBag says a free shoe bag is added to every order automatically, Roller Edition orders get a free set of packing cubes as well, and orders with two bags get double the gifts.",
      },
    ],
  },
  joyroom: {
    checked: "2026-12-18",
    shipping:
      "JOYROOM's site banner offers free shipping on orders over $29, while its shipping page still lists free shipping over $50, so check the total in your cart. Below the free threshold, US shipping is $7. Orders are processed in 0–3 business days and US delivery takes about 5–13 business days; the buyer pays any import duties.",
    returns:
      "JOYROOM takes back unopened products in their original condition if you email a return request within 30 days of delivery, with your name, order number and photos; the buyer pays return shipping, and the refund is made within a week of the return arriving. Products bought on joyroom.com, except phone cases and screen protectors, have a 12-month warranty against defects.",
    ways: [
      {
        title: "Newsletter sign-up",
        text: "JOYROOM's sign-up box offers 10% off everything when you subscribe to its emails.",
      },
    ],
  },
  knork: {
    checked: "2026-12-15",
    shipping: "KNORK's site offers free shipping on orders over $100.",
    returns:
      "Unused items in their original packaging can be returned within 30 days of delivery for a refund or exchange, with proof of purchase. Report a faulty or damaged piece within 48 hours and KNORK replaces it free with a prepaid label; otherwise the buyer pays return shipping, and swapping for a different product gives store credit.",
  },
  "kore-kawaii": {
    checked: "2026-12-27",
    shipping:
      "Kore Kawaii ships worldwide free of charge, except anime figures, snacks and drinks, which are sent within the US only. Orders are processed in 1–3 business days and most arrive in 5–10 business days; some furniture can take up to 45 days. Customs fees or VAT may apply in some countries.",
    returns:
      "You have 14 days from delivery to return new, unused items with their tags for a refund, store credit or an exchange; start in the returns portal, as unapproved returns aren't processed. Blind boxes and furniture can't be returned. Return shipping is free only if you added Checkout+ to the order, which also covers loss or damage in transit.",
    ways: [
      {
        title: "Teacher discount",
        text: "Verified teachers get 20% off at Kore Kawaii. Email the store from a school address, or use the form on its teacher page, to receive the code.",
      },
    ],
  },
  lensmart: {
    checked: "2026-12-16",
    shipping:
      "Lensmart ships worldwide, and orders over $69 ship free (remote areas excluded). Glasses take 3–10 business days to make, then shipping to the contiguous US costs $6.95 standard (10–16 business days), $9.95 expedited (7–12) or $29.95 by DHL Express (3–5).",
    returns:
      "Lensmart covers clear defects in material and workmanship with a 365-day warranty and a one-time replacement. For other reasons, glasses can come back within 30 days of delivery with the frame, packaging and extras intact, for a partial refund: 70% of the lens price and all of the frame price within 15 days, 50% and 80% from day 16 to 30. The buyer pays the shipping both ways, and glasses bought on special sale cannot be returned.",
    ways: [
      {
        title: "Shopping points",
        text: "Orders earn Lensmart shopping points, which the site's points shop lets you spend; points from an order are taken back if you return it.",
      },
    ],
  },
  "litlookz-studio": {
    checked: "2026-12-14",
    shipping:
      "Shipping costs $4.90 and is free on orders over $65. Delivery takes 3–8 business days to the US and Canada, 3–11 to the UK and Europe, 6–11 to Australia and 8–18 elsewhere. Orders ship from China, the US or Germany, so one order can arrive in more than one package.",
    returns:
      "Unworn items with their tags, in the original packaging, can be returned within 30 days of the order date; email Litlookz Studio first and it sends a return label. Damaged or faulty items can be returned free within 30 days of purchase, with a photo of the problem, or exchanged.",
    ways: [
      {
        title: "Holiday sale",
        text: "When we checked on December 16, Litlookz Studio's Holiday Sale took 40% off, plus another 20%.",
        until: "2026-12-26",
        short: "40% + 20% off",
      },
      { title: "Sale and price picks", text: "Litlookz Studio has a Sale section and lets you shop by price, from $20 & Under to $40 & Under." },
    ],
  },
  lovful: {
    checked: "2026-12-19",
    shipping:
      "US standard shipping (7–10 business days) is free on orders of $50 or more and $5 below that; express shipping (3–5 business days) is $25, free from $150. Each set is handmade, so allow another 3–5 business days before it ships. Lovful also ships to much of Europe, Australia, New Zealand and parts of Asia, but not to Alaska, Hawaii or US territories.",
    returns:
      "Wrong, faulty or late orders are refunded or replaced within 30 days of delivery. A lost or ill-fitting nail can be replaced free with your next order or bought for $3 a piece. Orders can be changed or cancelled free within 24 hours; after that, a 30% fee applies once making has started, and shipped orders can't be cancelled.",
    ways: [
      { title: "New customer offer", text: "Lovful's own site offers new customers 20% off a first order with code WELCOME20." },
      { title: "Sale collections", text: "Lovful sorts marked-down sets into 40% off and 60% off collections." },
    ],
  },
  "maestri-house": {
    checked: "2026-12-30",
    shipping:
      "Shipping is free on orders over $19.99 in the continental US, and delivery usually takes 2–5 business days (7–10 for certain products). Maestri House also ships to Canada, at a cost based on weight, but not to Alaska, Hawaii or APO/FPO addresses.",
    returns:
      "Products bought on maestrihouse.com can be returned within 30 days of delivery, in their original condition and packaging; the buyer pays return shipping unless there's a quality problem. Every Maestri House product has a 1-year warranty.",
    ways: [
      {
        title: "Longer warranty",
        text: "Registering a product on the Maestri House website extends its warranty from 1 year to 2 years in total, counted from the original purchase date. Gift recipients can register too, with the order ID and photos of the product.",
      },
    ],
  },
  "magic-john": {
    checked: "2026-12-17",
    shipping:
      "Magic John ships free on orders over $40; smaller orders pay standard shipping, and a faster paid option is offered at checkout. Orders leave in 1–3 business days, and US delivery takes 3–5 business days with fast shipping or 5–8 with the free or standard option. It also ships to the UK, Canada, Australia, Europe, parts of Asia and the Middle East.",
    returns:
      "Magic John takes back unused items in their original packaging within 30 days, with proof of purchase, after you email support for approval; the buyer pays return shipping unless the item was wrong or arrived damaged. Opened screen protectors can't be returned but are covered by the warranty, which replaces faulty phone cases for 365 days and other products for 180 days. Flash Sale items are final sale.",
    ways: [
      {
        title: "First order sign-up",
        q: "Does Magic John have a first order discount?",
        text: "Yes: Magic John offers 10% off your first order when you sign up for its emails at the bottom of its site.",
      },
      {
        title: "Christmas sale",
        text: "When we checked on December 16, Magic John's Christmas Sale took up to 50% off with a free gift, and code Winter15 took another 15% off orders over $40.",
        until: "2026-12-26",
        short: "Up to 50% off + gift",
      },
    ],
  },
  "magic-light-ai": {
    checked: "2026-12-17",
    returns:
      "Magiclight AI sells one-time credit packs with no subscription to cancel. Credits spent on finished generations are generally not refunded; for a double charge or a failed generation that used credits, email support with your account email and order details, and Magiclight reviews each case and may restore or refund the credits.",
    ways: [
      {
        title: "Bigger credit packs",
        text: "Magiclight AI's larger packs include extra credits: the $20 Creator pack gives 2,100 credits and the $30 Studio pack 3,200, against 1,000 for the $10 Starter pack.",
      },
    ],
  },
  "matcha-sunday": {
    checked: "2026-12-12",
    shipping:
      "Shipping is free on orders over $50 and on matcha subscriptions; other orders pay the rate shown at checkout. Matcha Sunday says its free-shipping offers can change without notice.",
    returns:
      "Matcha and other food are final sale. Unused accessories and teaware can be returned within 14 days of delivery with tags, original packaging and proof of purchase; email Matcha Sunday for the return address, and the buyer pays return shipping. Approved refunds go back to the original payment method within 10 business days.",
    ways: [
      {
        title: "Subscribe and save",
        text: "On the 50g ceremonial matcha, a subscription takes 7.5%, 12.5% or 25% off the first order (1-, 2- or 4-month plan), ships free and brings a bamboo scoop and sifter with the first box. Renewals are 5% off, and you can pause or cancel at any time.",
      },
      { title: "Sets and bundles", text: "Matcha Sunday also sells matcha kits, sets and powder bundles." },
    ],
  },
  mauvstudio: {
    checked: "2026-12-21",
    shipping:
      "Shipping is free worldwide. Orders are checked and packed within 5 business days, then take 3–8 business days to US addresses and 3–11 elsewhere, though the store's delivery table allows up to 18 for some countries.",
    returns:
      "To return an item, contact MAUV STUDIO within 30 days of receiving the order, with photos. The buyer pays return shipping unless the item is faulty or not as described; small color differences from the photos don't count. Sale items and anything bought with a discount code can't be returned unless they're faulty.",
    ways: [
      {
        title: "Holiday sale",
        text: "When we checked on December 21, MAUV STUDIO's Holiday Sale took 40% off, plus another 20% with code WITHLOVE.",
        until: "2026-12-26",
        short: "40% + 20% off",
      },
      { title: "Newsletter", text: "MAUV STUDIO's newsletter gives subscribers early access to its sales." },
    ],
  },
  mewcats: {
    checked: "2026-12-19",
    shipping:
      "Shipping is free to more than 200 countries, with no extra customs or duty charges. In-stock orders leave within 1–3 days; free shipping takes 20–40 business days and standard shipping 7–15.",
    returns:
      "Unused items in their original packaging can be returned within 30 days of purchase, after emailing Mewcats; sale items, custom products and gift cards can't be returned. An order cancelled before it ships is refunded minus a 5% fee. Orders shipped to the EU can be cancelled or returned within 14 days for any reason.",
    ways: [
      {
        title: "Christmas sale",
        text: "When we checked on December 16, Mewcats' Christmas Sale took up to 20% off, with a free gift on orders over $100.",
        until: "2026-12-26",
        short: "Up to 20% off",
      },
    ],
  },
  mombella: {
    checked: "2026-12-26",
    shipping:
      "US and Canadian orders of $30 or more ship free, with no code needed. Below that, shipping is $3 from $20, $5 from $6.01 and $6 on anything smaller. Mombella hands orders to its fulfillment center within 12 business hours and estimates 5–8 business days for US delivery, longer around holidays.",
    returns:
      "Mombella takes a product back if it arrives damaged, turns out to be faulty or your baby can't use it properly; in that last case you can swap it for another one free. Contact the store by email within 7 days of receiving it, with photos of any damage. The item needs its original packaging, the same condition and proof of purchase, and there's no restocking fee.",
    ways: [
      { title: "Bottle gift sets", text: "Mombella sells its feeding bottles in gift sets. When we checked on December 26, the 4oz and 7oz two-bottle set was $51.74 instead of $68.99." },
      { title: "Mailing list", text: "Mombella sends news of its sales to email subscribers." },
    ],
  },
  "my-cluck-hut": {
    checked: "2026-12-31",
    shipping: "Shipping is free on US orders of $62 or more (merch sent by a third party doesn't count toward it); below that, the cost depends on weight and address and shows at checkout. Orders ship by USPS or UPS in 1–3 business days.",
    returns:
      "You have 14 days after receiving an item to ask for a return; it has to be unused and in its original packaging. Personal care goods such as beauty products, sale items and gift cards can't be returned.",
    ways: [{ title: "Soap and candle bundles", text: "My Cluck Hut sells bundles of soap bars, candles and bath products." }],
  },
  niepce: {
    checked: "2026-12-18",
    shipping:
      "US orders ship free and leave in 1–2 business days, arriving in about 2–4 days. Niepce also ships worldwide; the speed and price for other countries are shown at checkout.",
    returns:
      "Niepce gives a prepaid return label for returns and size exchanges within 14 days of delivery: drop the package at a post office, then email Niepce. Refunds go to the original payment method or as store credit, covering the item and the shipping paid; for an exchange, email the new size you want.",
    ways: [
      {
        title: "Buy with Prime",
        text: "Amazon Prime members can buy some Niepce products through Buy with Prime, with fast free delivery and free returns on eligible items.",
      },
    ],
  },
  ocoopa: {
    checked: "2026-12-21",
    shipping:
      "Orders are processed Monday to Saturday within 1–2 business days, and a tracking link is emailed when the order ships. An order can be cancelled until it ships. Customs fees and taxes are included in the price, and damage has to be reported with photos within 48 hours.",
    returns:
      "Ocoopa offers a 30-day money-back guarantee for any reason, as long as the item comes back with all its accessories and original packaging; for a return that isn't about quality, the buyer pays shipping. Every product also has a 2-year warranty.",
    ways: [
      {
        title: "Recall",
        text: "Yes, some of them. Ocoopa and the US Consumer Product Safety Commission recalled models ZLS-118, ZLS-118S, ZLS-118D, H01, H01 (PD), UT3053 (UT3 Lite) and UT3056 (UT4 Young), sold from September 2018 to May 2026, because of a fire and burn risk. Stop using a recalled one, don't put it in the trash, and ask for the full refund on Ocoopa's recall page; there's no need to send it back. When we checked on December 21, Ocoopa's own site listed no products for sale.",
        q: "Are Ocoopa hand warmers recalled?",
      },
      { title: "Newsletter", text: "Ocoopa sends tips and discounts to people who sign up for its newsletter." },
    ],
  },
  ododos: {
    checked: "2026-12-31",
    shipping:
      "US standard shipping (3–5 business days) is free from $49 and $5.90 below that; express shipping (2–3 business days) is free from $129 and $12.90 below that. Orders take 1–3 days to process and may arrive in several packages; items out of stock in the US warehouse are sent from China. Ododos ships to the US only.",
    returns:
      "You have 30 days after receiving an item to ask for a return; it has to be unworn, with its tags and in its original packaging. The buyer pays return shipping unless the item is defective, and shipping costs aren't refunded.",
    ways: [
      {
        title: "Newsletter coupon",
        q: "Is there an Ododos discount for signing up?",
        text: "Yes: subscribing to the Ododos newsletter gets you a 10% off coupon.",
      },
      { title: "Account coupon", text: "Registering an account on the Ododos site with your email gets you a coupon code by email for your first purchase." },
      { title: "New arrivals", text: "When we checked on January 1, some new arrivals got 10% off automatically in the cart, with no code." },
      { title: "Sale", text: "Ododos keeps a Sale collection of marked-down activewear." },
      { title: "One code per order", text: "Ododos accepts one promo code per order, and a code doesn't reduce the shipping fee." },
    ],
  },
  "official-tymo-beauty": {
    checked: "2026-12-24",
    shipping:
      "Standard US shipping is free on orders of $76.99 or more after discounts and $7.95 below that, taking about 5–7 business days; express shipping (3–5 business days) costs extra. Alaska, Hawaii, Puerto Rico and the US Virgin Islands pay by weight and wait 8–12 business days, UK orders ship free from £69.99, and TYMO can't ship to P.O. boxes.",
    returns:
      "US orders can be returned within 30 days of purchase for an exchange, store credit or a refund, if the item is in good condition and in its original packaging; email TYMO's support first. The buyer pays return shipping. Gift cards, hair care items, accessories, free gifts and final-sale items can't be returned.",
    ways: [
      {
        title: "Christmas sale",
        text: "TYMO's Christmas Sale takes 40% off with the store's own code XMAS40 until December 25, 11:59pm PST.",
        until: "2026-12-25",
        short: "40% off sitewide",
      },
      {
        title: "Education discount",
        q: "Does TYMO have a student discount?",
        text: "Yes: college students over 16 with a .edu email address can verify it on TYMO's Education Program page to get a 25% off code by email. It works on all TYMO products but can't be combined with other codes on the same product.",
      },
      {
        title: "Newsletter discount",
        q: "Does TYMO have a first order discount?",
        text: "TYMO's site offers a mystery discount for subscribing to its newsletter; it doesn't say how much it is before you sign up.",
      },
      { title: "TYMO Rewards", text: "Members earn 2 points on every $1 spent and 1,000 points on their birthday; 1,000 points take $10 off an order of $50 or more. Spending $250 in a year raises that to 4 points per $1 and adds a 20% off coupon, and $500 raises it to 6 points and adds a 25% off coupon." },
      { title: "Refer a friend", text: "The rewards page says a referral gives your friend $10 and you $25." },
      { title: "Bundles", text: "TYMO sells sets of its tools and hair care for less than buying them separately; discount codes don't work on them." },
      { title: "Free gift on bigger orders", text: "When we checked on December 24, TYMO's banner offered a free mystery box on orders of $130 or more." },
    ],
  },
  outdoormaster: {
    checked: "2026-12-15",
    shipping:
      "OutdoorMaster's shipping policy says every order ships free, worldwide, and the expected delivery time shows at checkout. A tracking link is emailed once the order ships.",
    returns:
      "Unused items in their original packaging can be returned or exchanged within 30 days of delivery; email OutdoorMaster first for the return address. Final-sale items can only be returned for a quality problem, the buyer pays return postage for non-quality reasons, and refunds take about 3–5 days to process.",
    ways: [
      {
        title: "Reward points",
        text: "OutdoorMaster's free membership gives points for signing up, for every dollar spent, for reviews and on your birthday, which turn into $5–$20 coupons or free gear.",
      },
      {
        title: "PRO membership",
        text: "OutdoorMaster's paid PRO membership ($29.90 a year) takes 25% off eligible full-price products and adds a birthday gift and an extra 180 days of warranty.",
      },
      {
        title: "Helmet crash replacement",
        text: "If an OutdoorMaster helmet is damaged in a crash within two years of purchase, the original owner can get 20% off a replacement, up to two a year.",
      },
      { title: "Bundles", text: "OutdoorMaster runs bundle sales that pair its snow goggles with a ski helmet." },
    ],
  },
  "passion-4-health": {
    checked: "2026-11-08",
    shipping: "Orders take 2–3 business days to process. International buyers pay any customs and duties.",
    returns: "Unopened products can be refunded or replaced if you ask within 30 days of the invoice date; opened products can't be returned.",
    ways: [
      { title: "Subscribe and save", text: "The liquid multivitamin can be bought on Subscribe & Save, a delivery subscription." },
      { title: "Wellness Pack", text: "Passion 4 Health also sells its products together as the Wellness Pack bundle." },
    ],
  },
  pelsbarn: {
    checked: "2026-12-13",
    shipping:
      "Pelsbarn ships worldwide from several warehouses, and orders are usually sent within 1–3 business days with a tracking code. Standard delivery takes about 8–12 business days to the Netherlands and Belgium and 8–14 to the US and the rest of Europe; express takes about 4–8. Orders can't be changed or cancelled once placed.",
    returns:
      "You have 14 days after receiving the whole order to cancel, then another 14 days to send it back, unused and in its original packaging. Pelsbarn refunds the order amount including the original shipping within 5 business days; the buyer pays the return postage.",
  },
  "pj-paul-jones": {
    checked: "2026-12-22",
    shipping:
      "US shipping is free on orders over $79.99 and $7.99 below that. Orders are usually prepared in 1–2 business days (some take 5–7, depending on stock), then standard shipping to the US takes about 6–8 business days. To correct an address, email PJ Paul Jones within 12 hours of ordering.",
    returns:
      "Returns have to be started within 30 days of receiving the order, and items must be unworn and unwashed. The buyer pays return shipping unless the item is faulty or wrong, and returns go to PJ Paul Jones in China. For hygiene reasons, tops and briefs are only refunded if they're visibly defective.",
    ways: [
      { title: "Buy 2, save on the second", text: "When we checked on December 22, PJ Paul Jones' banner offered 30% off the second item when you buy two." },
      { title: "Clearance", text: "PJ Paul Jones' Clearance page ships from a US warehouse in 3–5 business days. When we checked on December 22, it also listed set prices for several pieces, such as 3 for $90 or 5 for $115, with the codes shown on that page." },
      { title: "Bulk orders", text: "For corporate and bulk orders, PJ Paul Jones offers wholesale pricing that rises with quantity, up to 50% off; email the store with the number you need." },
    ],
  },
  "premium-cocoa-powder-suppliers": {
    checked: "2026-12-13",
    shipping:
      "Santa Barbara Chocolate ships only within the US, by FedEx and not to P.O. boxes. Orders of $75 or more ship free; smaller orders pay a $12.99 flat rate. In hot weather, orders go out with ice and insulation at no charge.",
    returns:
      "Retail orders under 50 pounds have a 120-day satisfaction guarantee: email support within 120 days of delivery to ask for a return, replacement or refund. Wrong, damaged or melted items get a prepaid FedEx label; if you just don't like the taste, you can still return it but pay the shipping. Opening a pack to taste it doesn't rule out a return.",
    ways: [
      { title: "Bulk sizes", text: "Santa Barbara Chocolate sells its chocolate and cocoa in bulk sizes on its Wholesale Bulk Chocolate page." },
    ],
  },
  rockbros: {
    checked: "2026-12-15",
    shipping:
      "ROCKBROS's US store ships to the contiguous United States only (not Alaska, Hawaii or Puerto Rico). Orders of $50 or more ship free; smaller orders cost $5.99. Most orders leave within a business day and arrive in 3–4 business days, while bikes ship separately for a fee.",
    returns:
      "Ask ROCKBROS for a return authorization within 30 days of receiving your item; it must be unused, with tags and packaging. Sale and clearance items are final. ROCKBROS pays return shipping for wrong, damaged or faulty items (report them within 72 hours), otherwise the buyer does. Products also carry a 2-year warranty against manufacturing defects.",
    ways: [
      {
        title: "Christmas sale",
        text: "When we checked on December 16, ROCKBROS's Christmas Sale took 12% off two items and 15% off three or more.",
        until: "2026-12-26",
        short: "Up to 15% off",
      },
      {
        title: "Military and first responder discount",
        text: "Active and retired military, their families and first responders who verify with GovX ID get a single-use 20% off code for one-time purchases.",
        q: "Does ROCKBROS have a military discount?",
      },
    ],
  },
  "runners-essentials-by-without-limits": {
    checked: "2026-12-24",
    shipping:
      "Runners Essentials ships in the continental US by USPS at a flat rate that depends on how many items you order, shown at checkout; Alaska and Hawaii may cost more, and there is no express option. Orders leave within 24 hours and usually arrive in 3–7 days. Clothing ships worldwide, while international vitamin orders are limited to a 3-month supply each.",
    returns:
      "Vitamins can be returned within 30 days of purchase, even with one bottle opened, for a refund minus the original shipping; any other bottles must be unopened. Clothing can be returned or exchanged within 60 days of the shipping date. The buyer pays return shipping, and you ask the store for a return authorization first.",
    ways: [
      { title: "First-order discount", text: "Signing up for emails on the store's home page gets $10 off a first order of $50 or more." },
      { title: "Subscribe and save", text: "The store says subscribing to its daily vitamin saves up to 35% and ships free; a subscription renews automatically and can be skipped or cancelled at any time." },
      { title: "Loyalty points", text: "Joining is free. The rewards page lists 5 points for every $1 spent and 100 points on your birthday; 500 points make a $5 coupon and 1,000 points a $10 one." },
      { title: "Sale", text: "Marked-down running tops, a jacket and accessories are in the store's Sale collection." },
    ],
  },
  simpletics: {
    checked: "2026-12-16",
    shipping:
      "Simpletics ships from Florida. US orders of $35 or more and all subscription orders ship free; smaller US orders cost $5.99. International orders cost $9.99 under $60 and ship free above it. Orders leave in 1–3 business days and reach the contiguous US in 2–5 business days after that.",
    returns:
      "Simpletics gives a 30-day money-back guarantee from delivery, even on opened and used products and without the packaging: email the store with your order number. Most refunds need nothing sent back, and when a return is needed the label is free. Damaged, leaking or wrong items are replaced free if reported with a photo within 30 days. Gift cards and free gifts are not refundable.",
    ways: [
      {
        title: "Christmas sale",
        text: "Simpletics' Christmas sale takes up to 20% off its styling kits until December 31, 11:59pm ET.",
        until: "2026-12-31",
        short: "Up to 20% off kits",
      },
      {
        title: "Kits and subscriptions",
        text: "Styling kits bundle two or three products, such as salt spray with hair clay or curl mousse, and subscriptions ship free in the US and can be skipped, changed or cancelled at any time.",
      },
    ],
  },
  sjcam: {
    checked: "2026-12-17",
    shipping:
      "SJCAM's official store ships free to the US on orders over $110. It says US orders arrive in 3–5 days and European orders in 3–10 days.",
    returns:
      "Products bought on sjcamstores.com can be returned within 30 days of purchase: unopened ones for a refund, opened ones may be charged a 15% restocking fee. If the item is wrong or faulty, the refund is full and includes return postage; otherwise the buyer pays it, and the original shipping cost is not refunded. Defective products can be swapped within 30 days of delivery and repaired or replaced after that while the warranty lasts. Email support before sending anything back.",
    ways: [
      {
        title: "Christmas sale",
        text: "When we checked on December 16, SJCAM was running a Christmas Sale on its action and body cameras.",
        until: "2026-12-26",
      },
    ],
  },
  skymd: {
    checked: "2026-12-14",
    shipping:
      "SkyMD ships within the US only, from Wisconsin. Orders over $35 ship free; below that, UPS standard shipping (3–5 business days) is $5.95 and USPS Priority (1–3 business days) is $14.95.",
    returns:
      "SkyMD's refund policy allows returns within 90 days of purchase for a refund or store credit, though its FAQ page still says 30 days. Only items bought on tryskymd.com qualify, and a flavor can be swapped for another of equal value that is in stock.",
    ways: [
      {
        title: "Military and first responder discount",
        q: "Does SkyMD have a military or first responder discount?",
        text: "Yes: current and former US military, their spouses and dependents, and first responders get 30% off after verifying with GovX ID, which gives a single-use code (one per day at most).",
      },
      { title: "Subscribe and save", text: "A subscription takes 20% off every recurring order and ships free; deliveries can be swapped, paused or cancelled." },
      { title: "SkyMD Rewards", text: "Members get 50 points for signing up and earn points on every order, redeemable for discounts at checkout." },
    ],
  },
  "sodapup-true-dogs-llc": {
    checked: "2026-12-12",
    shipping:
      "Standard shipping is free on orders of $40 or more (after discounts, before tax) in the continental US; orders to Alaska, Hawaii and other countries pay shipping. Most orders leave the Colorado warehouse in 1–2 business days, a little longer at peak times.",
    returns:
      "Unused items in their original packaging can be returned within 30 days of purchase; sale and clearance items, gift cards and toys a pet has used can't. The buyer pays return shipping unless the item was faulty or wrong, and the original shipping charge isn't refunded. Refunds take 5–10 business days to show.",
    ways: [
      { title: "Bundles", text: "SodaPup sells 2- and 3-pack bundles of its toys and lick mats; the unpackaged lick mat bundle was 3 for the price of 1 when we checked." },
      { title: "Cosmetic seconds", text: "Toys with small cosmetic flaws are sold for less in the Cosmetic Seconds & Clearance collection, including bulk packs for daycares and kennels." },
    ],
  },
  "spinefitter-by-sissel": {
    checked: "2026-12-21",
    shipping:
      "Spinefitter delivers only to mainland addresses in the countries it ships to; the cost depends on the delivery zone and is shown at checkout. The last orders of 2026 go out on December 30.",
    returns:
      "Spinefitter is sold by SISSEL in Germany. You can withdraw from a purchase within 14 days of receiving it without giving a reason, and SISSEL refunds the payment, including standard delivery, within 14 days. The buyer pays to send the item back, and sealed hygiene items can't be returned once opened.",
  },
  "sunrise-flour-mill": {
    checked: "2026-12-23",
    shipping:
      "Within the continental US, Sunrise Flour Mill ships free on orders of $150 or more. Orders from $70 to $149.99 pay a flat $9.99, or $14.99 if they weigh over 21 pounds, and smaller orders pay the carrier's rate. Alaska, Hawaii, Puerto Rico and other US territories always pay the carrier's rate, and P.O. boxes and APO/FPO addresses aren't served. Orders usually leave within 2–4 business days.",
    returns:
      "All sales are final: Sunrise Flour Mill doesn't take returns or exchanges. If something arrives damaged, defective or wrong, contact the mill as soon as possible with your order number and photos; it may send a replacement or a refund, and approved refunds go back to the original payment method within 10 business days.",
    ways: [
      {
        title: "Subscribe and save",
        q: "Does Sunrise Flour Mill have a subscription discount?",
        text: "Yes. On the flours and mixes we checked on December 23, choosing Subscribe and save took 10% off, with a delivery every 30, 60, 90 or 120 days. The subscription renews and charges your card automatically until you cancel, which you can do from your account before the next order ships.",
      },
      { title: "Local pickup", text: "Orders placed online can be collected from the mill in Wyoming, Minnesota, on Tuesday, Wednesday and Thursday mornings from 9 to 12; choose pickup at checkout." },
      { title: "Newsletter", text: "Sunrise Flour Mill's mailing list sends news of specials, deals and new products." },
    ],
  },
  "supreme-hair-and-beauty": {
    checked: "2026-12-12",
    shipping:
      "US orders over $95 ship free by standard shipping. Weekend and holiday orders start processing the next business day, and international buyers pay any customs duties and import taxes. Shipping charges aren't refunded.",
    returns:
      "Returns have to be started within 14 days of receiving the order, for items that are unused, unopened and in their original packaging, and approved returns lose a 25% restocking fee. Clearance wigs, skincare, opened cosmetics and worn wigs or hair are final sale. A damaged or defective item must be reported within 7 days, with photos.",
    ways: [
      { title: "Clearance wigs", text: "The clearance section has wigs and crochet hair at reduced prices; clearance items are final sale." },
      { title: "3-bundle deals", text: "Supreme Hair & Beauty sells hair bundles as 3-bundle deals." },
      { title: "Dollar deals", text: "Supreme Hair & Beauty has Dollar Deals ($5 or less) and $10 and Under collections." },
    ],
  },
  tabasquishy: {
    checked: "2027-01-01",
    shipping:
      "US orders over $59 ship free; smaller orders pay $6.99. Orders are processed in 2–3 business days and take about 8–14 business days to arrive in the US. It also ships to Canada, the UK, much of Europe and Asia, with free shipping over a set amount in each.",
    returns:
      "A return can be requested within 30 days of delivery by emailing TabaSquishy first; keep the package and seal unopened. If the mistake or defect is TabaSquishy's, the refund is full, return shipping included; after a change of mind, the buyer pays the return shipping, and if the order shipped free, the standard shipping cost comes off the refund. Sale items can't be returned. Quality problems must be reported with photos within 5 business days of delivery.",
    ways: [
      { title: "TABA Coins", text: "TabaSquishy's loyalty program gives TABA Coins for shopping, product reviews and other actions: 100 coins take $1 off, and 1,000 coins can be swapped for a 15% off coupon." },
      { title: "Refer a friend", text: "When a friend shops with your referral link, TabaSquishy gives each of you 15% off." },
      { title: "Newsletter", text: "TabaSquishy sends its seasonal discounts and promotions to newsletter subscribers." },
    ],
  },
  tabs: {
    checked: "2026-12-26",
    shipping:
      "Tabs ships by DHL from $6.97, with tracking, or by faster FedEx service at a price shown at checkout. Standard delivery takes 3–7 days, in plain, insulated packaging. Most orders leave the same day, Monday to Saturday, except on holidays. Tabs also takes orders from outside the US, but doesn't refund shipments that customs seizes.",
    returns:
      "Tabs refunds its chocolate and Dream Tongue Tabs, opened or not, if you email within 30 days of delivery; it may ask for the product back first. Fragrances can be refunded within 30 days too, and you may keep the bottle. If something arrives damaged or melted, send a photo for a replacement.",
    ways: [
      {
        title: "First-order offer",
        q: "Does Tabs have a first order discount?",
        text: "Yes. When we checked on December 26, the sign-up form on tabs.co offered 20% off a first order of the original chocolate.",
      },
      { title: "Autoship", text: "Getting the chocolate every 30, 60 or 90 days takes 10% off each box, with free shipping from the second order. You can cancel by email before the next order ships." },
      { title: "Bigger packs and bundles", text: "One box of chocolate is $29.99; the price per box drops 7% with two boxes and 16% with three. The perfume and tongue tab bundles save 7–28% and ship free in the US." },
    ],
  },
  syncwire: {
    checked: "2026-12-18",
    shipping:
      "Syncwire's shipping policy says orders to the US ship free (its home page mentions free shipping from $15). The UK, Germany, France, Italy and Spain pay $3.99 under $35 and nothing from $35; other listed EU countries pay a $6.99 flat rate. Orders are processed in about 1 business day and take 2–5 business days in transit, and import duties are prepaid.",
    returns:
      "Syncwire accepts unused, unopened items in their original packaging within 30 days of dispatch, even after a change of mind; email support for the return address. The buyer pays return shipping unless the item has a confirmed quality problem, and a fee may apply to used or broken items. Products bought on syncwire.com have a 3-year warranty.",
    ways: [
      {
        title: "First order sign-up",
        text: "Syncwire offers 10% off your first purchase when you subscribe to its emails.",
      },
    ],
  },
  "tarkine-athletics": {
    checked: "2026-12-22",
    shipping:
      "US shipping is free on orders over $130 and $15 below that, by DHL with tracking; any US import duties are the buyer's to pay. UK and Europe: free over £100 or €115. Orders leave from Western Australia, and most need a signature on delivery.",
    returns:
      "Shoes can be returned even after running in them. Tarkine's returns page gives 30 days from delivery, but its refund policy still says 14, so send them back within 14 days to be safe. Clothing and gear have 30 days, unworn with tags attached. Returns go to Tarkine in Australia and the buyer pays the shipping for a refund; exchanges are free.",
    ways: [
      {
        title: "Boxing Day early release",
        text: "On December 26 only, Tarkine takes 10% off its new Autopilot 2 and Huon road shoes at checkout, with no code. They then go off sale until January 1, when they return at full price.",
        until: "2026-12-26",
      },
      { title: "Deals page", text: "When we checked on December 22, Tarkine's Deals page had up to 15% off selected shoes, tees and caps, plus a bigger clearance markdown on the Pademelon, with no code needed." },
      { title: "Re-Run shoes", text: "Tarkine's Re-Run range gives shoes a second life and sells them for less than new pairs." },
      { title: "Rewards program", text: "Tarkine runs its own rewards program." },
    ],
  },
  "thailand-betta-fish": {
    checked: "2026-12-27",
    shipping:
      "The fish fly from Thailand on scheduled dates, not daily, and checkout confirms your departure date. The shipping page gives 3–5 business days in transit to the US and UK, while the shipping policy allows 5–7 for processing and 5–7 more for US delivery. The store says the shipping price at checkout includes customs. An adult has to sign, and P.O. boxes aren't served.",
    returns:
      "Live fish can't be returned. If one arrives dead, contact the store within 12 hours of delivery with clear photos of it in the unopened bag; the guarantee refunds the price of the fish, not the shipping. The store's pages disagree on whether flowerhorns are covered, so ask before you order one. Canceling before the fish ship costs a 10% fee.",
    ways: [
      {
        title: "Holiday deal",
        text: "Thailand Betta Fish's home page announces $20 off sitewide through December 31, 2026.",
        until: "2026-12-31",
        short: "$20 off sitewide",
      },
      { title: "Email list", text: "Subscribers to the store's emails get special offers, giveaways and deals on rare bettas." },
      { title: "Wholesale", text: "Thailand Betta Fish also sells bettas in bulk at wholesale prices; the live arrival guarantee doesn't apply to those orders." },
    ],
  },
  trivita: {
    checked: "2026-12-30",
    shipping: "Shipping is free on orders over $89, and orders are processed within 2 business days.",
    returns: "TriVita gives a full refund, minus shipping, if you're not satisfied within 60 days of the order date.",
    ways: [
      {
        title: "Premier Membership",
        q: "Does TriVita have a membership discount?",
        text: "Yes: registering a free TriVita account makes you a Premier Member. Each order then earns VitaPoints worth 20% of its listed price to spend at checkout, and subscriptions save an additional 10%.",
      },
      { title: "Refer a friend", text: "A friend you refer gets $30 off a first purchase of $50 or more, and you get $30 in VitaPoints." },
      { title: "Bundles", text: "TriVita also sells its products in bundles." },
    ],
  },
  watchdives: {
    checked: "2026-12-30",
    shipping:
      "Watchdives ships to most countries. Most in-stock orders leave in 1–3 business days; postal shipping with taxes included usually takes 7–15 business days (up to 15–25 in peak periods), express 4–6 and orders from a local warehouse 2–7.",
    returns:
      "New products can be returned for a change of mind within 30 days of delivery, unworn and with the bracelet not resized, after Watchdives authorizes the return. New Watchdives-branded watches include a 24-month limited warranty. Clearance and promotional items may have other terms.",
    ways: [
      { title: "Hot Sale", text: "Watchdives keeps a Hot Sale collection. When we checked on December 30, many of its watches were marked down from their regular price." },
      {
        title: "Pre-owned watches",
        text: "Watchdives runs a pre-owned store with listings for US delivery. When we checked, selected pre-owned watches were 10% off when you buy two, 15% off for three and 20% off for four or more, with no code needed.",
      },
    ],
  },
  yofidra: {
    checked: "2026-12-26",
    shipping:
      "Orders usually leave within 3 business days, from warehouses in Germany, France, the US and other places, with carriers like DHL, FedEx and GLS. Average delivery is 6–10 business days to the US, 3–7 to Europe and 10–15 to Canada; holidays and customs can add time.",
    returns:
      "YOFIDRA accepts returns within 30 days of receipt. Faulty or wrong items go back free; after a change of mind, the buyer pays return shipping and a 5% restocking fee. Ask support for the return address first, as the one on the package isn't valid. Tools bought from its own store have a 1-year warranty and batteries 6 months.",
    ways: [
      { title: "First-order offer", text: "YOFIDRA gives 10% off a first order for joining its newsletter." },
      { title: "Tool sets", text: "YOFIDRA sells cordless combo kits, such as a drill with a circular saw or an impact wrench with an angle grinder." },
    ],
  },
  "zuma-nutrition": {
    checked: "2026-12-22",
    shipping:
      "US orders over $90 ship free. Orders leave California within 1–3 business days by USPS or UPS. Zuma also ships to Canada, Mexico, Australia, New Zealand, the UK and several European countries, with duties and taxes shown at checkout.",
    returns:
      "Unopened, sealed products can be returned within 30 days of the order for a refund of the product price; opened supplements and personal care can't. If something arrives damaged or wrong, or you react to a product, email Zuma within 30 days. Always email before sending anything back; the buyer pays return shipping unless Zuma sent the wrong item.",
    ways: [
      {
        title: "Subscribe & save",
        text: "Zuma Nutrition's subscriptions save 10% on each order, and you can skip, swap or cancel at any time.",
        q: "Does Zuma Nutrition have a subscription discount?",
      },
      { title: "First-order offer", text: "Zuma Nutrition gives 10% off a first order for signing up with your email." },
      { title: "Subscriber rewards", text: "Subscribers are enrolled automatically: a free probiotic comes in the second box, $10 in store credit after the third order in a row, then free shipping and 3% back in credit from the fourth. Credit expires after 100 days." },
    ],
  },
};

/** Today's offers from a store's ways to save (ended offers drop off by themselves). */
export function liveWays(facts: StoreFacts | undefined, now = new Date()) {
  const today = now.toISOString().slice(0, 10);
  return (facts?.ways ?? []).filter((w) => !w.until || w.until >= today);
}

const topNumber = (s: string) => Math.max(0, ...(s.match(/\d+/g) ?? []).map(Number));

/** Dated sales running now that carry a `short` label, biggest number first: the home page's seasonal banner lists them. */
export function seasonalSales(now = new Date()) {
  return Object.entries(STORE_FACTS)
    .flatMap(([slug, f]) => liveWays(f, now).flatMap((w) => (w.until && w.short ? [{ slug, short: w.short }] : [])))
    .sort((a, b) => topNumber(b.short) - topNumber(a.short));
}
