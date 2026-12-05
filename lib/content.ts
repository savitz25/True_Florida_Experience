export const property = {
  name: "True Florida Experience",
  line: "True Florida. Private Land. Unforgettable.",
  street: "1280 SE Kitchen Dr",
  city: "Arcadia, Florida",
  maps: "https://maps.google.com/?q=1280+SE+Kitchen+Dr,+Arcadia,+FL",
};

export type Offer = {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  detail: string;
  summary: string;
  image?: string;
  group: "gator" | "hunt" | "tour" | "camp";
};

export const gatorTiers: Offer[] = [
  {
    id: "gladiator",
    name: "Gladiator",
    price: 700,
    priceLabel: "$700",
    detail: "4–6 ft",
    summary:
      "A guided half day on private water for one alligator in the 4–6 foot class. The right first hunt.",
    group: "gator",
  },
  {
    id: "marsh",
    name: "Marsh",
    price: 1450,
    priceLabel: "$1,450",
    detail: "6–8 ft",
    summary:
      "Dawn start on a slough we keep for paying parties. Guide, harvest support, and one alligator in class.",
    group: "gator",
  },
  {
    id: "bull",
    name: "Bull",
    price: 3200,
    priceLabel: "$3,200",
    detail: "8–10 ft",
    summary:
      "A full day on the bigger water. Priority stand, one alligator in the 8–10 foot class.",
    group: "gator",
  },
  {
    id: "trophy",
    name: "Trophy",
    price: 6800,
    priceLabel: "$6,800",
    detail: "10–12 ft",
    summary:
      "A two-day window with a senior guide. We hunt the 10–12 foot class and nothing smaller unless you say so.",
    group: "gator",
  },
  {
    id: "apex",
    name: "Apex",
    price: 12500,
    priceLabel: "$12,500",
    detail: "12+ ft",
    summary:
      "Private booking for a 12-foot-and-over alligator. Extended window, the lodge to yourself, and the top of the book.",
    group: "gator",
  },
];

export const otherHunts: Offer[] = [
  {
    id: "hog-day",
    name: "Hog Hunt",
    price: 325,
    priceLabel: "From $325",
    detail: "Day hunt",
    summary:
      "Wild hogs on the prairie and hammock edges. Day hunt from $325 a hunter. Night hunt from $495.",
    image: "/images/dawn-prairie.jpg",
    group: "hunt",
  },
  {
    id: "osceola",
    name: "Osceola Turkey",
    price: 2800,
    priceLabel: "From $2,800",
    detail: "Guided, in season",
    summary:
      "Three-day guided Osceola from $2,800. Four-day from $3,600. We hunt the bird on our ground, in season.",
    image: "/images/hammock-light.jpg",
    group: "hunt",
  },
];

export const tours: Offer[] = [
  {
    id: "airboat",
    name: "Airboat Eco-Tour",
    price: 65,
    priceLabel: "From $65",
    detail: "About an hour",
    summary:
      "Sawgrass, slough, and the birds that work this water. Shared boat from $65 a person. Sunset run from $85.",
    image: "/images/airboat-sawgrass.jpg",
    group: "tour",
  },
  {
    id: "buggy",
    name: "Swamp Buggy",
    price: 55,
    priceLabel: "From $55",
    detail: "Prairie trail",
    summary:
      "A high seat over palmetto and pine. Shared ride from $55. A slower photo hour from $75.",
    image: "/images/swamp-buggy.jpg",
    group: "tour",
  },
  {
    id: "combo",
    name: "Water and Prairie",
    price: 109,
    priceLabel: "$109",
    detail: "Airboat + buggy",
    summary:
      "Both machines in one visit. Airboat and swamp buggy for $109 a person. Morning eco walk plus airboat is $95.",
    image: "/images/dawn-prairie.jpg",
    group: "tour",
  },
];

export const camps: Offer[] = [
  {
    id: "primitive",
    name: "Primitive",
    price: 35,
    priceLabel: "$35",
    detail: "Per night",
    summary:
      "A tent site under the oaks. Fire ring, room to park, and no hookups. $35 a night.",
    image: "/images/oak-camp.jpg",
    group: "camp",
  },
  {
    id: "improved",
    name: "Improved",
    price: 55,
    priceLabel: "$55",
    detail: "Per night",
    summary:
      "A level pad, picnic table, electric, and water close by. $55 a night. Still quiet. Still ours.",
    image: "/images/hammock-light.jpg",
    group: "camp",
  },
];

export const featured = [
  {
    href: "/hunts",
    title: "Gator Hunts",
    kicker: "From $700",
    copy: "Gladiator through Apex. Private water. One class, booked on purpose.",
    image: "/images/gator-bank.jpg",
    alt: "American alligator in dark Florida water among cypress knees",
  },
  {
    href: "/tours",
    title: "Airboat Tours",
    kicker: "From $65",
    copy: "Eco runs across the sawgrass. Shared seats or a boat of your own.",
    image: "/images/airboat-sawgrass.jpg",
    alt: "Airboat crossing golden sawgrass at sunset",
  },
  {
    href: "/tours#buggy",
    title: "Swamp Buggy",
    kicker: "From $55",
    copy: "High and slow over the prairie. The dry side of the same property.",
    image: "/images/swamp-buggy.jpg",
    alt: "Swamp buggy on a sandy Florida trail at dusk",
  },
];

export const reasons = [
  {
    title: "Private land",
    copy: "Hunts and rides stay on our ground at 1280 SE Kitchen Dr. You are not sharing a public ramp.",
  },
  {
    title: "One lodge",
    copy: "Book the alligator, the hogs, the turkey, the boat, the buggy, and the camp in the same place.",
  },
  {
    title: "Small parties",
    copy: "We keep the day tight. The animal and the water get the time, not a crowd.",
  },
  {
    title: "Arcadia country",
    copy: "Prairie, slough, and oak hammock in DeSoto County. Real Florida, not a show.",
  },
];

export const gallery = [
  {
    src: "/images/hero-slough.jpg",
    alt: "Cypress slough at first light",
    caption: "The slough at first light",
  },
  {
    src: "/images/gator-bank.jpg",
    alt: "Alligator on a dark bank",
    caption: "Class water",
  },
  {
    src: "/images/airboat-sawgrass.jpg",
    alt: "Airboat in sawgrass",
    caption: "Airboat, golden hour",
  },
  {
    src: "/images/swamp-buggy.jpg",
    alt: "Swamp buggy on a prairie trail",
    caption: "Buggy trail",
  },
  {
    src: "/images/oak-camp.jpg",
    alt: "Campsite under live oaks",
    caption: "Camp under the oaks",
  },
  {
    src: "/images/hammock-light.jpg",
    alt: "Light through an oak hammock",
    caption: "Hammock",
  },
  {
    src: "/images/dawn-prairie.jpg",
    alt: "Prairie meeting wetland at dawn",
    caption: "Prairie to water",
  },
  {
    src: "/images/night-water.jpg",
    alt: "Black water at blue hour",
    caption: "Blue hour",
  },
];

export const bookable = [...gatorTiers, ...otherHunts, ...tours, ...camps];

export function money(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}
