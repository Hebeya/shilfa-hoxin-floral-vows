import { ChevronDown } from "lucide-react";

import sprayAsset from "@/assets/floral-spray.webp.asset.json";
import { Butterfly, FloralCorner } from "@/components/invitation/decor";
import { wedding } from "@/lib/wedding";
import { cn } from "@/lib/utils";

export function Hero({ animate }: { animate: boolean }) {
  const { ceremony } = wedding;
  const rise = animate ? "animate-rise" : "";

  return (
    <section
      id="invite"
      className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-veil px-5 pb-24 pt-20 text-center sm:pt-24"
    >
      <div className="gold-dust pointer-events-none absolute inset-0" aria-hidden="true" />
      <FloralCorner corner="top-left" className="opacity-90" />
      <FloralCorner corner="bottom-right" className="opacity-90" />

      <div className="relative z-10 flex w-full max-w-xl flex-col items-center">
        <p
          className={cn("max-w-[16rem] text-base italic text-sage sm:max-w-none sm:text-lg", rise)}
        >
          “{wedding.verse}”
          <span className="label-caps mt-1 block text-[0.6rem] not-italic">{wedding.verseRef}</span>
        </p>

        <h1
          className={cn("label-caps mt-7 text-sm leading-relaxed text-primary sm:text-base", rise)}
          style={{ animationDelay: "120ms" }}
        >
          You are invited to the
          <br />
          wedding of
        </h1>

        <div
          className={cn("relative mt-14 size-[min(76vw,24rem)]", rise)}
          style={{ animationDelay: "240ms" }}
        >
          <div aria-hidden="true" className={cn("absolute inset-0", animate && "animate-ring")}>
            <span className="absolute inset-0 rounded-full border-2 border-gold" />
            <span className="absolute inset-0 translate-x-1 translate-y-0.5 rounded-full border border-gold/80" />
            <span className="absolute inset-1 -translate-x-1 translate-y-1 rounded-full border border-gold/60" />
          </div>
          <img
            src={sprayAsset.url}
            alt=""
            aria-hidden="true"
            width={700}
            height={700}
            fetchPriority="high"
            className="pointer-events-none absolute -left-[24%] -top-[24%] h-auto w-[50%] -rotate-12 select-none"
          />
          <img
            src={sprayAsset.url}
            alt=""
            aria-hidden="true"
            width={700}
            height={700}
            className="pointer-events-none absolute -bottom-[25%] -right-[25%] h-auto w-[54%] rotate-[160deg] select-none"
          />
          <Butterfly className="-right-[9%] -top-[3%] w-[24%]" tilt={18} />
          <Butterfly
            className="-left-[12%] bottom-[2%] w-[20%] -scale-x-100"
            tilt={-14}
            delay={1.2}
          />

          <div className="absolute inset-0 flex flex-col items-center justify-center px-3">
            <p className="whitespace-nowrap px-3 font-script text-[clamp(2.1rem,9.6vw,3.5rem)] leading-[1.25] text-gold-foil">
              {wedding.bride}
            </p>
            <p className="font-script text-[clamp(1.75rem,8vw,2.75rem)] leading-none text-gold-foil">
              &amp;
            </p>
            <p className="flex items-baseline justify-center gap-1.5 whitespace-nowrap px-3">
              <span className="text-base font-semibold text-gold-deep sm:text-lg">
                {wedding.groomPrefix}
              </span>
              <span className="pr-2 font-script text-[clamp(2.1rem,9.6vw,3.5rem)] leading-[1.25] text-gold-foil">
                {wedding.groom}
              </span>
            </p>
          </div>
        </div>

        <div
          className={cn(
            "mt-16 grid w-full max-w-md grid-cols-[1fr_auto_1fr] items-center gap-3 text-primary sm:gap-5",
            rise,
          )}
          style={{ animationDelay: "360ms" }}
        >
          <p className="label-caps whitespace-nowrap text-right text-[0.7rem] sm:text-sm">
            {ceremony.day}
          </p>
          <div className="border-x-2 border-primary/70 px-4 sm:px-6">
            <p className="label-caps text-[0.7rem] sm:text-sm">{ceremony.month}</p>
            <p className="font-sans text-6xl font-light leading-none sm:text-7xl">
              {ceremony.date}
            </p>
          </div>
          <p className="label-caps whitespace-nowrap text-left text-[0.7rem] sm:text-sm">
            At {ceremony.time}
          </p>
        </div>
        <p
          className={cn("mt-2 font-sans text-3xl font-light tracking-[0.2em] text-primary", rise)}
          style={{ animationDelay: "400ms" }}
        >
          {ceremony.year}
        </p>

        <p
          className={cn("mt-5 text-xl leading-snug text-foreground sm:text-2xl", rise)}
          style={{ animationDelay: "460ms" }}
        >
          {ceremony.venueLines[0]}
          <br />
          {ceremony.venueLines[1]}
        </p>
      </div>

      <a
        href="#couple"
        aria-label="Scroll to the next section"
        className="absolute bottom-6 left-1/2 z-10 flex size-11 -translate-x-1/2 items-center justify-center rounded-full border border-gold/60 bg-paper/70 text-primary backdrop-blur-sm animate-sway"
      >
        <ChevronDown className="size-5" aria-hidden="true" />
      </a>
    </section>
  );
}
