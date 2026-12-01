import type { MetadataRoute } from "next";
import { db } from "@/lib/db";
import { siteUrl } from "@/lib/utils";
import { listedStoreWhere } from "@/lib/queries";
import { MIN_INDEXED_CATEGORY_STORES } from "@/lib/seo";
import { STORE_FACTS } from "@/config/store-facts";
import { GUIDES } from "@/config/savings-guides";
import { REVIEWS_CHECKED, SHOPPER_REVIEWS } from "@/config/shopper-reviews";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [stores, categories] = await Promise.all([
    db.store.findMany({
      where: listedStoreWhere,
      select: { slug: true, updatedAt: true, coupons: { select: { updatedAt: true }, orderBy: { updatedAt: "desc" }, take: 1 } },
    }),
    // A category with too few stores is a thin page (see MIN_INDEXED_CATEGORY_STORES).
    db.category.findMany({ select: { slug: true, _count: { select: { stores: { where: listedStoreWhere } } } } }),
  ]);
  const staticPages = ["", "/stores", "/categories", "/deals", "/savings-tips", "/about", "/contact", "/disclosure", "/privacy", "/terms"];
  return [
    ...staticPages.map((p) => ({ url: siteUrl(p || "/"), changeFrequency: "daily" as const, priority: p === "" ? 1 : 0.6 })),
    ...categories.filter((c) => c._count.stores >= MIN_INDEXED_CATEGORY_STORES).map((c) => ({ url: siteUrl(`/categories/${c.slug}`), changeFrequency: "daily" as const, priority: 0.7 })),
    ...stores.map((s) => ({ url: siteUrl(`/stores/${s.slug}`), lastModified: storeLastModified(s), changeFrequency: "daily" as const, priority: 0.8 })),
    // Only the guides: the per-store deal articles now redirect to their store pages (next.config.mjs).
    ...GUIDES.map((g) => ({ url: siteUrl(`/savings-tips/${g.slug}`), lastModified: new Date(g.date), changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}

/**
 * When a store page last really changed: the store row, its newest coupon change, the day its shipping/returns facts
 * were checked, or the weekly ratings check (the page shows that date). Store rows alone were weeks behind the page,
 * so Google had no reason to come back after intros, facts and codes changed.
 */
function storeLastModified(s: { slug: string; updatedAt: Date; coupons: { updatedAt: Date }[] }) {
  const dates = [s.updatedAt, s.coupons[0]?.updatedAt];
  const checked = STORE_FACTS[s.slug]?.checked;
  if (checked) dates.push(new Date(`${checked}T12:00:00Z`));
  if (SHOPPER_REVIEWS[s.slug]) dates.push(new Date(`${REVIEWS_CHECKED}T12:00:00Z`));
  return new Date(Math.max(...dates.filter((d): d is Date => !!d).map((d) => d.getTime())));
}
