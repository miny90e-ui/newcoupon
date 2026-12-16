import Link from "next/link";
import { Gift, Snowflake } from "lucide-react";
import { Countdown } from "./countdown";

/**
 * Christmas: from the end of Cyber Monday (the Black Friday banner goes first while it runs) until Christmas Day is
 * over in US Eastern time (UTC-5), the home page wears a Christmas look; then it goes back to normal by itself, every year.
 */
export function christmas(now = new Date()) {
  const year = now.getUTCFullYear();
  // The earliest Cyber Monday can end; before the real end the page still picks the Black Friday banner.
  const showFrom = new Date(Date.UTC(year, 10, 27, 5));
  const day = new Date(Date.UTC(year, 11, 25, 5));
  const ends = new Date(Date.UTC(year, 11, 26, 5));
  if (now < showFrom || now >= ends) return null;
  return { day, ends };
}

/** A store's dated sale, for the "Holiday sales on now" row and the gift tags. */
export type SeasonalSale = { slug: string; name: string; short: string };

// Snowflakes scattered over the backdrop: position, size, twinkle delay. The lower ones keep to the edges, clear of
// the sale chips, and only show from sm up.
const FLAKES = [
  { at: "left-[5%] top-[24%]", size: "size-4", delay: "0s" },
  { at: "left-[2.5%] bottom-[30%] max-sm:hidden", size: "size-3", delay: "1.2s" },
  { at: "left-[29%] top-[12%]", size: "size-2.5", delay: "0.5s" },
  { at: "right-[2.5%] bottom-[24%] max-sm:hidden", size: "size-4", delay: "1.7s" },
  { at: "right-[27%] top-[14%]", size: "size-3", delay: "0.2s" },
  { at: "right-[6%] top-[34%]", size: "size-2.5", delay: "0.9s" },
];

// Fairy lights along the top edge: left position in %, gold or white bulb.
const LIGHTS = Array.from({ length: 15 }, (_, i) => ({ left: 3 + i * 6.7, gold: i % 2 === 0, delay: `${(i % 5) * 0.45}s` }));

const TAGS = [
  { at: "left-10 top-[40%] -translate-y-1/2 -rotate-6", delay: "0s" },
  { at: "right-10 top-[40%] -translate-y-1/2 rotate-6", delay: "1.2s" },
];

