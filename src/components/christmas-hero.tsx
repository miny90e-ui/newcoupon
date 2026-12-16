import type { CSSProperties } from "react";
import Link from "next/link";
import { Mountains_of_Christmas } from "next/font/google";
import { Gift } from "lucide-react";
import { Countdown } from "./countdown";
import { StoreLogo } from "./store-logo";

/** The festive lettering of the "Merry Christmas" greeting; only this banner uses it. */
const festive = Mountains_of_Christmas({ subsets: ["latin"], weight: "700", display: "swap" });

/**
 * Christmas: from the end of Cyber Monday (the Black Friday banner goes first while it runs) until Christmas Day is
 * over in US Eastern time (UTC-5), the home page opens with a Christmas banner; then it goes back to normal by itself,
 * every year.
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

/** A store's dated sale, shown as a gift card on the banner. */
export type SeasonalSale = { slug: string; name: string; logoUrl: string | null; short: string };

// Same numbers on every render, so the snow and lights never jump between server and browser.
const rand = (i: number, k: number) => (((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1) + 1) % 1;

const SNOW = Array.from({ length: 46 }, (_, i) => ({
  left: rand(i, 1) * 100,
  top: rand(i, 2) * 100,
  size: 3 + Math.round(rand(i, 3) * 4),
  opacity: 0.45 + rand(i, 4) * 0.5,
  duration: 8 + rand(i, 5) * 9,
  delay: -rand(i, 6) * 17,
}));

// Fairy lights on a wire that sags between four hooks: y in px down from the top.
const SAGS = 4;
const sag = (x: number) => 4 + 22 * Math.sin(Math.PI * SAGS * x) ** 2;
const WIRE = Array.from({ length: 101 }, (_, i) => `${i},${sag(i / 100).toFixed(1)}`).join(" ");
const BULB_COLORS = ["bg-gold shadow-[0_0_12px_3px_rgb(255_210_63/0.65)]", "bg-berry shadow-[0_0_12px_3px_rgb(224_57_62/0.6)]", "bg-white shadow-[0_0_12px_3px_rgb(255_255_255/0.55)]", "bg-[#5fd3d8] shadow-[0_0_12px_3px_rgb(95_211_216/0.6)]"];
const BULBS = Array.from({ length: 26 }, (_, i) => {
  const x = (i + 0.5) / 26;
  return { left: x * 100, top: sag(x), color: BULB_COLORS[i % 4], delay: `${(i % 6) * 0.35}s` };
});

/** Home page banner for the Christmas season: lights, falling snow, a tree and presents, a countdown and the stores' holiday sales. */
export function ChristmasHero({ day, ends, sales }: { day: Date; ends: Date; sales: SeasonalSale[] }) {
  const year = day.getUTCFullYear();

  return (
    <section className="container-page pt-4 sm:pt-6">
      <div className="relative isolate overflow-hidden rounded-[22px] bg-[linear-gradient(165deg,#0d4a50_0%,var(--color-ink)_48%,#071f23_100%)] px-4 pb-12 pt-11 text-center text-white sm:rounded-[28px] sm:px-8 sm:pb-14 sm:pt-14 xl:px-60">
        {/* Backdrop: glows, stars, falling snow, the light string, a snow bank along the bottom */}
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute -left-24 -top-28 size-96 rounded-full bg-brand/55 blur-3xl" />
          <div className="absolute -right-24 top-10 size-80 rounded-full bg-gold/20 blur-3xl" />
          <div className="absolute -bottom-32 left-1/3 size-96 rounded-full bg-berry/20 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.16)_1px,transparent_1.5px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
          {SNOW.map((f, i) => (
            <span
              key={i}
              className="absolute top-[var(--y)] rounded-full bg-white motion-safe:top-[-16px] motion-safe:animate-[nc-snowfall_var(--d)_linear_infinite]"
              style={
                {
                  left: `${f.left}%`,
                  width: f.size,
                  height: f.size,
                  opacity: f.opacity,
                  "--y": `${f.top}%`,
                  "--d": `${f.duration}s`,
                  animationDelay: `${f.delay}s`,
                } as CSSProperties
              }
            />
          ))}
          <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-10 w-full">
            <polyline points={WIRE} fill="none" stroke="rgb(255 255 255 / 0.35)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          </svg>
          {BULBS.map((b) => (
            <span
              key={b.left}
              className="absolute -translate-x-1/2"
              style={{ left: `${b.left}%`, top: b.top }}
            >
              <span className="mx-auto block h-1.5 w-1 rounded-sm bg-white/50" />
              <span
                className={`block h-3.5 w-2.5 rounded-full ${b.color} motion-safe:animate-[nc-twinkle_1.8s_ease-in-out_infinite]`}
                style={{ animationDelay: b.delay }}
              />
            </span>
          ))}
          <Tree className="absolute bottom-5 left-8 hidden h-64 xl:block 2xl:left-14 2xl:h-72" />
          <Presents className="absolute bottom-5 right-6 hidden h-44 xl:block 2xl:right-12 2xl:h-52" />
          <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-7 w-full sm:h-9">
            <path d="M0 40V24C90 8 170 30 260 18S420 4 510 20 680 32 770 16 930 4 1020 19 1140 30 1200 14V40Z" fill="white" />
          </svg>
        </div>

        <p data-nosnippet className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-ink sm:text-xs">
          <Gift className="size-3.5" aria-hidden /> Christmas deals {year}
        </p>
        <p
          className={`${festive.className} mt-2 text-[46px] leading-[1.05] text-gold [text-shadow:0_0_22px_rgb(255_210_63/0.45),0_2px_0_rgb(0_0_0/0.25)] motion-safe:animate-[nc-glow_3.2s_ease-in-out_infinite] sm:text-[68px] lg:text-[80px]`}
        >
          Merry Christmas
        </p>
        <h1 className="mx-auto mt-1 max-w-3xl text-[19px] font-extrabold leading-snug tracking-tight text-white sm:mt-2 sm:text-2xl lg:text-[28px]">
          Christmas gifts for less, <span className="text-gold">every code checked</span>
        </h1>

        <div className="mt-4 sm:mt-5">
          <Countdown tiles starts={day.getTime()} ends={ends.getTime()} labels={{ before: "Christmas in", live: "Merry Christmas! Deals end in" }} />
        </div>

        {sales.length > 0 && (
          <div className="mt-6 sm:mt-7">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-white">
              <span className="text-gold">★</span> Holiday sales on now <span className="text-gold">★</span>
            </p>
            <ul className="-mx-4 mt-1 flex snap-x gap-3 overflow-x-auto px-4 pb-2 pt-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0 lg:mx-auto lg:grid lg:max-w-3xl lg:grid-cols-4">
              {sales.slice(0, 8).map((s) => (
                <li key={s.slug} className="shrink-0 snap-start">
                  <Link
                    href={`/stores/${s.slug}`}
                    className="relative flex h-full w-36 flex-col items-center gap-1 rounded-2xl bg-white px-3 pb-2.5 pt-4 text-center text-ink shadow-[0_12px_28px_-12px_rgb(0_0_0/0.6)] transition-transform duration-200 hover:-translate-y-1 sm:w-40 lg:w-auto"
                  >
                    <span aria-hidden className="absolute -top-3 left-1/2 grid size-6 -translate-x-1/2 place-items-center rounded-full bg-berry text-white ring-2 ring-white">
                      <Gift className="size-3.5" />
                    </span>
                    <StoreLogo name={s.name} logoUrl={s.logoUrl} className="h-8 w-24 rounded-md text-[11px]" />
                    <span className="text-[15px] font-black leading-tight text-berry">{s.short}</span>
                    <span className="w-full truncate text-[11px] font-semibold text-muted">{s.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="mx-auto mt-3 max-w-3xl text-[11px] text-white/65 sm:text-xs">
          Every code is checked by our team.{" "}
          <Link href="/disclosure" className="underline underline-offset-2 hover:text-white">
            We may earn a commission
          </Link>{" "}
          from our links.
        </p>
      </div>
    </section>
  );
}

/** A Christmas tree in the site's teal, with a glowing star, a gold garland and twinkling baubles. */
function Tree({ className }: { className: string }) {
  const baubles = [
    { cx: 80, cy: 78, fill: "#e0393e" },
    { cx: 104, cy: 70, fill: "#ffffff" },
    { cx: 66, cy: 122, fill: "#ffd23f" },
    { cx: 98, cy: 128, fill: "#e0393e" },
    { cx: 120, cy: 116, fill: "#ffffff" },
    { cx: 52, cy: 176, fill: "#e0393e" },
    { cx: 84, cy: 182, fill: "#ffffff" },
    { cx: 116, cy: 176, fill: "#ffd23f" },
    { cx: 140, cy: 170, fill: "#e0393e" },
  ];
  return (
    <svg viewBox="0 0 180 240" className={className}>
      <rect x="80" y="196" width="20" height="26" rx="3" fill="#6b4423" />
      <polygon points="90,96 18,204 162,204" fill="#0a6670" />
      <polygon points="90,54 32,146 148,146" fill="#0c7a80" />
      <polygon points="90,22 46,94 134,94" fill="#12a0a6" />
      <path d="M40 190 Q90 206 150 182" stroke="#ffd23f" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M48 134 Q92 150 136 126" stroke="#ffd23f" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M60 86 Q90 98 120 80" stroke="#ffd23f" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {baubles.map((b, i) => (
        <circle
          key={i}
          cx={b.cx}
          cy={b.cy}
          r="6"
          fill={b.fill}
          className="motion-safe:animate-[nc-twinkle_2.2s_ease-in-out_infinite]"
          style={{ animationDelay: `${(i % 4) * 0.5}s`, transformOrigin: `${b.cx}px ${b.cy}px` }}
        />
      ))}
      <polygon
        points="90,2 96,16 111,16 99,25 104,40 90,31 76,40 81,25 69,16 84,16"
        fill="#ffd23f"
        className="drop-shadow-[0_0_10px_rgb(255_210_63/0.9)] motion-safe:animate-[nc-twinkle_2.6s_ease-in-out_infinite]"
        style={{ transformOrigin: "90px 22px" }}
      />
    </svg>
  );
}

/** A stack of wrapped presents with ribbons and bows. */
function Presents({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 200 170" className={className}>
      {/* Big red box */}
      <rect x="18" y="66" width="96" height="98" rx="4" fill="#e0393e" />
      <rect x="12" y="54" width="108" height="20" rx="4" fill="#c42f34" />
      <rect x="60" y="54" width="12" height="110" fill="#ffd23f" />
      <path d="M66 54C50 30 30 36 40 50 46 56 58 56 66 54ZM66 54C82 30 102 36 92 50 86 56 74 56 66 54Z" fill="#ffd23f" />
      {/* Gold box */}
      <rect x="104" y="104" width="80" height="60" rx="4" fill="#ffd23f" />
      <rect x="99" y="94" width="90" height="16" rx="4" fill="#f2bf1a" />
      <rect x="138" y="94" width="11" height="70" fill="#e0393e" />
      <path d="M143 94C131 76 116 80 123 91 128 96 137 96 143 94ZM143 94C155 76 170 80 163 91 158 96 149 96 143 94Z" fill="#e0393e" />
      {/* Small teal box on top */}
      <g className="motion-safe:animate-[nc-float_5s_ease-in-out_infinite]">
        <rect x="122" y="52" width="48" height="36" rx="3" fill="#12a0a6" />
        <rect x="118" y="44" width="56" height="12" rx="3" fill="#0c7a80" />
        <rect x="141" y="44" width="8" height="44" fill="#ffffff" />
        <path d="M145 44C137 32 127 35 131 42 134 46 140 46 145 44ZM145 44C153 32 163 35 159 42 156 46 150 46 145 44Z" fill="#ffffff" />
      </g>
    </svg>
  );
}
