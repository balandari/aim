import Image from "next/image";
import { defaultHours } from "@/data/events";

const directions =
  "https://www.google.com/maps/dir/?api=1&destination=Antiques+in+Moore%2C+825+NW+24th+St+Unit+B%2C+Moore%2C+OK+73160";

export default function VisitInfo() {
  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="mx-auto max-w-5xl scroll-mt-28 overflow-hidden rounded-2xl border border-brass/30 bg-stone-900 md:grid md:grid-cols-2"
    >
      <div className="relative aspect-[4/3] md:aspect-auto md:min-h-80">
        <Image
          src="/store-exterior.png"
          alt="The south entrance to Antiques in Moore at Building B, seen from the parking lot"
          fill
          sizes="(min-width: 1024px) 512px, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="p-6 font-sans text-cream-100 sm:p-9">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-earth dark:text-brass-light">
          Moore, Oklahoma · Free admission
        </p>
        <h2 id="visit-heading" className="mt-2 font-display text-3xl text-cream-50 sm:text-4xl">
          Plan Your Visit
        </h2>
        <p className="mt-3 font-semibold">
          Saturday &amp; Sunday · {defaultHours.weekend}
        </p>
        <p className="mt-3 leading-relaxed">
          825 NW 24th Street, Moore, OK 73160
          <br />
          Enter on the <strong>south side of Building B</strong>.
        </p>
        <a
          href={directions}
          className="mt-4 inline-flex items-center gap-2 rounded-sm bg-earth px-5 py-3 font-semibold !text-white hover:bg-earth-dark"
        >
          Get directions <span aria-hidden="true">→</span>
        </a>
        <div className="mt-6 border-t border-brass/30 pt-5">
          <h3 className="font-serif text-xl font-bold text-cream-50">How to pay</h3>
          <p className="mt-2 leading-relaxed">
            Most vendors prefer cash. There’s an ATM inside. Vendors don’t take
            credit or debit cards directly. Some accept Venmo, PayPal or Cash App.
            Check with your vendor before you buy.
          </p>
        </div>
      </div>
    </section>
  );
}
