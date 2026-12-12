import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { Closing } from "@/components/invitation/closing";
import { Countdown } from "@/components/invitation/countdown";
import { Couple } from "@/components/invitation/couple";
import { Petals } from "@/components/invitation/decor";
import { EnvelopeCover } from "@/components/invitation/envelope-cover";
import { Events } from "@/components/invitation/events";
import { Hero } from "@/components/invitation/hero";
import { Location } from "@/components/invitation/location";
import { wedding } from "@/lib/wedding";

const title = `${wedding.bride} & ${wedding.groomPrefix} ${wedding.groom} · Wedding Invitation`;
const description = `You are invited to the wedding of ${wedding.bride} and ${wedding.groomPrefix} ${wedding.groom} on ${wedding.ceremony.dateLine} at ${wedding.ceremony.time}, ${wedding.ceremony.venueLines.join(" ")}.`;

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [opened, setOpened] = useState(false);

  // The page behind the sealed envelope must not scroll until it is opened.
  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  const handleOpened = () => {
    setOpened(true);
    window.scrollTo(0, 0);
    window.history.replaceState(null, "", "#invite");
  };

  return (
    <>
      {!opened && <EnvelopeCover onOpened={handleOpened} />}
      <main inert={!opened}>
        <Hero animate={opened} />
        <Couple />
        <Countdown />
        <Events />
        <Location />
        <Closing />
      </main>
      {opened && <Petals />}
    </>
  );
}
