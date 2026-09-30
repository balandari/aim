import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { defaultHours, events, getUpcomingEvents } from "@/data/events";
import {
  OCTOBER_3_EVENT_ID,
  getOctober3Flyers,
  type October3Flyer,
} from "@/data/october-3-flyers";

export const metadata: Metadata = {
  title: "Events | Antiques in Moore",
  description:
    "Upcoming events and event flyers from Antiques in Moore in Moore, Oklahoma.",
};

// Render per request so date-only events retire on time instead of freezing at build.
export const dynamic = "force-dynamic";

function SectionOrnament({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="w-8 h-px bg-brass/40" />
      <svg
        className="w-2 h-2 text-brass/60"
        viewBox="0 0 8 8"
        fill="currentColor"
        aria-hidden="true"
      >
        <rect
          x="4"
          y="0"
          width="5.66"
          height="5.66"
          rx="0.5"
          transform="rotate(45 4 4)"
        />
      </svg>
      <div className="w-8 h-px bg-brass/40" />
    </div>
  );
}

function FlyerFigure({ flyer }: { flyer: October3Flyer }) {
  return (
    <figure className="flex flex-col bg-stone-900/80 border border-brass/15 rounded-sm overflow-hidden shadow-2xl shadow-black/30">
      <Image
        src={flyer.src}
        alt={flyer.alt}
        width={flyer.width}
        height={flyer.height}
        className="block w-full h-auto"
        sizes="(max-width: 768px) 100vw, 600px"
      />
      <figcaption className="flex-1 p-6 md:p-8">
        <span className="text-brass text-xs font-sans font-semibold tracking-[0.15em] uppercase">
          {flyer.label}
        </span>
        <h3 className="mt-3 font-serif font-bold text-cream-50 text-xl md:text-2xl">
          {flyer.title}
        </h3>
        <p className="mt-3 text-cream-300/80 font-sans text-base leading-relaxed">
          {flyer.description}
        </p>
        <a
          href={flyer.src}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-block text-brass font-sans text-sm underline underline-offset-4 hover:text-cream-50"
        >
          {flyer.linkText}
        </a>
      </figcaption>
    </figure>
  );
}

export default function EventsPage() {
  const flyers = getOctober3Flyers(getUpcomingEvents());
  const market =
    flyers.length > 0
      ? events.find((e) => e.id === OCTOBER_3_EVENT_ID)
      : undefined;
  const aimFlyers = flyers.filter((f) => f.source === "aim");
  const vendorFlyers = flyers.filter((f) => f.source === "vendor");
  const marketDate = market
    ? new Date(market.date + "T12:00:00").toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "";

  return (
    <>
      <Header />
      <main className="min-h-screen bg-stone-950 pt-20 md:pt-24">
        <section className="py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-6 md:px-10 text-center">
            <p className="text-brass text-xs font-sans font-semibold tracking-[0.25em] uppercase mb-4">
              What&apos;s Happening
            </p>
            <h1 className="font-display text-cream-50 text-4xl md:text-5xl tracking-wide">
              Events
            </h1>
            <SectionOrnament className="mt-5 justify-center" />
          </div>
        </section>

        {market && flyers.length > 0 ? (
          <section
            aria-labelledby="october-3-market"
            className="pb-24 md:pb-32"
          >
            <div className="max-w-7xl mx-auto px-6 md:px-10">
              <div className="max-w-3xl mx-auto text-center">
                <span className="inline-block bg-brass/15 text-brass text-xs font-sans font-semibold tracking-[0.15em] uppercase px-3 py-1.5 rounded-sm border border-brass/20">
                  Featured Event
                </span>
                <h2
                  id="october-3-market"
                  className="mt-5 font-serif font-bold text-cream-50 text-3xl md:text-4xl"
                >
                  {market.title}
                </h2>
                <p className="mt-3 font-display text-cream-50 text-2xl md:text-3xl tracking-wide">
                  <time dateTime={market.date}>{marketDate}</time>
                </p>
                <p className="mt-5 text-cream-300/80 font-sans text-base md:text-lg leading-relaxed">
                  {market.description}
                </p>
                <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-sans text-stone-400">
                  <li>{market.time}</li>
                  {market.weatherNote && <li>{market.weatherNote}</li>}
                  <li>{market.location}</li>
                </ul>
              </div>

              <div className="mt-12 md:mt-16 grid gap-8 md:gap-10 md:grid-cols-2 items-start">
                {aimFlyers.map((flyer) => (
                  <FlyerFigure key={flyer.id} flyer={flyer} />
                ))}
              </div>

              {vendorFlyers.length > 0 && (
                <div className="mt-16 md:mt-20">
                  <div className="max-w-3xl mx-auto text-center">
                    <span className="text-brass text-xs font-sans font-semibold tracking-[0.25em] uppercase">
                      From Our Vendors
                    </span>
                    <h3 className="mt-3 font-serif font-bold text-cream-50 text-2xl md:text-3xl">
                      Sassy Sandy&apos;s Traveling Treats
                    </h3>
                    <p className="mt-3 text-cream-300/80 font-sans text-base leading-relaxed">
                      Sassy Sandy&apos;s Traveling Treats is a vendor at the
                      October 3 market. These are their own flyers, announcing
                      their October 3 visit and their products.
                    </p>
                  </div>
                  <div className="mt-10 grid gap-8 md:gap-10 md:grid-cols-2 items-start">
                    {vendorFlyers.map((flyer) => (
                      <FlyerFigure key={flyer.id} flyer={flyer} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        ) : (
          <section className="pb-24 md:pb-32">
            <div className="max-w-3xl mx-auto px-6 md:px-10">
              <article className="bg-stone-900/70 border border-brass/15 rounded-sm shadow-lg shadow-black/20 p-8 md:p-10 text-center">
                <h2 className="font-serif font-bold text-cream-50 text-2xl md:text-3xl">
                  No Upcoming Events Right Now
                </h2>
                <p className="mt-4 text-cream-300/80 font-sans text-base md:text-lg leading-relaxed">
                  The store is open every weekend with fresh vendor finds
                  inside.
                </p>
                <p className="mt-4 text-sm font-sans text-stone-400">
                  Saturday &amp; Sunday: {defaultHours.weekend}
                </p>
                <Link
                  href="/"
                  className="mt-6 inline-block text-brass font-sans text-sm underline underline-offset-4 hover:text-cream-50"
                >
                  Back to the homepage
                </Link>
              </article>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
