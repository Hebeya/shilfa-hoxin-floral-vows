import { CalendarPlus, Clock, MapPin } from "lucide-react";

import bellsAsset from "@/assets/bells.webp.asset.json";
import ringsAsset from "@/assets/rings.webp.asset.json";
import { Reveal, SectionHeading } from "@/components/invitation/decor";
import { Button } from "@/components/ui/button";
import { calendarUrl, wedding, type WeddingEvent } from "@/lib/wedding";

function EventCard({
  event,
  image,
  imageAlt,
  note,
}: {
  event: WeddingEvent;
  image: string;
  imageAlt: string;
  note: string;
}) {
  return (
    <article className="relative flex h-full flex-col items-center rounded-[2rem] border border-gold/50 bg-paper/90 px-6 pb-8 pt-24 text-center shadow-card">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-[1.6rem] border border-gold/30"
      />
      <img
        src={image}
        alt={imageAlt}
        width={640}
        height={640}
        loading="lazy"
        className="absolute -top-16 left-1/2 h-auto w-40 -translate-x-1/2 animate-sway"
      />
      <p className="label-caps text-[0.65rem] text-muted-foreground">{note}</p>
      <h3 className="mt-1 px-2 font-script text-4xl leading-[1.3] text-gold-foil sm:text-5xl">
        {event.title}
      </h3>
      <p className="mt-3 text-2xl font-semibold text-primary">{event.dateLine}</p>
      <p className="mt-2 flex items-center justify-center gap-2 text-xl text-foreground/85">
        <Clock className="size-4 shrink-0 text-gold-deep" aria-hidden="true" />
        {event.time}
      </p>
      <p className="mt-3 flex items-start justify-center gap-2 text-xl leading-snug text-foreground/85">
        <MapPin className="mt-1.5 size-4 shrink-0 text-gold-deep" aria-hidden="true" />
        <span className="text-left">
          {event.venueLines[0]}
          <br />
          {event.venueLines[1]}
        </span>
      </p>
      <div className="relative mt-auto pt-7">
        <Button
          asChild
          variant="outline"
          className="label-caps h-11 rounded-full border-gold/70 bg-paper px-6 text-[0.65rem] tracking-[0.2em] text-primary hover:bg-secondary"
        >
          <a href={calendarUrl(event)} target="_blank" rel="noopener noreferrer">
            <CalendarPlus aria-hidden="true" />
            Add to calendar
          </a>
        </Button>
      </div>
    </article>
  );
}

export function Events() {
  return (
    <section id="events" className="relative bg-page px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <SectionHeading eyebrow="Join us for" title="The Celebrations" />
        </Reveal>
        <div className="mt-28 grid gap-24 md:grid-cols-2 md:gap-8">
          <Reveal className="h-full">
            <EventCard
              event={wedding.reception}
              image={bellsAsset.url}
              imageAlt="Golden wedding bells tied with a lilac ribbon"
              note="The evening before"
            />
          </Reveal>
          <Reveal className="h-full" delay={150}>
            <EventCard
              event={wedding.ceremony}
              image={ringsAsset.url}
              imageAlt="Two doves with a pair of gold wedding rings on a bed of flowers"
              note="The holy matrimony"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
