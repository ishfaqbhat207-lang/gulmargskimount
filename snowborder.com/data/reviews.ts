export type ReviewCategory =
  | "skiing"
  | "snowboarding"
  | "family"
  | "powder"
  | "summer";

export interface CustomerReview {
  id: string;
  name: string;
  initials: string;
  location: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  quote: string;
  category: ReviewCategory;
  experienceLabel: string;
  travelerType: string;
  instructor?: string;
  dateLabel: string;
  dateISO: string;
  verified: boolean;
  featured?: boolean;
  highlightTag?: string;
  isUserSubmitted?: boolean;
}

export interface ReviewCategoryMeta {
  value: "all" | ReviewCategory;
  label: string;
}

export const REVIEW_CATEGORIES: ReviewCategoryMeta[] = [
  { value: "all", label: "All Reviews" },
  { value: "skiing", label: "Skiing Courses" },
  { value: "snowboarding", label: "Snowboarding" },
  { value: "family", label: "Family Holidays" },
  { value: "powder", label: "Powder & Backcountry" },
  { value: "summer", label: "Summer Treks" },
];

export const RATING_PILLARS = [
  { label: "Coaching & Safety", score: 5.0 },
  { label: "Equipment Quality", score: 4.9 },
  { label: "Local Hospitality", score: 5.0 },
  { label: "Trip Coordination", score: 4.9 },
];

