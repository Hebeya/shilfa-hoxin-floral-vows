import { useEffect, useState } from "react";

import { Reveal, SectionHeading } from "@/components/invitation/decor";
import { getCountdown, wedding, type Countdown as CountdownValue } from "@/lib/wedding";

const target = new Date(wedding.ceremony.startIso).getTime();

export function Countdown() {
  // The clock starts after the page loads in the browser, so server and browser output match.
  const [value, setValue] = useState<CountdownValue | null>(null);

  useEffect(() => {
    const tick = () => setValue(getCountdown(target, Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const tiles = [
    { label: "Days", amount: value?.days },
    { label: "Hours", amount: value?.hours },
    { label: "Minutes", amount: value?.minutes },
    { label: "Seconds", amount: value?.seconds },
  ];

  return (
    <section className="relative overflow-hidden bg-veil px-5 py-20 sm:py-24">
      <div className="gold-dust pointer-events-none absolute inset-0" aria-hidden="true" />
      <Reveal className="relative mx-auto max-w-2xl">
        <SectionHeading eyebrow="Counting down to" title="Our Big Day" />
        {value?.done ? (
          <p className="mt-8 text-center text-2xl italic text-foreground/85">
            The celebration has begun. Thank you for your prayers and blessings.
          </p>
        ) : (
          <div
            className="mt-9 grid grid-cols-4 gap-2.5 sm:gap-5"
            role="timer"
            aria-label={`Time left until the wedding on ${wedding.ceremony.dateLine}`}
          >
            {tiles.map((tile) => (
              <div
                key={tile.label}
                className="rounded-2xl border border-gold/50 bg-paper/80 px-1 py-4 text-center shadow-card backdrop-blur-sm sm:py-6"
              >
                <p
                  className="font-sans text-3xl font-light tabular-nums text-primary sm:text-5xl"
                  data-testid={`countdown-${tile.label.toLowerCase()}`}
                >
                  {tile.amount === undefined ? "–" : String(tile.amount).padStart(2, "0")}
                </p>
                <p className="label-caps mt-2 text-[0.55rem] tracking-[0.18em] text-muted-foreground sm:text-[0.7rem]">
                  {tile.label}
                </p>
              </div>
            ))}
          </div>
        )}
      </Reveal>
    </section>
  );
}
