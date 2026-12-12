import { useEffect, useRef, useState } from "react";

import { FloralCorner } from "@/components/invitation/decor";
import { wedding } from "@/lib/wedding";
import { cn } from "@/lib/utils";

/** Full-screen sealed envelope shown first; tapping it opens the invitation. */
export function EnvelopeCover({ onOpened }: { onOpened: () => void }) {
  const [stage, setStage] = useState<"closed" | "opening" | "leaving">("closed");
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((id) => window.clearTimeout(id));
  }, []);

  const open = () => {
    if (stage !== "closed") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onOpened();
      return;
    }
    setStage("opening");
    timers.current.push(window.setTimeout(() => setStage("leaving"), 1500));
    timers.current.push(window.setTimeout(onOpened, 2200));
  };

  const opening = stage !== "closed";

  return (
    <section
      aria-label="Sealed invitation"
      className={cn(
        "fixed inset-0 z-50 flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-veil px-6 text-center transition-opacity duration-700",
        stage === "leaving" ? "opacity-0" : "opacity-100",
      )}
    >
      <div className="gold-dust pointer-events-none absolute inset-0" aria-hidden="true" />
      <FloralCorner corner="top-left" priority />
      <FloralCorner corner="bottom-right" priority />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center">
        <p className="label-caps animate-rise text-[0.68rem] text-muted-foreground sm:text-xs">
          A letter for you
        </p>
        <h1
          className="animate-rise mt-3 px-2 font-script text-6xl leading-[1.25] text-gold-foil sm:text-7xl"
          style={{ animationDelay: "80ms" }}
        >
          You are invited
        </h1>
        <p
          className="animate-rise mt-1 text-xl italic text-foreground/80 sm:text-2xl"
          style={{ animationDelay: "140ms" }}
        >
          {wedding.bride} &amp; {wedding.groomPrefix} {wedding.groom}
        </p>

        <div
          className="animate-rise relative mt-12 aspect-[3/2] w-[min(82vw,21rem)] [perspective:900px]"
          style={{ animationDelay: "220ms" }}
          aria-hidden="true"
        >
          <div className="absolute inset-0 rounded-xl bg-envelope shadow-soft" />
          <div
            className={cn(
              "absolute inset-x-4 bottom-3 top-3 z-10 flex flex-col items-center justify-start rounded-lg border border-gold/40 bg-paper pt-5 transition-transform duration-1000 ease-out",
              opening ? "-translate-y-[58%] delay-500" : "translate-y-0",
            )}
          >
            <span className="label-caps text-[0.55rem] text-muted-foreground">Save the date</span>
            <span className="mt-1 font-script text-4xl leading-[1.3] text-gold-foil">
              {wedding.initials.bride} &amp; {wedding.initials.groom}
            </span>
            <span className="label-caps text-[0.55rem] text-muted-foreground">28 · 12 · 2026</span>
          </div>
          <div className="absolute inset-0 z-20 rounded-xl bg-envelope brightness-105 [clip-path:polygon(0_0,50%_56%,100%_0,100%_100%,0_100%)]" />
          <div
            className={cn(
              "absolute inset-x-0 top-0 h-[60%] origin-top rounded-t-xl bg-flap transition-transform duration-700 ease-in-out [clip-path:polygon(0_0,100%_0,50%_100%)]",
              opening ? "z-0 [transform:rotateX(180deg)]" : "z-30",
            )}
          />
          <div
            className={cn(
              "absolute left-1/2 top-[58%] z-40 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold-foil shadow-card ring-2 ring-paper/60 transition-all duration-500 sm:size-20",
              opening ? "scale-50 opacity-0" : "animate-seal",
            )}
          >
            <span className="font-script text-2xl text-primary-foreground sm:text-3xl">
              {wedding.initials.bride}
              <span className="mx-0.5 text-lg">&amp;</span>
              {wedding.initials.groom}
            </span>
          </div>
        </div>

        <p
          className="label-caps animate-rise mt-10 text-[0.65rem] text-muted-foreground"
          style={{ animationDelay: "300ms" }}
        >
          Tap anywhere to open
        </p>
        <span
          aria-hidden="true"
          className="label-caps animate-rise mt-4 inline-flex h-12 items-center justify-center rounded-full bg-primary px-9 text-xs text-primary-foreground shadow-soft"
          style={{ animationDelay: "360ms" }}
        >
          Open invitation
        </span>
      </div>

      <button
        type="button"
        onClick={open}
        aria-label="Open invitation"
        className="absolute inset-0 z-50 cursor-pointer rounded-none focus-visible:outline-2 focus-visible:-outline-offset-8 focus-visible:outline-ring"
        style={{ touchAction: "manipulation" }}
      />
    </section>
  );
}
