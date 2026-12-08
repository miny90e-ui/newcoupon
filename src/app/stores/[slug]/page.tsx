import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronDown, Flame, Gift, Star } from "lucide-react";
import { db } from "@/lib/db";
import { couponCardInclude, getSavedIds, listedStoreWhere, liveCouponWhere } from "@/lib/queries";
import { getSession } from "@/lib/session";
import { shopItems } from "@/lib/store-showcase";
import { STORE_INTROS } from "@/config/store-intros";
import { SHOPPER_REVIEWS } from "@/config/shopper-reviews";
import { STORE_FACTS, liveWays } from "@/config/store-facts";
import { storeFaq, storeHeading, storeMeta } from "@/lib/seo";
import { cn, formatDate, monthYear, siteUrl } from "@/lib/utils";
import { StoreLogo } from "@/components/store-logo";
import { CouponRow } from "@/components/coupon-row";
import { codeTestedOn } from "@/config/code-tests";
import { searchWords } from "@/config/store-keywords";
import { CouponReveal } from "@/components/coupon-reveal";
import { StoreTile } from "@/components/store-tile";
import { ReviewSummary } from "@/components/shopper-reviews";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ c?: string; type?: string }> };

const offerSelect = { code: true, discountLabel: true, title: true, createdAt: true } as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const store = await db.store.findFirst({
    where: { slug, ...listedStoreWhere },
    select: { name: true, coupons: { where: liveCouponWhere(), select: offerSelect } },
  });
  if (!store) return {};
  const kw = searchWords(slug);
  const testedOn = store.coupons.map((o) => codeTestedOn(slug, o)).find(Boolean) ?? null;
  const { title, description } = storeMeta({
    name: store.name,
    offers: store.coupons,
    codeWords: kw.words,
    thirdWord: kw.third,
    searchName: kw.name,
    testedOn,
    facts: STORE_FACTS[slug],
    reviews: SHOPPER_REVIEWS[slug],
  });
  return {
    title,
    description,
    alternates: { canonical: `/stores/${slug}` },
    openGraph: { title, description },
  };
}

