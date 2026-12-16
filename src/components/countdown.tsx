"use client";

import { useEffect, useState } from "react";

const UNITS = [
  { label: "d", long: "days", ms: 86_400_000 },
  { label: "h", long: "hours", ms: 3_600_000 },
  { label: "m", long: "min", ms: 60_000 },
  { label: "s", long: "sec", ms: 1000 },
];

/**
 * Seasonal countdown: "Starts in" until the sale opens, then "Ends in" until it is over (Black Friday to the end of
 * Cyber Monday; the Christmas banner passes its own labels and asks for big tiles). Renders dashes on the server and
 * fills in after load, so server and browser clocks never clash.
 */
export function Countdown({
  starts,
  ends,
  labels = { before: "Starts in", live: "Live now · ends in" },
  tiles = false,
}: {
  starts: number;
  ends: number;
  labels?: { before: string; live: string };
  /** Big number tiles with the unit written under each, label above */
  tiles?: boolean;
}) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const live = now !== null && now >= starts;
  let left = now === null ? -1 : Math.max(0, (live ? ends : starts) - now);
  const parts = UNITS.map((u) => {
    let value = "--";
    if (left >= 0) {
      const n = Math.floor(left / u.ms);
      left -= n * u.ms;
      value = u.label === "d" ? String(n) : String(n).padStart(2, "0");
    }
    return { ...u, value };
  });

  if (tiles) {
    return (
      <div role="timer" className="flex flex-col items-center gap-2">
        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/75 sm:text-xs">{live ? labels.live : labels.before}</span>
        <span className="flex gap-2 sm:gap-2.5">
          {parts.map(({ long, value }) => (
            <span
              key={long}
              className="flex w-14 flex-col items-center rounded-xl bg-white/12 py-1.5 ring-1 ring-white/20 backdrop-blur-sm sm:w-[68px] sm:py-2"
            >
              <span className="text-2xl font-black leading-none tabular-nums text-white sm:text-[32px]">{value}</span>
              <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-gold sm:text-[11px]">{long}</span>
            </span>
          ))}
        </span>
      </div>
    );
  }

  return (
    <span role="timer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/80">
      {live ? labels.live : labels.before}
      <span className="inline-flex gap-1">
        {parts.map(({ label, value }) => (
          <span key={label} className="min-w-[2.6em] rounded-md bg-white/10 px-1.5 py-0.5 text-center font-bold tabular-nums text-white">
            {value}
            <span className="font-medium text-white/60">{label}</span>
          </span>
        ))}
      </span>
    </span>
  );
}
