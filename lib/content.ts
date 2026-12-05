export const property = {
  name: "True Florida Experience",
  line: "True Florida. Private Land. Unforgettable.",
  street: "1280 SE Kitchen Dr",
  city: "Arcadia, Florida",
  region: "DeSoto County",
  country: "Peace River country",
  maps: "https://maps.google.com/?q=1280+SE+Kitchen+Dr,+Arcadia,+FL",
  mapEmbed:
    "https://maps.google.com/maps?q=1280+SE+Kitchen+Dr,+Arcadia,+FL&z=14&output=embed",
};

export const siteUrl =
  "https://true-florida-experience-git-main-savitz25-s-projects.vercel.app";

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
    place: "Private slough",
    group: "Water",
  },
  {
    src: "/images/gator-bank.jpg",
    alt: "Alligator on a dark bank",
    caption: "Class water",
    place: "Alligator water",
    group: "Water",
  },
  {
    src: "/images/airboat-sawgrass.jpg",
    alt: "Airboat in sawgrass",
    caption: "Airboat, golden hour",
    place: "Sawgrass",
    group: "Water",
  },
  {
    src: "/images/night-water.jpg",
    alt: "Black water at blue hour",
    caption: "Blue hour",
    place: "Open water",
    group: "Water",
  },
  {
    src: "/images/swamp-buggy.jpg",
    alt: "Swamp buggy on a prairie trail",
    caption: "Buggy trail",
    place: "Dry prairie",
    group: "Prairie",
  },
  {
    src: "/images/dawn-prairie.jpg",
    alt: "Prairie meeting wetland at dawn",
    caption: "Prairie to water",
    place: "Prairie edge",
    group: "Prairie",
  },
  {
    src: "/images/hammock-light.jpg",
    alt: "Light through an oak hammock",
    caption: "Hammock",
    place: "Oak hammock",
    group: "Prairie",
  },
  {
    src: "/images/oak-camp.jpg",
    alt: "Campsite under live oaks",
    caption: "Camp under the oaks",
    place: "Camp",
    group: "Camp",
  },
];

export const galleryGroups = ["All", "Water", "Prairie", "Camp"] as const;

export const gatorIncluded = [
  "A guide on private water at 1280 SE Kitchen Dr",
  "One alligator in the booked size class, if the day produces one",
  "Harvest support on the water when an alligator is taken",
  "Season, license, and alligator-permit check before a deposit",
];

export const hogDetails = {
  title: "Wild hog on the prairie",
  lede: "Hogs use the dry prairie and the hammock edge on the same private tract as the boats. Day hunts start at $325 a hunter. Night hunts start at $495.",
  included: [
    "Guide on our ground, day or night as booked",
    "Prairie and oak-hammock edges, not a public lease",
    "A date held only after the lodge confirms the party",
  ],
};

export const turkeyDetails = {
  title: "Osceola turkey, in season",
  lede: "Osceola is the Florida bird. We hunt it on our hammock and prairie edge, only while the season is open. A three-day guided hunt is $2,800. A four-day is $3,600.",
  included: [
    "Guided days on private ground",
    "The guest holds the Florida hunting license and the turkey tag",
    "The lodge confirms the season before a deposit is due",
  ],
};

export const tourIncluded: Record<string, string[]> = {
  airboat: [
    "About an hour on private sawgrass and slough",
    "Shared seats from $65, sunset run from $85",
    "A boat of your own when the lodge has one open — ask when you book",
    "Wildlife as it is that morning, not a scripted show",
  ],
  buggy: [
    "A high seat over palmetto, pine, and prairie",
    "Shared ride from $55, a slower photo hour from $75",
    "The dry side of the same property as the airboat",
  ],
  combo: [
    "Airboat and swamp buggy in one visit for $109 a person",
    "Morning eco walk plus airboat for $95",
    "Both machines stay on our ground in Arcadia",
  ],
};

export const campIncluded: Record<string, string[]> = {
  primitive: [
    "Tent site under the oaks",
    "Fire ring and room to park",
    "No hookups",
    "$35 a night",
  ],
  improved: [
    "Level pad and picnic table",
    "Electric, with water close by",
    "Still a quiet site, not a park loop",
    "$55 a night",
  ],
};

export const processSteps = [
  {
    title: "Name the day",
    copy: "Tell us the alligator class, the hog hunt, the turkey dates, the boat, the buggy, or the campsite.",
  },
  {
    title: "We check the book",
    copy: "The lodge looks at season, the guest’s license and tags, party size, and whether the water will take a boat.",
  },
  {
    title: "A deposit holds it",
    copy: "A request is not a booking. The date is held when the deposit is set. Weather can move the day or the date.",
  },
  {
    title: "Meet at the lodge",
    copy: "Check-in is at 1280 SE Kitchen Dr, Arcadia. Camp, boat, and hunt start from the same ground.",
  },
];

export const lodgeNotes = [
  {
    title: "First alligator day",
    copy: "Most first parties book Gladiator. They want a half day, a guide, and the 4–6 foot class, not a promise of a named animal.",
  },
  {
    title: "Hogs before dark, or after",
    copy: "Hog parties ask for the prairie and the hammock edge. Day is $325. Night is $495. We book one or the other on purpose.",
  },
  {
    title: "Both machines",
    copy: "Tour parties who have one afternoon take Water and Prairie: airboat and swamp buggy for $109, then they drive home.",
  },
];

export const faqs = [
  {
    question: "Where is True Florida Experience?",
    answer:
      "The lodge is at 1280 SE Kitchen Dr, Arcadia, Florida, in DeSoto County. Arcadia is Peace River country. Hunts, airboat tours, swamp buggy rides, and camping stay on our private prairie, slough, and oak hammock. This is not a public-ramp trip.",
  },
  {
    question: "Do you guarantee a specific alligator?",
    answer:
      "No. You book a size class: Gladiator 4–6 ft, Marsh 6–8 ft, Bull 8–10 ft, Trophy 10–12 ft, or Apex 12 ft and over. The price is for one alligator in that class if the day produces one. We do not sell a named animal.",
  },
  {
    question: "Who brings the hunting license and tags?",
    answer:
      "The guest does. Florida hunting licenses, alligator permits, and turkey tags stay with the hunter. We confirm the legal season before a deposit is due.",
  },
  {
    question: "What is included on an alligator hunt?",
    answer:
      "A guide on our water, harvest support if an alligator is taken, and a party kept small. The class you book is the class we hunt. Processing, taxidermy, and travel to Arcadia are not part of the posted price.",
  },
  {
    question: "Can I hunt hogs and turkey on the same land?",
    answer:
      "Yes. Wild hog day hunts start at $325 and night hunts at $495. Guided Osceola turkey is $2,800 for three days and $3,600 for four, in season. Both are on this property.",
  },
  {
    question: "What do the airboat and swamp buggy tours include?",
    answer:
      "Airboat eco-tours are about an hour, from $65 shared or $85 at sunset. Swamp buggy rides start at $55, or $75 for a slower photo hour. The combo is $109. A morning eco walk plus airboat is $95. You see the country as it is that day.",
  },
  {
    question: "Can I camp where I hunt?",
    answer:
      "Yes. Primitive sites are $35 a night: tent space, a fire ring, and no hookups. Improved sites are $55: a level pad, picnic table, electric, and water close by. Fires stay in the ring. Quiet hours follow dark because the hunt starts early.",
  },
  {
    question: "Is a booking request a confirmed date?",
    answer:
      "No. The form holds your request on the page and tells the lodge what you want. The date is confirmed only after we check season, license, water, and the deposit.",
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
