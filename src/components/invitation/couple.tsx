import coupleAsset from "@/assets/couple.webp.asset.json";
import { Butterfly, Reveal, SectionHeading } from "@/components/invitation/decor";
import { wedding } from "@/lib/wedding";

export function Couple() {
  return (
    <section id="couple" className="relative overflow-hidden bg-page px-5 py-20 sm:py-28">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-10 md:flex-row md:gap-14">
        <Reveal className="relative w-full max-w-[19rem] shrink-0 sm:max-w-sm">
          <div
            aria-hidden="true"
            className="absolute inset-x-2 bottom-0 top-10 rounded-t-full rounded-b-[2rem] border border-gold/50 bg-lavender/50"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-5 bottom-3 top-14 rounded-t-full rounded-b-[1.5rem] border border-gold/40"
          />
          <Butterfly className="-right-2 top-6 z-10 w-16" tilt={20} />
          <img
            src={coupleAsset.url}
            alt="Cartoon illustration of the bride in a white gown and veil and the groom in a lavender suit, holding hands"
            width={828}
            height={1104}
            loading="lazy"
            className="relative mx-auto h-auto w-[86%]"
          />
        </Reveal>

        <Reveal className="text-center md:text-left" delay={150}>
          <div className="md:[&_div]:justify-start md:[&>div]:text-left">
            <SectionHeading eyebrow="Two hearts, one promise" title="The Happy Couple" />
          </div>
          <p className="mt-6 text-xl leading-relaxed text-foreground/85 sm:text-2xl">
            With hearts full of gratitude to God, and with the blessings of our families, we invite
            you to share in our joy as we are joined together in holy matrimony.
          </p>
          <p className="mt-6 px-2 font-script text-4xl leading-[1.3] text-gold-foil sm:text-5xl">
            <span className="whitespace-nowrap">{wedding.bride}</span>{" "}
            <span className="whitespace-nowrap">&amp; {wedding.groom}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