/** Home page title panel for the Christmas season: evergreen night, fairy lights, snow, and the stores' holiday sales. */
export function ChristmasHero({ day, ends, sales }: { day: Date; ends: Date; sales: SeasonalSale[] }) {
  const year = day.getUTCFullYear();

  return (
    <section className="container-page pt-4 sm:pt-6">
      <div className="relative isolate overflow-hidden rounded-[20px] bg-ink px-4 pb-6 pt-6 text-center text-white sm:rounded-[24px] sm:px-10 sm:pb-8 sm:pt-9">
        {/* Backdrop: teal and gold glow, snow, outlined MERRY CHRISTMAS lettering, snowflakes, lights, a snow bank */}
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute -left-24 -top-24 size-80 rounded-full bg-brand/45 blur-3xl" />
          <div className="absolute -bottom-28 -right-20 size-96 rounded-full bg-gold/20 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.12)_1px,transparent_1.5px)] [background-size:18px_18px]" />
          <div className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.1)_1.5px,transparent_2px)] [background-position:9px_23px] [background-size:46px_46px]" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[80px] font-black uppercase leading-none tracking-tighter text-transparent [-webkit-text-stroke:1.5px_rgb(255_255_255/0.07)] sm:text-[130px] lg:text-[170px]">
            Merry Christmas
          </span>
          {FLAKES.map(({ at, size, delay }) => (
            <Snowflake
              key={at}
              className={`absolute ${at} ${size} text-white/80 motion-safe:animate-[nc-twinkle_2.8s_ease-in-out_infinite]`}
              style={{ animationDelay: delay }}
            />
          ))}
          <div className="absolute inset-x-0 top-3 h-px bg-white/20" />
          {LIGHTS.map(({ left, gold, delay }) => (
            <span
              key={left}
              className={`absolute top-3 size-2 -translate-x-1/2 rounded-full motion-safe:animate-[nc-twinkle_2.4s_ease-in-out_infinite] ${
                gold ? "bg-gold shadow-[0_0_10px_2px_rgb(255_210_63/0.6)]" : "bg-white shadow-[0_0_10px_2px_rgb(255_255_255/0.5)]"
              }`}
              style={{ left: `${left}%`, animationDelay: delay }}
            />
          ))}
          <Bauble className="left-[9%] hidden sm:block" ball="bg-gold" length="h-10" />
          <Bauble className="right-[10%] hidden sm:block" ball="bg-brand ring-2 ring-gold/70" length="h-14" />
          <div className="absolute inset-x-0 bottom-0 h-3 bg-[radial-gradient(circle_at_50%_100%,rgb(255_255_255/0.9)_68%,transparent_70%)] [background-size:26px_12px]" />
        </div>

        <GiftTags sales={sales} />

        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
          <p data-nosnippet className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-ink">
            <Gift className="size-3.5" aria-hidden /> Christmas deals {year}
          </p>
          <Countdown starts={day.getTime()} ends={ends.getTime()} labels={{ before: "Christmas in", live: "Merry Christmas! Deals end in" }} />
        </div>
        <h1 className="mx-auto mt-2.5 max-w-4xl text-[22px] font-extrabold leading-tight tracking-tight text-white sm:mt-3 sm:text-[30px] lg:text-[34px]">
          Christmas gifts for less, <span className="text-gold">every code checked</span>
        </h1>
        <p className="mx-auto mt-1.5 max-w-3xl text-xs text-white/70 sm:text-sm">
          {sales.length > 1 && <span className="hidden sm:inline">{sales.length} of our stores are running holiday sales. </span>}
          <Link href="/disclosure" className="underline underline-offset-2 hover:text-white">
            We may earn a commission
          </Link>{" "}
          from our links.
        </p>

        {sales.length > 0 && (
          <div className="mt-3.5 sm:mt-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gold">Holiday sales on now</p>
            {/* On wide screens the row stays in the middle, clear of the gift tags */}
            <ul className="-mx-4 mt-2 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0 xl:mx-auto xl:max-w-3xl">
              {sales.slice(0, 9).map((s) => (
                <li key={s.slug} className="shrink-0">
                  <Link
                    href={`/stores/${s.slug}`}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-white/10 px-3.5 text-xs ring-1 ring-white/15 transition-colors hover:bg-white/20"
                  >
                    <span className="font-semibold text-white">{s.name}</span>
                    <span className="font-extrabold text-gold">{s.short}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

/** A Christmas bauble hanging from the lights. */
function Bauble({ className, ball, length }: { className: string; ball: string; length: string }) {
  return (
    <div className={`absolute top-3 flex flex-col items-center motion-safe:animate-[nc-float_6s_ease-in-out_infinite] ${className}`}>
      <span className={`w-px bg-white/30 ${length}`} />
      <span className="h-1.5 w-2.5 rounded-t-sm bg-gold/80" />
      <span className={`relative size-7 rounded-full ${ball}`}>
        <span className="absolute left-1.5 top-1.5 size-2 rounded-full bg-white/50" />
      </span>
    </div>
  );
}

/** Gold gift tags with the two biggest holiday sales, floating either side of the title on wide screens. */
function GiftTags({ sales }: { sales: SeasonalSale[] }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden xl:block">
      {TAGS.map(({ at, delay }, i) => {
        const s = sales[i];
        if (!s) return null;
        return (
          <div key={at} className={`absolute ${at}`}>
            <div className="motion-safe:animate-[nc-float_6s_ease-in-out_infinite]" style={{ animationDelay: delay }}>
              <div className="relative rounded-xl bg-gold py-2.5 pl-7 pr-4 text-left text-ink shadow-[0_12px_30px_-8px_rgb(255_210_63/0.45)]">
                <span className="absolute left-2.5 top-1/2 size-2.5 -translate-y-1/2 rounded-full bg-ink" />
                <span className="block max-w-36 text-base font-black leading-tight">{s.short}</span>
                <span className="mt-1 block max-w-32 truncate text-xs font-semibold">{s.name}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
