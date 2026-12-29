// When the codes were last tried in their stores' own carts. The weekly scheduled task new-coupon-weekly-code-check
// (Sunday evening, Vietnam time) puts products in each store's cart, applies the code and reads the discount; codes
// that fail twice are deleted. After its test run it sets CODES_TESTED to the day the tests started and
// CODES_NOT_TESTED to the stores whose sites could not be tested that run.
// Store pages show this date on each tested code, in the subline under the H1 and in the FAQ.

export const CODES_TESTED = "2026-12-29";

/** Store slugs (as in /stores/<slug>, e.g. "tarkine-athletics") whose codes could not be tested in the last run (the site blocked the test or lists no products). */
export const CODES_NOT_TESTED: string[] = ["ocoopa", "premium-cocoa-powder-suppliers", "knork", "ododos", "6am-nutrition", "gelshadow", "simpletics"];

/** Codes added after this moment were not in the sheet when the weekly run read it, so they were not part of it. */
const RUN_START = new Date(`${CODES_TESTED}T00:00:00+07:00`);

/** The day this code was last tried in its store's cart, or null when the last weekly run did not test it. */
export function codeTestedOn(storeSlug: string, c: { code: string | null; discountLabel: string | null; createdAt: Date }) {
  if (!c.code || !c.discountLabel || CODES_NOT_TESTED.includes(storeSlug) || c.createdAt >= RUN_START) return null;
  return new Date(`${CODES_TESTED}T12:00:00Z`);
}
