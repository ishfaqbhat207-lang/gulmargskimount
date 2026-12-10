export type ActivitySeason = "winter" | "summer" | "all-season";

export interface Activity {
  slug: string;
  title: string;
  season: ActivitySeason;
  enabled: boolean;
  optionalFlag?: boolean; // true for starred (*) activities
  shortDescription: string;
  fullDescription: string;
  image?: string | null;
  imageAlt?: string;
  iconName:
    | "MountainSnow"
    | "Snowflake"
    | "Compass"
    | "Gauge"
    | "Wind"
    | "Sparkles"
    | "Footprints"
    | "Tent"
    | "Flame"
    | "CableCar"
    | "Trees"
    | "Bike"
    | "Fish"
    | "Landmark"
    | "Coffee"
    | "Utensils"
    | "Camera";
  highlights: string[];
  bestTime: string;
  duration: string;
  skillLevel: string;
}

export const activities: Activity[] = [
  // WINTER
  {
    slug: "skiing-courses",
    title: "Skiing & Slopes",
    season: "winter",
    enabled: true,
    shortDescription:
      "Structured ski courses on Gulmarg's valley slopes and Kongdori runs with local instructors.",
    fullDescription:
      "Learn to ski from scratch or refine parallel turns with certified local instructors who know every contour of Gulmarg Valley, Kongdori, and Apharwat. Courses cover stance, snowplough, speed control, carving, and chairlift/Gondola confidence.",
    image: "/images/gulmarg-skiing-slopes.webp",
    imageAlt:
      "Skiing lessons on groomed slopes in Gulmarg – Gulmarg Ski Mount Adventures",
    iconName: "MountainSnow",
    highlights: [
      "Beginner to advanced progression on real mountain terrain",
      "Small groups or one-to-one private ski coaching",
      "Safety briefing and slope etiquette included",
    ],
    bestTime: "December – March",
    duration: "Half-day, full-day, or 5–7 day courses",
    skillLevel: "Complete Beginner to Advanced",
  },
  {
    slug: "snowboarding",
    title: "Snowboarding",
    season: "winter",
    enabled: true,
    shortDescription:
      "Patient snowboarding coaching from first heel-toe edges to smooth mountain carving.",
    fullDescription:
      "Master balance, edge control, linking turns, and powder riding on Gulmarg's forgiving lower slopes before stepping up to Kongdori and Mary's Shoulder. Ideal for first-time snowboarders and progressing intermediate riders.",
    image: "/images/gulmarg-snowboarding.webp",
    imageAlt:
      "Snowboarder carving deep powder spray in Gulmarg, Kashmir – Gulmarg Ski Mount Adventures",
    iconName: "Snowflake",
    highlights: [
      "Edge control, falling safely, and linking smooth turns",
      "Step-by-step coaching tailored to your stance (regular or goofy)",
      "Quality boards, boots, and helmets available for rent",
    ],
    bestTime: "December – March",
    duration: "Daily sessions or 5–7 day progression",
    skillLevel: "Beginner to Intermediate",
  },
  {
    slug: "ski-touring-backcountry",
    title: "Ski Touring & Backcountry",
    season: "winter",
    enabled: true,
    shortDescription:
      "Guided off-piste powder descents and alpine ski touring across Apharwat and surrounding bowls.",
    fullDescription:
      "Venture beyond the marked runs into Gulmarg's legendary Himalayan powder bowls and tree lines. Our local mountain guides choose daily routes based on snowpack stability, weather windows, and your riding level.",
    image: "/images/gulmarg-backcountry-powder-skiing.webp",
    imageAlt:
      "Backcountry powder skiing in Gulmarg Himalayas – Gulmarg Ski Mount Adventures",
    iconName: "Compass",
    highlights: [
      "Route selection based on daily snowpack and weather",
      "Tree-line runs and high-alpine bowls off Apharwat Ridge",
      "Experienced local Gulmarg backcountry guides",
    ],
    bestTime: "January – March",
    duration: "Full day to 10-day expeditions",
    skillLevel: "Intermediate to Expert",
  },
  {
    slug: "snow-bike-rides",
    title: "Snow Bike Rides",
    season: "winter",
    enabled: true,
    shortDescription:
      "Guided snow bike rides across Gulmarg's open snowfields and winter pine corridors.",
    fullDescription:
      "Experience Gulmarg's winter landscape on a guided snow bike ride. Suitable for non-skiers, families, and adventure seekers looking to cover snowy meadows and scenic viewpoints without needing ski experience.",
    image: "/images/gulmarg-snow-bike-ride.webp",
    imageAlt:
      "Snow bike riding on winter trails in Gulmarg – Gulmarg Ski Mount Adventures",
    iconName: "Gauge",
    highlights: [
      "Guided routes through scenic snowfields",
      "No prior skiing experience required",
      "Great add-on for mixed ski and non-ski groups",
    ],
    bestTime: "December – March",
    duration: "30 mins to half-day guided tours",
    skillLevel: "All levels (guided)",
  },
  {
    slug: "heli-skiing",
    title: "Heli-Skiing",
    season: "winter",
    enabled: true,
    optionalFlag: true,
    shortDescription:
      "High-altitude helicopter-accessed powder runs for expert skiers and snowboarders.",
    fullDescription:
      "Access remote Himalayan ridges and untracked vertical drops around Gulmarg by helicopter. Operated strictly under clear weather windows with experienced mountain guides for strong off-piste riders.",
    image: null,
    iconName: "Wind",
    highlights: [
      "Untracked high-alpine Pir Panjal powder bowls",
      "Guided by seasoned mountain safety specialists",
      "Weather-dependent full-day operations",
    ],
    bestTime: "January – March",
    duration: "Full day",
    skillLevel: "Expert only",
  },
  {
    slug: "ice-skating",
    title: "Ice Skating",
    season: "winter",
    enabled: true,
    optionalFlag: true,
    shortDescription:
      "Outdoor winter ice skating in Gulmarg's crisp Himalayan mountain air.",
    fullDescription:
      "Enjoy recreational outdoor ice skating during peak winter months—a relaxed afternoon activity for families, couples, and off-slope recovery days.",
    image: null,
    iconName: "Sparkles",
    highlights: [
      "Fun off-slope winter activity for all ages",
      "Skate rentals available locally",
      "Easy to combine with a valley walk",
    ],
    bestTime: "January – February",
    duration: "1–2 hours",
    skillLevel: "Beginner friendly",
  },
  {
    slug: "snow-rides-sledging",
    title: "Snow Rides & Sledging",
    season: "winter",
    enabled: true,
    optionalFlag: true,
    shortDescription:
      "Classic wooden sledge rides and gentle snow play ideal for families and children.",
    fullDescription:
      "Traditional Kashmiri wooden sledging and guided snow trails for non-skiers, kids, and families wanting to experience Gulmarg's snow without strapping into skis.",
    image: null,
    iconName: "Snowflake",
    highlights: [
      "Safe, supervised family snow fun",
      "Great for children and non-skiing companions",
      "Available right near Gulmarg Valley",
    ],
    bestTime: "December – March",
    duration: "1–3 hours",
    skillLevel: "Everyone",
  },

  // SUMMER
  {
    slug: "trekking-and-hiking",
    title: "Trekking & Hiking",
    season: "summer",
    enabled: true,
    shortDescription:
      "Guided day hikes and multi-day alpine treks through Gulmarg meadows, ridges, and lakes.",
    fullDescription:
      "Explore Pir Panjal ridges, Alpather Lake, Khilanmarg, and pine forest trails once summer opens the high meadows. We guide day hikes and custom multi-day treks with local mountain knowledge.",
    image: null,
    iconName: "Footprints",
    highlights: [
      "Khilanmarg, Alpather Lake & Ningli Nallah routes",
      "Custom pace for solo travellers, couples, and groups",
      "Local Kashmiri mountain guides",
    ],
    bestTime: "May – October",
    duration: "Half-day to multi-day treks",
    skillLevel: "Easy to Challenging",
  },
  {
    slug: "camping",
    title: "Camping",
    season: "summer",
    enabled: true,
    shortDescription:
      "Overnight alpine camping under clear Himalayan skies with local camp support.",
    fullDescription:
      "Sleep out in high-altitude meadows surrounded by pine forests and mountain peaks. We handle tents, sleeping gear, hot camp meals, and route planning for a safe night outdoors.",
    image: null,
    iconName: "Tent",
    highlights: [
      "Quality weather-rated tents and sleeping bags",
      "Freshly prepared local camp meals",
      "Scenic meadow pitches away from crowds",
    ],
    bestTime: "May – September",
    duration: "1–3 nights",
    skillLevel: "All levels",
  },
  {
    slug: "bonfire-nights",
    title: "Bonfire Nights",
    season: "summer",
    enabled: true,
    optionalFlag: true,
    shortDescription:
      "Warm mountain evenings around a campfire with Kashmiri kahwa and stories.",
    fullDescription:
      "Unwind after a day on the trail with a safe evening bonfire at camp or lodge, complete with hot Kashmiri kahwa and mountain hospitality.",
    image: null,
    iconName: "Flame",
    highlights: [
      "Hot Kashmiri kahwa and evening snacks",
      "Ideal add-on to camping & group stays",
      "Star-gazing in clear alpine air",
    ],
    bestTime: "May – October",
    duration: "Evening",
    skillLevel: "Everyone",
  },
  {
    slug: "gulmarg-gondola",
    title: "Gulmarg Gondola",
    season: "summer",
    enabled: true,
    optionalFlag: true,
    shortDescription:
      "Scenic cable car rides up to Kongdori and Apharwat Phase 2 for sweeping Himalayan views.",
    fullDescription:
      "We help visitors coordinate Gulmarg Gondola timings, tickets, and guided walks from Phase 1 (Kongdori) and Phase 2 (Apharwat) for panoramic views across Kashmir.",
    image: "/images/gallery-gondola-ride.webp",
    imageAlt:
      "Gulmarg Gondola cable car scenic ride – Gulmarg Ski Mount Adventures",
    iconName: "CableCar",
    highlights: [
      "Phase 1 Kongdori & Phase 2 Apharwat access",
      "Guidance on best weather windows and queues",
      "Spectacular mountain photography spots",
    ],
    bestTime: "Year-round (weather permitting)",
    duration: "2–4 hours",
    skillLevel: "Everyone",
  },
  {
    slug: "horse-pony-riding",
    title: "Horse & Pony Riding",
    season: "summer",
    enabled: true,
    optionalFlag: true,
    shortDescription:
      "Guided pony and horse trails across Gulmarg's green bowls and forest paths.",
    fullDescription:
      "Explore Khilanmarg meadows, Strawberry Valley, and forest viewpoints on horseback with trusted local handlers.",
    image: null,
    iconName: "Trees",
    highlights: [
      "Scenic meadow and forest routes",
      "Great for families and relaxed sightseeing",
      "Local guides & calm mountain horses",
    ],
    bestTime: "May – October",
    duration: "1–4 hours",
    skillLevel: "Beginner friendly",
  },
  {
    slug: "atv-quad-rides",
    title: "ATV Quad Rides",
    season: "summer",
    enabled: true,
    optionalFlag: true,
    shortDescription:
      "All-terrain quad rides along designated summer mountain trails near Gulmarg.",
    fullDescription:
      "Guided off-road ATV rides through mountain tracks and valley fringes during the snow-free summer and autumn months.",
    image: null,
    iconName: "Gauge",
    highlights: [
      "Guided trail loops with safety briefing",
      "Helmets provided",
      "Exciting summer adventure option",
    ],
    bestTime: "May – October",
    duration: "30–90 mins",
    skillLevel: "Beginner friendly",
  },
  {
    slug: "mountain-cycling",
    title: "Mountain Cycling",
    season: "summer",
    enabled: true,
    optionalFlag: true,
    shortDescription:
      "Road and trail cycling loops through Gulmarg's pine forests and undulating meadow roads.",
    fullDescription:
      "Cycle the scenic Outer Circle road or venture onto forest tracks around Gulmarg with crisp mountain air and zero summer heat.",
    image: null,
    iconName: "Bike",
    highlights: [
      "Outer Circle scenic loop and forest tracks",
      "Supported rides for individuals or small groups",
      "Cool high-altitude summer climate",
    ],
    bestTime: "May – October",
    duration: "2–4 hours",
    skillLevel: "Moderate fitness",
  },
  {
    slug: "trout-fishing",
    title: "Trout Fishing",
    season: "summer",
    enabled: true,
    optionalFlag: true,
    shortDescription:
      "Permitted rainbow and brown trout angling in nearby glacial Kashmir streams.",
    fullDescription:
      "Spend a quiet day along clear Himalayan streams near Tangmarg and Ferozepur Nallah, arranged with local permits and guidance.",
    image: null,
    iconName: "Fish",
    highlights: [
      "Clear glacial streams near Tangmarg",
      "Permit coordination & local river knowledge",
      "Peaceful full-day or half-day outing",
    ],
    bestTime: "May – September",
    duration: "Half day or full day",
    skillLevel: "All levels",
  },

  // ALL-SEASON
  {
    slug: "heritage-visits",
    title: "Heritage Visits",
    season: "all-season",
    enabled: true,
    optionalFlag: true,
    shortDescription:
      "Visit St. Mary's Church, Maharani Temple, and historic sites across the Gulmarg bowl.",
    fullDescription:
      "Walk through Gulmarg's layered history—from century-old wooden churches and hilltop temples to local heritage architecture.",
    image: null,
    iconName: "Landmark",
    highlights: [
      "St. Mary's Church & Maharani Temple",
      "Local cultural context from Gulmarg residents",
      "Easy walking pace in any season",
    ],
    bestTime: "Year-round",
    duration: "1–3 hours",
    skillLevel: "Everyone",
  },
  {
    slug: "cafes-and-bakeries",
    title: "Cafes & Bakeries",
    season: "all-season",
    enabled: true,
    optionalFlag: true,
    shortDescription:
      "Local recommendations for warm Kashmiri bakeries, coffee stops, and après-ski kahwa.",
    fullDescription:
      "Warm up between runs or after a hike with fresh bread from local Tangmarg and Gulmarg bakeries, hot kahwa, and mountain cafés.",
    image: null,
    iconName: "Coffee",
    highlights: [
      "Authentic Kashmiri bakeries and saffron kahwa",
      "Slope-side coffee and warm snacks",
      "Curated local picks, not tourist traps",
    ],
    bestTime: "Year-round",
    duration: "Flexible",
    skillLevel: "Everyone",
  },
  {
    slug: "restaurants-and-dining",
    title: "Restaurants & Dining",
    season: "all-season",
    enabled: true,
    optionalFlag: true,
    shortDescription:
      "Traditional Kashmiri Wazwan, mountain comfort food, and family-friendly dining spots.",
    fullDescription:
      "Discover trusted local kitchens serving Kashmiri Wazwan, warm soups, and hearty meals tailored for hungry skiers and trekkers.",
    image: null,
    iconName: "Utensils",
    highlights: [
      "Traditional Kashmiri flavours & North Indian classics",
      "Vegetarian and family-friendly options",
      "Local recommendations near your hotel",
    ],
    bestTime: "Year-round",
    duration: "Flexible",
    skillLevel: "Everyone",
  },
  {
    slug: "scenic-spots",
    title: "Scenic Spots",
    season: "all-season",
    enabled: true,
    optionalFlag: true,
    shortDescription:
      "Guided visits to Drung Waterfall, Strawberry Valley, and panoramic Pir Panjal viewpoints.",
    fullDescription:
      "Visit Gulmarg's most photogenic spots across every season—frozen waterfalls in January, emerald meadows in July, and golden pines in October.",
    image: "/images/gallery-gulmarg-forest.webp",
    imageAlt:
      "Pine forest scenic viewpoint in Gulmarg, Kashmir – Gulmarg Ski Mount Adventures",
    iconName: "Camera",
    highlights: [
      "Drung Waterfall & Ningle Nallah",
      "Viewpoints timed for soft morning or late-afternoon light",
      "Local driver and guide options",
    ],
    bestTime: "Year-round",
    duration: "2–5 hours",
    skillLevel: "Everyone",
  },
];

export const enabledActivities = activities.filter((a) => a.enabled);
