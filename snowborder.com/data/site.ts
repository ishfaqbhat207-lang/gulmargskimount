export interface HeroServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  href: string;
  image?: string | null;
  imageAlt: string;
  iconName:
    | "MountainSnow"
    | "Snowflake"
    | "Compass"
    | "Wrench"
    | "Gauge"
    | "Tent";
}

export interface TerrainLevel {
  id: string;
  symbolType: "green-circle" | "blue-square" | "red-square" | "black-diamond" | "double-diamond";
  difficultyLabel: string;
  name: string;
  audience: string;
  description: string;
  elevation: string;
  stepIndex: number;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  spanWide?: boolean;
}

export interface PracticalItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image?: string | null;
  imageAlt?: string;
  iconName: "Hotel" | "Wrench" | "Car";
  href: string;
  ctaLabel: string;
  highlights: string[];
}

export interface BeyondItem {
  id: string;
  title: string;
  description: string;
  iconName: "Trees" | "Home" | "Landmark" | "Waves";
}

export const siteConfig = {
  brandShort: "GULMARG SKI MOUNT",
  brandSubtitle: "ADVENTURES",
  fullName: "Gulmarg Ski Mount Adventures",
  domain: "https://www.gulmargskimount.com",
  founder: {
    name: "Ishfaq Ahmad Bhat",
    role: "Owner & Ski Instructor · National Ski Player · 20+ Yrs",
    initials: "IB",
    photo: "/images/team/ishfaq-ahmad-bhat.jpg" as string | null,
  },
  contact: {
    phoneDisplay: "+91 97979 69932",
    phoneRaw: "919797969932",
    telHref: "tel:+919797969932",
    email: "ishfaqbhat207@gmail.com",
    mailtoHref: "mailto:ishfaqbhat207@gmail.com",
    address: "Mullabengil, Tangmarg, Gulmarg, Jammu & Kashmir, India",
    shortLocation: "Based in Gulmarg · Jammu & Kashmir",
    coordinates: {
      lat: 34.05,
      lng: 74.38,
      label: "34.05°N · 74.38°E · GULMARG",
    },
    whatsappDefaultHref:
      "https://wa.me/919797969932?text=Hi%20Gulmarg%20Ski%20Mount%2C%20I%20want%20details%20about%20a%20ski%20package",
    googleMapEmbedUrl:
      "https://maps.google.com/maps?q=Gulmarg,+Jammu+and+Kashmir,+India&t=&z=13&ie=UTF8&iwloc=&output=embed",
    googleMapDirectionsUrl:
      "https://maps.google.com/?q=Mullabengil,+Tangmarg,+Gulmarg,+Jammu+and+Kashmir,+India",
  },
  logoPath: "/images/logo.png" as string | null,
  ogImage: "/images/og-image.webp",
  social: {
    facebook: "https://www.facebook.com/share/1ECBTeKMVt/",
    instagram: "https://www.instagram.com/skimount_?fqnt=N2V6eDBwNGdqNWs3",
    youtube: "#",
  },
  analytics: {
    ga4Id: "",
    gtmId: "",
  },
  integrations: {
    formspreeEndpoint: "",
    emailJsServiceId: "",
    emailJsTemplateId: "",
    emailJsPublicKey: "",
  },
  credit: {
    text: "Prepared by Deenx Consultancy",
    url: "https://deenxconsultancy.com/",
  },
  navLinks: [
    { label: "Winter 2026–27", href: "/winter-courses" },
    { label: "About", href: "/about" },
    { label: "Team", href: "/team" },
    { label: "Activities", href: "/activities" },
    { label: "Packages", href: "/packages" },
    { label: "Ski School", href: "/ski-school" },
    { label: "Rentals", href: "/equipment-rental" },
    { label: "Gallery", href: "/gallery" },
    { label: "Reviews", href: "/reviews" },
    { label: "Contact", href: "/contact" },
  ],
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.contact.phoneRaw}?text=${encodeURIComponent(
    message
  )}`;
}

export const heroServices: HeroServiceItem[] = [
  {
    id: "skiing-courses",
    number: "01",
    title: "Winter 2026–27 Courses",
    description:
      "6 Nights / 7 Days Snow Skiing Courses starting 20 Dec 2026 at ₹39,000/person with local instructors & complete gear.",
    href: "/winter-courses",
    image: "/images/gulmarg-ski-jump-hero.webp",
    imageAlt:
      "Skier jumping in fresh powder in Gulmarg – Gulmarg Ski Mount Adventures",
    iconName: "MountainSnow",
  },
  {
    id: "snowboarding",
    number: "02",
    title: "Snowboarding",
    description:
      "Learn to ride with patient coaches, from first turns to carving.",
    href: "/activities/snowboarding",
    image: "/images/gulmarg-snowboarding.webp",
    imageAlt:
      "Snowboarder carving fresh powder in Gulmarg, Kashmir – Gulmarg Ski Mount Adventures",
    iconName: "Snowflake",
  },
  {
    id: "private-lessons",
    number: "03",
    title: "Private Lessons",
    description: "One-to-one coaching at your own pace and schedule.",
    href: "/ski-school",
    image: "/images/gulmarg-private-ski-coaching.webp",
    imageAlt:
      "Private ski coaching session on Gulmarg slopes – Gulmarg Ski Mount Adventures",
    iconName: "Compass",
  },
  {
    id: "equipment-rental",
    number: "04",
    title: "Equipment Rental",
    description:
      "Skis, boards, boots, poles, helmets and goggles, properly fitted.",
    href: "/equipment-rental",
    image: "/images/ski-equipment-and-gear.webp",
    imageAlt:
      "Ski and snowboard equipment rental gear in Gulmarg – Gulmarg Ski Mount Adventures",
    iconName: "Wrench",
  },
  {
    id: "snow-bike-rides",
    number: "05",
    title: "Snow Bike Rides",
    description: "Guided snow bike rides across Gulmarg's snowfields.",
    href: "/activities/snow-bike-rides",
    image: "/images/gulmarg-snow-bike-ride.webp",
    imageAlt:
      "Guided snow bike ride across snowy meadows in Gulmarg – Gulmarg Ski Mount Adventures",
    iconName: "Gauge",
  },
  {
    id: "trekking-camping",
    number: "06",
    title: "Trekking & Camping",
    description:
      "Summer treks through meadows and forests, and nights under the Himalayan sky.",
    href: "/activities/trekking-and-hiking",
    image: null,
    imageAlt:
      "Summer trekking and alpine camping in Gulmarg, Kashmir – Gulmarg Ski Mount Adventures",
    iconName: "Tent",
  },
];

export const terrainLevels: TerrainLevel[] = [
  {
    id: "gulmarg-valley",
    symbolType: "green-circle",
    difficultyLabel: "Beginner",
    name: "Gulmarg Valley",
    audience: "First-timers",
    description:
      "Gentle terrain to learn fundamentals, speed control and linking turns.",
    elevation: "~2,650 m",
    stepIndex: 0,
  },
  {
    id: "kongdori",
    symbolType: "blue-square",
    difficultyLabel: "Intermediate",
    name: "Kongdori",
    audience: "Developing riders",
    description: "Longer runs and the natural next step.",
    elevation: "~3,080 m",
    stepIndex: 1,
  },
  {
    id: "marys-shoulder",
    symbolType: "red-square",
    difficultyLabel: "Strong Intermediate",
    name: "Mary's Shoulder",
    audience: "Strong intermediate",
    description: "Steeper pitches and changing snow.",
    elevation: "~3,350 m",
    stepIndex: 2,
  },
  {
    id: "apharwat-ridge",
    symbolType: "black-diamond",
    difficultyLabel: "Advanced",
    name: "Apharwat Ridge",
    audience: "Advanced & expert",
    description: "High-alpine terrain and off-piste.",
    elevation: "~3,980 m",
    stepIndex: 3,
  },
  {
    id: "backcountry-touring",
    symbolType: "double-diamond",
    difficultyLabel: "Expert Guided",
    name: "Backcountry & Touring",
    audience: "Experienced, guided",
    description:
      "Routes chosen by ability, fitness, snowpack and weather.",
    elevation: "3,400–4,100 m",
    stepIndex: 4,
  },
];

export const aboutCopy = {
  eyebrow: "(04) ABOUT US",
  heading: "Local knowledge makes a difference",
  paragraph:
    "Gulmarg Ski Mount Adventures is a local adventure tourism company based in Gulmarg, Jammu & Kashmir, India. We specialise in skiing, snowboarding and outdoor adventure experiences. Our goal is to provide safe, memorable and professionally guided adventure experiences for visitors from India and around the world. With experienced ski and snowboard instructors and local knowledge of Gulmarg, we offer customised adventure packages for beginners, experienced riders, families and groups.",
  highlights: [
    "Experienced instructors",
    "Real local knowledge",
    "Customised packages",
    "Equipment available",
  ],
};

export const practicalItems: PracticalItem[] = [
  {
    id: "stay-in-gulmarg",
    title: "Stay in Gulmarg",
    subtitle: "Hotels & Chalets",
    description:
      "Comfortable hotels and guesthouses near the slopes and Gondola base, selected for warmth and easy snow access.",
    image: "/images/gulmarg-hotels-and-chalets.webp",
    imageAlt:
      "Snow-covered alpine hotel and wooden chalets near snowy mountain slopes in Gulmarg – Gulmarg Ski Mount Adventures",
    iconName: "Hotel",
    href: "/contact?subject=Accommodation",
    ctaLabel: "Arrange your stay",
    highlights: ["Near Gondola & beginner slopes", "Heated rooms & meals", "Options for families & groups"],
  },
  {
    id: "equipment-rental",
    title: "Ski & Snowboard Equipment",
    subtitle: "Fitted Local Gear",
    description:
      "Well-maintained skis, snowboards, boots, poles, helmets and goggles fitted personally before you step on snow.",
    image: "/images/gulmarg-fitted-local-gear.webp",
    imageAlt:
      "Fitted ski jacket, skis, poles, helmet, goggles and gloves ready for rental in Gulmarg – Gulmarg Ski Mount Adventures",
    iconName: "Wrench",
    href: "/equipment-rental",
    ctaLabel: "View equipment rental",
    highlights: ["Beginner to backcountry skis", "Boards, boots & bindings", "Helmets & goggles included"],
  },
  {
    id: "airport-transfers",
    title: "Airport & Local Transfers",
    subtitle: "Srinagar to Gulmarg",
    description:
      "Reliable Srinagar Airport pickups, Tangmarg snow-chain 4x4 vehicles and local transport arranged end to end.",
    image: "/images/srinagar-gulmarg-airport-transfers.webp",
    imageAlt:
      "Srinagar International Airport pickup and local transfer vehicles for Gulmarg ski trips – Gulmarg Ski Mount Adventures",
    iconName: "Car",
    href: "/contact?subject=Transfers",
    ctaLabel: "Book transfers",
    highlights: ["Srinagar Airport (SXR) pickups", "Winter 4x4 & snow-chain rides", "Flexible group vehicles"],
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "gallery-ski-jump",
    src: "/images/gallery-ski-jump.webp",
    alt: "Three skiers carving deep fresh powder across Gulmarg mountain bowls – Gulmarg Ski Mount Adventures",
    caption: "Deep powder across Apharwat bowls",
    category: "Powder & Freeride",
    spanWide: true,
  },
  {
    id: "gallery-gondola-ride",
    src: "/images/gallery-gondola-ride.jpg",
    alt: "Gulmarg Gondola rising over snow-covered pine forests in Kashmir – Gulmarg Ski Mount Adventures",
    caption: "Gulmarg Gondola climb",
    category: "The Mountain",
  },
  {
    id: "gallery-family-snowfall",
    src: "/images/gulmarg-family-ski-holiday.webp",
    alt: "Family in ski helmets and goggles smiling together in fresh Gulmarg snowfall – Gulmarg Ski Mount Adventures",
    caption: "Snowfall smiles with family",
    category: "Family & Groups",
  },
  {
    id: "gallery-gulmarg-forest",
    src: "/images/gallery-gulmarg-forest.webp",
    alt: "Skier descending through misty fresh snow in Gulmarg, Jammu & Kashmir – Gulmarg Ski Mount Adventures",
    caption: "Fresh storm powder turns",
    category: "Backcountry",
  },
  {
    id: "gallery-beginner-slope",
    src: "/images/gulmarg-group-beginner-ski-lesson.webp",
    alt: "Beginner ski coaching session on gentle Gulmarg valley slopes – Gulmarg Ski Mount Adventures",
    caption: "Valley ski school mornings",
    category: "Ski School",
  },
  {
    id: "gallery-team-ridge",
    src: "/images/gulmarg-ski-mount-group.webp",
    alt: "Gulmarg Ski Mount Adventures local ski instructors and guests together on snowy Gulmarg slopes",
    caption: "Our Gulmarg guiding team & groups",
    category: "Local Team",
    spanWide: true,
  },
];

export const beyondSlopesItems: BeyondItem[] = [
  {
    id: "alpine-meadows",
    title: "Alpine meadows",
    description:
      "Wide green pastures carpeted with wildflowers once the winter snow melts.",
    iconName: "Trees",
  },
  {
    id: "mountain-villages",
    title: "Mountain villages",
    description:
      "Quiet Kashmiri hamlets around Tangmarg and Gulmarg with authentic local hospitality.",
    iconName: "Home",
  },
  {
    id: "historic-sites",
    title: "Historic sites & shrines",
    description:
      "St. Mary's Church, Maharani Temple and peaceful heritage landmarks across the bowl.",
    iconName: "Landmark",
  },
  {
    id: "forests-waterfalls",
    title: "Forests & waterfalls",
    description:
      "Deodar trails leading toward Drung waterfall, Ningle Nallah and alpine streams.",
    iconName: "Waves",
  },
];
