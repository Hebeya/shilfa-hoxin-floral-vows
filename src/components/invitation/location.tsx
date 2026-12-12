import { MapPin, Navigation } from "lucide-react";

import churchAsset from "@/assets/church.webp.asset.json";
import { Butterfly, Reveal, SectionHeading } from "@/components/invitation/decor";
import { Button } from "@/components/ui/button";
import { wedding } from "@/lib/wedding";

export function Location() {
  return (
    <section id="location" className="relative overflow-hidden bg-veil px-5 py-20 sm:py-28">
      <div className="gold-dust pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl">
        <Reveal>
          <SectionHeading eyebrow="Find your way" title="The Venue" />
        </Reveal>

        <Reveal className="relative mx-auto mt-10 max-w-xl" delay={100}>
          <Butterfly
            className="-left-3 -top-5 z-10 w-14 -scale-x-100 sm:-left-8 sm:w-20"
            tilt={-16}
          />
          <div className="rounded-t-[10rem] rounded-b-[2rem] border border-gold/60 bg-paper p-2.5 shadow-soft sm:rounded-t-[14rem] sm:p-3">
            <img
              src={churchAsset.url}
              alt="Illustration of a white church with a bell tower and cross, surrounded by coconut palms"
              width={1400}
              height={1050}
              loading="lazy"
              className="aspect-[4/5] w-full rounded-t-[9.5rem] rounded-b-[1.5rem] object-cover sm:aspect-[4/4] sm:rounded-t-[13.5rem]"
            />
          </div>
        </Reveal>

        <Reveal className="mt-9 text-center" delay={150}>
          <p className="flex items-start justify-center gap-2 text-2xl leading-snug text-foreground sm:text-3xl">
            <MapPin className="mt-1.5 size-5 shrink-0 text-gold-deep" aria-hidden="true" />
            <span className="text-left">
              {wedding.ceremony.venueLines[0]}
              <br />
              {wedding.ceremony.venueLines[1]}
            </span>
          </p>
          <p className="mx-auto mt-3 max-w-md text-lg italic text-muted-foreground">
            The reception is at the C.S.I Community Hall, at the same place.
          </p>
          <Button
            asChild
            className="label-caps mt-7 h-12 rounded-full px-8 text-xs tracking-[0.22em] shadow-soft"
          >
            <a href={wedding.mapUrl} target="_blank" rel="noopener noreferrer">
              <Navigation aria-hidden="true" />
              Open in Google Maps
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
