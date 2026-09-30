export interface AIMEvent {
  id: string;
  title: string;
  date: string; // ISO date
  time: string;
  description: string;
  location: string;
  isFeatured: boolean;
  /** Optional path to a flyer image in /public */
  flyerImage?: string;
  /** Extra highlight details shown on the card */
  highlights?: string[];
  /** Weather note */
  weatherNote?: string;
  /** Vendor info blurb */
  vendorInfo?: string;
  /** Alt text describing the flyer's content */
  flyerAlt?: string;
  /** Flyer pixel dimensions, so it renders whole instead of cropped */
  flyerWidth?: number;
  flyerHeight?: number;
  /** Supporting content paired with the event, shown below its details */
  companion?: {
    title: string;
    description: string;
    details?: string[];
    image: string;
    imageAlt: string;
    imageWidth: number;
    imageHeight: number;
  };
}

export const events: AIMEvent[] = [
  {
    id: "outdoor-popup-2026-10",
    title: "Outdoor Pop Up Market",
    date: "2026-10-03",
    time: "9 AM - 5 PM",
    description:
      "Vintage finds and timeless treasures from vendors set up in our parking lot. Come shop, support, and discover hidden gems. All are welcome!",
    location:
      "Antiques in Moore parking lot, 825 NW 24th Street, Moore, OK 73160",
    isFeatured: true,
    flyerImage: "/events/26/October/aim1.png",
    flyerAlt:
      "Antiques in Moore Outdoor Pop Up Market flyer: Saturday, October 3, 9 AM to 5 PM, weather permitting, in the parking lot of Antiques in Moore Mall, 825 NW 24th St, Moore, OK 73160. Vintage finds and timeless treasures. The flyer also lists vendor booth information.",
    flyerWidth: 1219,
    flyerHeight: 1790,
    weatherNote: "Weather permitting",
    companion: {
      title: "Celebrating Our 2nd Anniversary",
      description:
        "October is our second year! Thank you for your support. Same great finds, new treasures await.",
      details: ["Saturdays & Sundays: 9 AM - 5 PM"],
      image: "/events/26/October/aim2.png",
      imageAlt:
        "Antiques in Moore 2nd anniversary flyer: Celebrating 2nd Anniversary, October is our second year! Thank you for your support. 825 NW 24th Street, Moore, OK. Saturdays and Sundays, 9:00 AM to 5:00 PM.",
      imageWidth: 1220,
      imageHeight: 1780,
    },
  },
];

export const seasonalEventUpdate = {
  title: "Outdoor Markets Return This Fall",
  description:
    "Our outdoor pop-up markets are taking a summer pause and are planned to return when cooler weather does. Until then, the store is open every weekend with fresh vendor finds inside.",
  note: "Next outdoor market planned when cooler weather returns.",
};

export const defaultHours = {
  weekend: "9 AM - 5 PM",
};

/** The store's local timezone; date-only events use its calendar days. */
const STORE_TIME_ZONE = "America/Chicago";

/** Today's date in the store's timezone as YYYY-MM-DD, whatever the host zone. */
function storeToday(now: Date): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: STORE_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}

/** Events stay listed through their whole calendar day in Moore, OK. */
export function getUpcomingEvents(): AIMEvent[] {
  const today = storeToday(new Date());
  return events.filter((e) => e.date >= today);
}