export const customerReviews: CustomerReview[] = [
  {
    id: "rev-arjun-mehta",
    name: "Arjun Mehta",
    initials: "AM",
    location: "Bengaluru, India",
    rating: 5,
    title: "From never seeing snow to skiing down Kongdori in 6 days",
    quote:
      "I arrived in Gulmarg completely nervous on Day 1, having never even worn ski boots before. Ishfaq and his team paced the entire 7-day course patiently — starting on the gentle valley slopes and gradually building confidence with braking and linking turns. By Day 6 I was comfortably cruising down from Kongdori Phase 1. The fitted gear, warm hotel near the slopes, and Srinagar airport transfer were handled without a single hitch.",
    category: "skiing",
    experienceLabel: "7-Day Group Beginner Ski Course",
    travelerType: "Solo Traveller",
    instructor: "Ishfaq Ahmad Bhat",
    dateLabel: "Feb 2026",
    dateISO: "2026-02-18",
    verified: true,
    featured: true,
    highlightTag: "First-Time Skier",
  },
  {
    id: "rev-neha-kapoor",
    name: "Neha & Rohan Kapoor",
    initials: "NK",
    location: "Mumbai, India",
    rating: 5,
    title: "Best family winter trip — our 8-year-old didn't want to leave",
    quote:
      "Travelling with two kids and my parents meant everyone wanted something different. Gulmarg Ski Mount Adventures set up morning ski lessons for us and the kids, while arranging Gondola tickets, snow bike rides, and sledging for our parents. Their local knowledge saved us hours in lift queues and kept everyone warm, safe, and smiling throughout the week.",
    category: "family",
    experienceLabel: "Family Ski & Snowboard Holiday",
    travelerType: "Family of 6",
    instructor: "Ishfaq Ahmad Bhat",
    dateLabel: "Jan 2026",
    dateISO: "2026-01-24",
    verified: true,
    featured: true,
    highlightTag: "Family Approved",
  },
  {
    id: "rev-liam-harper",
    name: "Liam Harper",
    initials: "LH",
    location: "Melbourne, Australia",
    rating: 5,
    title: "Deep Apharwat powder and rock-solid local mountain judgment",
    quote:
      "I have skied Japan and the Alps, and Gulmarg's Himalayan snowpack is genuinely special — but you need guides who actually grew up reading this mountain. Umer and the team checked stability every morning before we rode Phase 2 and led us into untouched tree lines and north-facing bowls off Mary's Shoulder. Honest, safety-first, and zero ego.",
    category: "powder",
    experienceLabel: "Gulmarg Powder Week",
    travelerType: "Freeride Skier",
    instructor: "Umer Bashir",
    dateLabel: "Feb 2026",
    dateISO: "2026-02-09",
    verified: true,
    featured: true,
    highlightTag: "Apharwat Powder",
  },
  {
    id: "rev-priya-nair",
    name: "Priya Nair",
    initials: "PN",
    location: "Pune, India",
    rating: 5,
    title: "Finally linked heel-to-toe snowboard turns without bruising up",
    quote:
      "Snowboarding has a reputation for a tough first two days, so I booked 5 days of private coaching with Burhan. His step-by-step breakdown of edge control and falling safely completely changed the learning curve. By Day 3 I was linking smooth turns instead of catching edges, and the rented board and boots were properly sized and tuned.",
    category: "snowboarding",
    experienceLabel: "Private Snowboard Coaching (5 Days)",
    travelerType: "Solo Traveller",
    instructor: "War Burhan",
    dateLabel: "Jan 2026",
    dateISO: "2026-01-14",
    verified: true,
    featured: true,
    highlightTag: "Private Coaching",
  },
  {
    id: "rev-vikram-singhania",
    name: "Vikram Singhania",
    initials: "VS",
    location: "New Delhi, India",
    rating: 5,
    title: "Structured, IISM-level technique that fixed years of bad habits",
    quote:
      "I had skied casually a couple of times before, but always struggled on steeper pitches and variable snow. Training with Shabir Ahmad Bhat felt like a masterclass — crisp posture corrections, proper pole plants, and controlled parallel turns on Kongdori. Worth every rupee compared to random slope-side hire.",
    category: "skiing",
    experienceLabel: "Private Ski Coaching (7 Days)",
    travelerType: "Intermediate Skier",
    instructor: "Shabir Ahmad Bhat",
    dateLabel: "Mar 2026",
    dateISO: "2026-03-04",
    verified: true,
    featured: true,
    highlightTag: "Skill Breakthrough",
  },
  {
    id: "rev-claire-dubois",
    name: "Claire & Tom Bennett",
    initials: "CB",
    location: "London, UK",
    rating: 5,
    title: "Seamless from Srinagar snow-chain 4x4 pickup to final ski run",
    quote:
      "Planning a Kashmir ski trip from abroad can feel daunting, especially when storms hit the Tangmarg road. Ishfaq stayed in touch on WhatsApp from the day we booked, had our 4x4 with snow chains waiting at Srinagar Airport, and paired us with War Burhan for snowboard carving all week. Authentic Kashmiri hospitality from start to finish.",
    category: "snowboarding",
    experienceLabel: "7-Day Snowboard & Stay Package",
    travelerType: "Couple",
    instructor: "War Burhan",
    dateLabel: "Feb 2026",
    dateISO: "2026-02-26",
    verified: true,
    featured: true,
    highlightTag: "International Guests",
  },
  {
    id: "rev-siddharth-verma",
    name: "Siddharth Verma",
    initials: "SV",
    location: "Hyderabad, India",
    rating: 5,
    title: "Super patient snowboard coaching for our group of 4 friends",
    quote:
      "Four of us came from Hyderabad for our first snowboard trip. Shahid and Jahangir split our sessions so nobody was left behind or held back. High energy, tons of patience, and they even recommended the best local Kashmiri bakery and kahwa spots after each session. Already planning our return for Winter 2026–27.",
    category: "snowboarding",
    experienceLabel: "Group Snowboard Course",
    travelerType: "Group of 4",
    instructor: "Shahid Ahmad Khan",
    dateLabel: "Jan 2026",
    dateISO: "2026-01-30",
    verified: true,
    featured: false,
    highlightTag: "Friends Trip",
  },
  {
    id: "rev-ananya-deshmukh",
    name: "Ananya Deshmukh",
    initials: "AD",
    location: "Ahmedabad, India",
    rating: 5,
    title: "Safe, respectful, and genuinely welcoming for a solo female traveller",
    quote:
      "As a solo female traveller booking my first ski course in Kashmir, safety and reliability were my top priorities. From airport pickup to slope sessions with Jahangir and daily check-ins from Ishfaq, I felt completely looked after the whole week. Met wonderful people in my batch and left with a lifelong love for snowboarding.",
    category: "snowboarding",
    experienceLabel: "Group Beginner Ski & Snowboard Course",
    travelerType: "Solo Female Traveller",
    instructor: "Jahangir Ahmad",
    dateLabel: "Dec 2025",
    dateISO: "2025-12-28",
    verified: true,
    featured: false,
    highlightTag: "Solo Friendly",
  },
  {
    id: "rev-marc-weber",
    name: "Marc Weber",
    initials: "MW",
    location: "Zurich, Switzerland",
    rating: 5,
    title: "10-day backcountry expedition with unforgettable Pir Panjal lines",
    quote:
      "We booked the 10-day backcountry ski touring expedition and scored three days of fresh storms followed by bluebird skies. Umer's skin-track pacing, local terrain knowledge, and disciplined companion-rescue checks gave our small crew total confidence above 3,800 m. Easily one of the top ski trips of my life.",
    category: "powder",
    experienceLabel: "Backcountry Ski Expedition (10 Days)",
    travelerType: "Group of 3",
    instructor: "Umer Bashir",
    dateLabel: "Feb 2025",
    dateISO: "2025-02-19",
    verified: true,
    featured: false,
    highlightTag: "Ski Touring",
  },
  {
    id: "rev-kavita-sharma",
    name: "Kavita & Deepak Sharma",
    initials: "KS",
    location: "Chandigarh, India",
    rating: 5,
    title: "Magical summer trek to Alpather Lake & cozy meadow bonfire",
    quote:
      "We visited Gulmarg in July expecting just a Gondola ride, and ended up doing the 3-day Khilanmarg and Alpather Lake trek and camp with Shabir. Clean tents, delicious hot meals in the meadow, saffron kahwa around the bonfire, and quiet forest trails far from the usual tourist crowds.",
    category: "summer",
    experienceLabel: "Himalayan Trekking & Meadow Camping",
    travelerType: "Couple",
    instructor: "Shabir Ahmad Bhat",
    dateLabel: "Jul 2025",
    dateISO: "2025-07-16",
    verified: true,
    featured: false,
    highlightTag: "Summer Trek",
  },
  {
    id: "rev-daniel-tan",
    name: "Daniel Tan",
    initials: "DT",
    location: "Singapore",
    rating: 4,
    title: "Brilliant instructors and fitted gear — plan a buffer day for weather",
    quote:
      "Ski coaching with Bilal and gear fitting were top-notch — boots were comfortable right away and our skiing progressed fast. Phase 2 Gondola was closed one morning due to heavy snowfall, which the team handled smoothly by switching us to sheltered valley and tree runs. Highly recommend adding an extra day to your trip so you catch a clear summit window!",
    category: "skiing",
    experienceLabel: "Private Ski Coaching (5 Days)",
    travelerType: "Couple",
    instructor: "Bilal Ahmad Bhat",
    dateLabel: "Jan 2026",
    dateISO: "2026-01-19",
    verified: true,
    featured: false,
    highlightTag: "Honest Tip",
  },
  {
    id: "rev-rahul-joshi",
    name: "Rahul Joshi",
    initials: "RJ",
    location: "Dubai, UAE",
    rating: 5,
    title: "Kids learned to ski in 3 mornings & loved the snow bikes",
    quote:
      "Brought my wife and two teenagers from Dubai for a winter break. Everything from heated hotel rooms near the slopes to kid-sized helmets, goggles, and patient ski lessons was organized seamlessly. The afternoon guided snow bike ride across the meadows was the icing on the cake.",
    category: "family",
    experienceLabel: "Family Ski Holiday & Snow Bikes",
    travelerType: "Family of 4",
    instructor: "Shabir Ahmad Bhat",
    dateLabel: "Dec 2025",
    dateISO: "2025-12-23",
    verified: true,
    featured: false,
    highlightTag: "Kids & Teens",
  },
];

export interface ReviewStats {
  averageRating: number;
  totalCount: number;
  recommendPercent: number;
  breakdown: { stars: number; count: number; percent: number }[];
}

export function computeReviewStats(reviews: CustomerReview[]): ReviewStats {
  const totalCount = reviews.length;
  if (totalCount === 0) {
    return {
      averageRating: 5,
      totalCount: 0,
      recommendPercent: 100,
      breakdown: [5, 4, 3, 2, 1].map((stars) => ({
        stars,
        count: 0,
        percent: 0,
      })),
    };
  }

  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  const averageRating = Math.round((sum / totalCount) * 10) / 10;
  const positiveCount = reviews.filter((r) => r.rating >= 4).length;
  const recommendPercent = Math.round((positiveCount / totalCount) * 100);

  const breakdown = [5, 4, 3, 2, 1].map((stars) => {
    const count = reviews.filter((r) => r.rating === stars).length;
    const percent = Math.round((count / totalCount) * 100);
    return { stars, count, percent };
  });

  return {
    averageRating,
    totalCount,
    recommendPercent,
    breakdown,
  };
}

export const featuredReviews = customerReviews.filter((r) => r.featured);
