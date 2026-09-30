// The four original flyers for the Saturday, October 3, 2026 outdoor market,
// shown together on /events. Import-free so the date test can load it
// directly beside getUpcomingEvents().

export interface October3Flyer {
  id: string;
  /** "aim" flyers come from Antiques in Moore; "vendor" flyers from a vendor */
  source: "aim" | "vendor";
  label: string;
  title: string;
  description: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  linkText: string;
}

/** The homepage event these flyers belong to; they retire with it. */
export const OCTOBER_3_EVENT_ID = "outdoor-popup-2026-10";

const flyers: October3Flyer[] = [
  {
    id: "market",
    source: "aim",
    label: "The Market",
    title: "Outdoor Pop Up Market",
    description:
      "Vintage finds and timeless treasures from vendors set up in our parking lot. Come shop, support, and discover hidden gems. All are welcome!",
    src: "/events/26/October/aim1.png",
    alt: "Antiques in Moore Outdoor Pop Up Market flyer: Saturday, October 3, 9 AM to 5 PM, weather permitting, in the parking lot of Antiques in Moore Mall, 825 NW 24th St, Moore, OK 73160. Vintage finds and timeless treasures. The flyer also lists vendor booth information.",
    width: 1219,
    height: 1790,
    linkText: "View full-size market flyer",
  },
  {
    id: "anniversary",
    source: "aim",
    label: "Also This October",
    title: "Celebrating Our 2nd Anniversary",
    description:
      "October is our second year! Thank you for your support. Same great finds, new treasures await.",
    src: "/events/26/October/aim2.png",
    alt: "Antiques in Moore 2nd anniversary flyer: Celebrating 2nd Anniversary, October is our second year! Thank you for your support. 825 NW 24th Street, Moore, OK. Saturdays and Sundays, 9:00 AM to 5:00 PM.",
    width: 1220,
    height: 1780,
    linkText: "View full-size anniversary flyer",
  },
  {
    id: "sassy-sandy-october-3",
    source: "vendor",
    label: "Vendor Flyer",
    title: "Sassy Sandy's Traveling Treats: October 3",
    description:
      "Sassy Sandy's flyer announcing that they will be at Antiques in Moore on Saturday, October 3.",
    src: "/events/26/October/ss.png",
    alt: "Sassy Sandy's Traveling Treats vendor flyer, illustrated with a woman in an apron beside a vintage camper stocked with jars and produce: Come see me Saturday October 3rd at Antiques in Moore, 825 Northwest 24th Street, Moore. 9 AM until 5 PM. I'll have all your sweet breads, jams, Christmas pickles and fresh canned items. I'm looking forward to meeting you all.",
    width: 1221,
    height: 1563,
    linkText: "View full-size Sassy Sandy's October 3 flyer",
  },
  {
    id: "sassy-sandy-products",
    source: "vendor",
    label: "Vendor Flyer",
    title: "Sassy Sandy's Traveling Treats: Products",
    description:
      "Sassy Sandy's flyer showing the homemade baked and canned goods they make.",
    src: "/events/26/October/ss2.png",
    alt: "Sassy Sandy's Traveling Treats vendor flyer: Homemade baked and canned goods! Delicious, small-batch treats. Jams and jellies, pickles and relishes, salsa and sauces, specialty spreads, baked sweet breads, cookies, muffins and seasonal pies. Where to find us: Sassy Sandy's phone number, (405) 326-8463.",
    width: 1219,
    height: 1568,
    linkText: "View full-size Sassy Sandy's products flyer",
  },
];

/** All four flyers, in display order, only while the October 3 event is upcoming. */
export function getOctober3Flyers(upcoming: { id: string }[]): October3Flyer[] {
  return upcoming.some((e) => e.id === OCTOBER_3_EVENT_ID)
    ? flyers.slice()
    : [];
}
