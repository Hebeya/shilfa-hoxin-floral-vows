import { Share2 } from "lucide-react";

import { FloralCorner, GoldDivider, Reveal } from "@/components/invitation/decor";
import { Button } from "@/components/ui/button";
import { wedding } from "@/lib/wedding";

export function Closing() {
  const share = async () => {
    const text = `You are invited to the wedding of ${wedding.bride} & ${wedding.groomPrefix} ${wedding.groom} on ${wedding.ceremony.dateLine}.`;
    const url = window.location.origin + window.location.pathname;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: `${wedding.bride} & ${wedding.groom}`, text, url });
        return;
      } catch (error) {
        // The guest closed the share sheet: nothing more to do.
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    window.open(
      `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <footer className="relative overflow-hidden bg-page px-5 pb-44 pt-20 text-center sm:pb-56 sm:pt-28">
      <FloralCorner corner="bottom-left" className="opacity-90" />
      <FloralCorner corner="bottom-right" className="opacity-90" />
      <Reveal className="relative z-10 mx-auto max-w-xl">
        <p className="label-caps text-[0.68rem] text-muted-foreground sm:text-xs">
          With love and prayers
        </p>
        <p className="mt-4 text-2xl leading-relaxed text-foreground/85 sm:text-3xl">
          Your presence and blessings will make our day complete.
        </p>
        <p className="mt-6 px-2 font-script text-5xl leading-[1.3] text-gold-foil sm:text-6xl">
          <span className="whitespace-nowrap">{wedding.bride}</span>{" "}
          <span className="whitespace-nowrap">&amp; {wedding.groom}</span>
        </p>
        <GoldDivider className="mt-3" />
        <p className="mt-6 text-lg italic text-sage">
          “{wedding.verse}” · {wedding.verseRef}
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={share}
          className="label-caps mt-8 h-11 rounded-full border-gold/70 bg-paper px-7 text-[0.65rem] tracking-[0.2em] text-primary hover:bg-secondary"
        >
          <Share2 aria-hidden="true" />
          Share invitation
        </Button>
      </Reveal>
    </footer>
  );
}
