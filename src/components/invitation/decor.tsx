import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import butterflyAsset from "@/assets/butterfly.webp.asset.json";
import cornerAsset from "@/assets/floral-corner.webp.asset.json";
import { cn } from "@/lib/utils";

type Corner = "top-left" | "top-right" | "bottom-left" | "bottom-right";

const cornerClasses: Record<Corner, string> = {
  "top-left": "left-0 top-0",
  "top-right": "right-0 top-0 -scale-x-100",
  "bottom-left": "bottom-0 left-0 -scale-y-100",
  "bottom-right": "bottom-0 right-0 -scale-100",
};

export function FloralCorner({
  corner,
  className,
  priority = false,
}: {
  corner: Corner;
  className?: string;
  priority?: boolean;
}) {
  return (
    <img
      src={cornerAsset.url}
      alt=""
      aria-hidden="true"
      width={800}
      height={800}
      {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
      className={cn(
        "pointer-events-none absolute h-auto w-44 select-none sm:w-64 lg:w-80",
        cornerClasses[corner],
        className,
      )}
    />
  );
}

export function Butterfly({
  className,
  tilt = 0,
  delay = 0,
}: {
  className?: string;
  tilt?: number;
  delay?: number;
}) {
  const style = { "--tilt": `${tilt}deg`, animationDelay: `${delay}s` } as CSSProperties;
  return (
    <img
      src={butterflyAsset.url}
      alt=""
      aria-hidden="true"
      width={400}
      height={400}
      loading="lazy"
      style={style}
      className={cn("pointer-events-none absolute h-auto select-none animate-flutter", className)}
    />
  );
}

export function GoldDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-3", className)} aria-hidden="true">
      <span className="h-px w-14 bg-gold/70 sm:w-20" />
      <svg viewBox="0 0 24 24" className="size-4 fill-gold">
        <path d="M12 21s-8-4.9-8-10.6C4 7.4 6.2 5.5 8.6 5.5c1.4 0 2.7.7 3.4 1.9.7-1.2 2-1.9 3.4-1.9 2.4 0 4.6 1.9 4.6 4.9C20 16.1 12 21 12 21z" />
      </svg>
      <span className="h-px w-14 bg-gold/70 sm:w-20" />
    </div>
  );
}

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="text-center">
      <p className="label-caps text-[0.68rem] text-muted-foreground sm:text-xs">{eyebrow}</p>
      <h2 className="mt-2 whitespace-nowrap px-2 font-script text-[clamp(2.4rem,11vw,3.75rem)] leading-[1.3] text-gold-foil">
        {title}
      </h2>
      <GoldDivider className="mt-2" />
    </div>
  );
}

/** Fades content in as it scrolls into view; content already on screen stays visible. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "hidden" | "shown">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    setState("hidden");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setState("shown");
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "transition-[opacity,transform] duration-1000 ease-out",
        state === "hidden" ? "translate-y-8 opacity-0" : "translate-y-0 opacity-100",
        className,
      )}
    >
      {children}
    </div>
  );
}

const petals = [
  { left: 6, delay: 0, duration: 13, drift: 60, tone: "bg-lilac" },
  { left: 18, delay: 4, duration: 16, drift: -40, tone: "bg-blush" },
  { left: 29, delay: 8, duration: 14, drift: 30, tone: "bg-lavender" },
  { left: 41, delay: 2, duration: 18, drift: -60, tone: "bg-blush" },
  { left: 54, delay: 10, duration: 15, drift: 50, tone: "bg-lilac" },
  { left: 66, delay: 6, duration: 17, drift: -30, tone: "bg-lavender" },
  { left: 77, delay: 1, duration: 14, drift: 40, tone: "bg-blush" },
  { left: 88, delay: 9, duration: 19, drift: -50, tone: "bg-lilac" },
  { left: 95, delay: 5, duration: 16, drift: -70, tone: "bg-lavender" },
] as const;

/** Slow drifting petals over the whole page; hidden for visitors who prefer reduced motion. */
export function Petals() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      aria-hidden="true"
      data-testid="petals"
    >
      {petals.map((petal) => (
        <span
          key={petal.left}
          className={cn("petal", petal.tone)}
          style={
            {
              left: `${petal.left}%`,
              animationDelay: `${petal.delay}s`,
              animationDuration: `${petal.duration}s`,
              "--drift": `${petal.drift}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