export default async function StorePage({ params, searchParams }: Props) {
  const [{ slug }, { c, type }] = await Promise.all([params, searchParams]);
  const store = await db.store.findFirst({ where: { slug, ...listedStoreWhere }, include: { category: true } });
  if (!store) notFound();

  const session = await getSession();
  const live = liveCouponWhere();
  const typeFilter = type === "code" ? { type: "CODE" as const } : type === "deal" ? { type: "DEAL" as const } : {};

  const [coupons, expired, related, saved, counts, items, offers] = await Promise.all([
    db.coupon.findMany({
      where: { ...live, storeId: store.id, ...typeFilter },
      include: couponCardInclude,
      orderBy: [{ featured: "desc" }, { exclusive: "desc" }, { createdAt: "desc" }],
    }),
    db.coupon.findMany({
      where: { storeId: store.id, active: true, expiresAt: { lte: new Date() } },
      include: couponCardInclude,
      orderBy: { expiresAt: "desc" },
      take: 5,
    }),
    store.categoryId
      ? db.store.findMany({ where: { categoryId: store.categoryId, NOT: { id: store.id }, ...listedStoreWhere }, take: 6, orderBy: { featured: "desc" } })
      : Promise.resolve([]),
    getSavedIds(session?.userId),
    db.coupon.groupBy({ by: ["type"], where: { ...live, storeId: store.id }, _count: true }),
    shopItems(store),
    // Every live offer, whatever tab is open: the FAQ answers about the store, not the filtered list.
    db.coupon.findMany({ where: { ...live, storeId: store.id }, select: offerSelect }),
  ]);
  const intro = STORE_INTROS[store.slug] ?? store.description;
  const facts = STORE_FACTS[store.slug];
  const reviews = SHOPPER_REVIEWS[store.slug];
  // Ways with a question are answered in the FAQ; the rest get their own section.
  const ways = liveWays(facts).filter((w) => !w.q);
  // The weekly check's date, shown only when it really tried at least one of this store's live codes.
  const testedOn = offers.map((o) => codeTestedOn(store.slug, o)).find(Boolean) ?? null;
  const kw = searchWords(store.slug);
  const faq = storeFaq({ name: store.name, intro, offers, reviews, facts, testedOn, codeWords: kw.words });

  const nCodes = counts.find((x) => x.type === "CODE")?._count ?? 0;
  const nDeals = counts.find((x) => x.type === "DEAL")?._count ?? 0;
  const tabs = [
    { key: undefined, label: `All (${nCodes + nDeals})` },
    { key: "code", label: `Codes (${nCodes})` },
    { key: "deal", label: `Deals (${nDeals})` },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Stores", item: siteUrl("/stores") },
          { "@type": "ListItem", position: 3, name: store.name, item: siteUrl(`/stores/${store.slug}`) },
        ],
      },
      ...(faq.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
          ]
        : []),
    ],
  };

  return (
    <div className="container-page py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link href="/" className="hover:text-ink">Home</Link></li>
          <li aria-hidden>/</li>
          <li><Link href="/stores" className="hover:text-ink">Stores</Link></li>
          <li aria-hidden>/</li>
          <li aria-current="page" className="font-medium text-ink">{store.name}</li>
        </ol>
      </nav>

      <div className="mt-6 grid gap-8 lg:grid-cols-[300px_1fr]">
        <aside className="min-w-0 space-y-6">
          <div className="card flex flex-col items-center p-5 text-center">
            <StoreLogo name={store.name} logoUrl={store.logoUrl} className="size-20 text-2xl lg:size-28 lg:text-3xl" />
            {intro && <p className="mt-4 text-sm leading-relaxed text-body">{intro}</p>}
            {items.length > 0 && (
              <section aria-labelledby="best-sellers" className="mt-5 w-full text-left">
                {/* A label, not a heading: this card comes before the H1 in the page, and the H1 should be its first heading. */}
                <p id="best-sellers" className="flex items-center gap-1.5 text-sm font-extrabold">
                  <Flame className="size-4 text-brand" aria-hidden />
                  {store.name} best sellers
                </p>
                {/* A strip to swipe on phones, a grid in the desktop sidebar. */}
                <ul className="-mx-5 mt-2.5 flex snap-x gap-2.5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-2 lg:overflow-visible lg:px-0">
                  {items.map((it) => (
                    <li key={it.image} className="w-32 shrink-0 snap-start overflow-hidden rounded-xl bg-brand-tint lg:w-auto">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={it.image} alt={it.title} loading="lazy" className="aspect-square w-full bg-white object-contain p-1" />
                      <div className="p-2">
                        <p className="line-clamp-2 text-xs font-semibold leading-snug text-ink">{it.title}</p>
                        {it.price && <p className="mt-0.5 text-xs font-bold text-brand">{it.price}</p>}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {store.category && (
              <Link href={`/categories/${store.category.slug}`} className="mt-4 text-sm text-muted hover:text-ink">
                More {store.category.name} stores
              </Link>
            )}
          </div>
        </aside>

        <div className="min-w-0">
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-4xl">{storeHeading(kw.name ?? store.name, offers, kw.words)}</h1>
          <p className="mt-2 text-muted">
            {nCodes + nDeals} active {nCodes + nDeals === 1 ? "offer" : "offers"} ·{" "}
            {testedOn ? `Codes tested ${formatDate(testedOn)}` : `Updated ${monthYear()}`}
          </p>

          <div role="tablist" aria-label="Filter offers" className="mt-6 flex gap-2 overflow-x-auto">
            {tabs.map((t) => {
              const active = (type ?? undefined) === t.key || (!t.key && !["code", "deal"].includes(type ?? ""));
              return (
                <Link
                  key={t.label}
                  role="tab"
                  aria-selected={active}
                  href={t.key ? `/stores/${store.slug}?type=${t.key}` : `/stores/${store.slug}`}
                  scroll={false}
                  className={active ? "btn bg-ink text-white" : "btn-outline"}
                >
                  {t.label}
                </Link>
              );
            })}
          </div>

          {/* Not shown: keeps the headings in order (H1, then H2 before the cards' H3 titles). */}
          <h2 className="sr-only">
            {store.name} promo codes and deals
          </h2>
          <div className="mt-5 space-y-4">
            {coupons.length === 0 ? (
              <p className="card p-8 text-center text-muted">No active offers right now. Check back soon.</p>
            ) : (
              coupons.map((cp) => <CouponRow key={cp.id} coupon={cp} saved={saved.has(cp.id)} testedOn={codeTestedOn(store.slug, cp)} />)
            )}
          </div>

          {/* The ratings used to sit in a separate article per store; that article was merged into this page (2026-12-01). */}
          {reviews && (
            <section className="mt-8 rounded-2xl bg-[#fff7d6] p-4 ring-1 ring-black/5 sm:p-5" aria-labelledby="reviews-title">
              <h2 id="reviews-title" className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight sm:text-xl">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gold text-ink">
                  <Star className="size-4" aria-hidden />
                </span>
                {store.name} reviews: what shoppers say
              </h2>
              <div className="mt-3">
                <ReviewSummary reviews={reviews} storeWebsite={store.website} />
              </div>
            </section>
          )}

          {ways.length > 0 && (
            <section className="mt-5 rounded-2xl bg-brand-tint p-4 ring-1 ring-black/5 sm:p-5" aria-labelledby="ways-title">
              <h2 id="ways-title" className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight sm:text-xl">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand text-white">
                  <Gift className="size-4" aria-hidden />
                </span>
                More ways to save at {store.name}
              </h2>
              <ul className={cn("mt-3 grid gap-2", ways.length > 1 && "sm:grid-cols-2")}>
                {ways.map((w) => (
                  <li key={w.title} className="rounded-xl bg-surface p-3 text-sm leading-relaxed text-body">
                    <strong className="block text-ink">{w.title}</strong>
                    {w.text}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {expired.length > 0 && (
            <details className="mt-10">
              <summary className="cursor-pointer text-lg font-bold text-ink">Recently expired {store.name} coupons</summary>
              <p className="mt-1 text-sm text-muted">These may no longer work, but some stores still accept them.</p>
              <div className="mt-4 space-y-4">
                {expired.map((cp) => <CouponRow key={cp.id} coupon={cp} saved={saved.has(cp.id)} expired />)}
              </div>
            </details>
          )}

          {faq.length > 0 && (
            <section className="mt-10" aria-labelledby="faq-title">
              <h2 id="faq-title" className="section-title">
                {store.name} promo code FAQ
              </h2>
              <div className="mt-4 divide-y divide-line overflow-hidden rounded-2xl bg-surface ring-1 ring-black/5">
                {faq.map((f, i) => (
                  <details key={f.q} open={i === 0} className="group">
                    <summary className="flex cursor-pointer list-none items-center gap-3 p-4 text-[15px] font-bold text-ink hover:bg-brand-tint [&::-webkit-details-marker]:hidden">
                      <span className="flex-1">{f.q}</span>
                      <ChevronDown className="size-4 shrink-0 text-brand transition-transform group-open:rotate-180" aria-hidden />
                    </summary>
                    <p className="px-4 pb-4 text-sm leading-relaxed text-body">{f.a}</p>
                  </details>
                ))}
              </div>
              {facts && (
                <p className="mt-2 text-xs text-muted">
                  Shipping and return answers come from {store.name}&apos;s own policy pages, checked {formatDate(new Date(`${facts.checked}T12:00:00Z`))}.
                </p>
              )}
            </section>
          )}

          {related.length > 0 && (
            <section className="mt-12" aria-labelledby="related-title">
              <h2 id="related-title" className="section-title">Similar stores</h2>
              <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-4 xl:grid-cols-6">
                {related.map((s) => <StoreTile key={s.id} store={s} />)}
              </div>
            </section>
          )}
        </div>
      </div>
      <CouponReveal couponId={c} />
    </div>
  );
}
