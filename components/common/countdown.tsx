"use client";

import { useEffect, useState } from "react";

function diff(target: number) {
  const now = Date.now();
  const delta = Math.max(0, target - now);
  return {
    days: Math.floor(delta / 86400000),
    hours: Math.floor((delta / 3600000) % 24),
    minutes: Math.floor((delta / 60000) % 60),
    seconds: Math.floor((delta / 1000) % 60),
  };
}

const UNITS: { key: keyof ReturnType<typeof diff>; label: string }[] = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
];

export function Countdown({ target }: { target: string }) {
  const targetMs = new Date(target).getTime();
  const [time, setTime] = useState<ReturnType<typeof diff> | null>(null);

  useEffect(() => {
    let id: ReturnType<typeof setTimeout>;
    const tick = () => {
      setTime(diff(targetMs));
      id = setTimeout(tick, 1000);
    };
    id = setTimeout(tick, 0);
    return () => clearTimeout(id);
  }, [targetMs]);

  return (
    <div className="flex gap-3 sm:gap-4" aria-label="Time until the conference">
      {UNITS.map(({ key, label }) => (
        <div
          key={key}
          className="flex min-w-[64px] flex-col items-center rounded-md bg-white/10 px-3 py-2.5 backdrop-blur sm:min-w-[76px]"
        >
          <span className="font-mono text-2xl font-bold tabular-nums text-white sm:text-3xl">
            {time ? String(time[key]).padStart(2, "0") : "--"}
          </span>
          <span className="text-[11px] font-medium uppercase tracking-wider text-white/70">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
