import { useEffect, useState } from "react";
import { useContent } from "../../context/ContentProvider.tsx";

function partsUntil(targetIso: string, now: number) {
  const diff = new Date(targetIso).getTime() - now;
  if (diff <= 0) return null;
  const totalMinutes = Math.floor(diff / 60000);
  return {
    days: Math.floor(totalMinutes / (60 * 24)),
    hours: Math.floor((totalMinutes % (60 * 24)) / 60),
    minutes: totalMinutes % 60,
  };
}

export function Countdown() {
  const { wedding } = useContent();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const remaining = partsUntil(wedding.ceremonyStart, now);

  if (!remaining) {
    return (
      <p className="text-center font-serif text-xl text-pine">{wedding.dateLabel}</p>
    );
  }

  const items = [
    { label: "Days", value: remaining.days },
    { label: "Hours", value: remaining.hours },
    { label: "Minutes", value: remaining.minutes },
  ];

  return (
    <div aria-label="Time until the church service">
      <p className="text-center text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase">
        Until 10:30 AM
      </p>
      <dl className="mt-2 grid grid-cols-3 gap-2">
        {items.map((item) => (
          <div key={item.label} className="rounded-2xl bg-ivory px-2 py-2 text-center">
            <dt className="text-[11px] tracking-wide text-muted uppercase">{item.label}</dt>
            <dd className="font-serif text-3xl leading-none text-pine">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
