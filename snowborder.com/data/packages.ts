export type PackageCategory = "beginners" | "powder" | "families" | "summer";

export interface PackageItineraryDay {
  day: string;
  title: string;
  description: string;
}

export interface SkiPackage {
  slug: string;
  title: string;
  category: PackageCategory;
  bestFor: string;
  duration: string;
  instruction: string;
  highlights: string[];
  price: number | null;
  oldPrice: number | null;
  startingPrice: string;
  popular: boolean;
  optionalFlag?: boolean;
  image?: string | null;
  imageAlt?: string;
  summary: string;
  inclusions: string[];
  exclusions: string[];
  itinerary: PackageItineraryDay[];
  faqs: { question: string; answer: string }[];
}

export const packages: SkiPackage[] = [
  {
    slug: "group-beginner-ski-snowboard",
    title: "Group Beginner Ski & Snowboard Course",
    category: "beginners",
    bestFor: "Beginners",
    duration: "7 Days & 6 Nights",
    instruction: "Group instructor",
    highlights: ["6D Ski Lessons", "Gear Included", "Gulmarg Valley"],
    price: 38500,
    oldPrice: 44000,
    startingPrice: "INR 38,500",
    popular: false,
    image: "/images/gulmarg-group-beginner-ski-lesson.webp",
    imageAlt:
      "Group beginner ski lesson in Gulmarg valley – Gulmarg Ski Mount Adventures",
    summary:
      "A complete 7-day introduction to skiing or snowboarding in Gulmarg Valley with patient local instructors, fitted gear, and steady progression.",
    inclusions: [
      "6 nights stay near Gulmarg slopes (options based on budget)",
      "Daily structured group ski or snowboard instruction",
      "Skis/board, boots, poles, helmet, and goggles rental",
      "Local slope guidance and safety orientation",
    ],
    exclusions: [
      "Flights to Srinagar (SXR) and personal travel insurance",
      "Gondola lift passes (arranged locally as required)",
      "Personal ski jacket/pants (can be arranged on request)",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Gulmarg & Gear Fitting",
        description:
          "Transfer from Srinagar Airport (optional), check in near the slopes, and meet your instructor for boot, ski/board, and helmet fitting.",
      },
      {
        day: "Day 2",
        title: "First Snow, Stance & Stopping",
        description:
          "Gentle flat-snow balance drills, walking, gliding, and mastering the snowplough or heel-edge stop.",
      },
      {
        day: "Day 3",
        title: "First Turns & Speed Control",
        description:
          "Building confidence linking left and right turns on the beginner nursery slope.",
      },
      {
        day: "Day 4",
        title: "Chairlift & Valley Runs",
        description:
          "Stepping up to longer gentle runs in Gulmarg Valley with consistent speed control.",
      },
      {
        day: "Day 5",
        title: "Parallel Progression & Edge Control",
        description:
          "Refining posture, rhythm, and smoother turn transitions with instructor feedback.",
      },
      {
        day: "Day 6",
        title: "Kongdori Introduction (Ability Permitting)",
        description:
          "Guided confidence runs on wider slopes to celebrate a week of progress.",
      },
      {
        day: "Day 7",
        title: "Morning Free Run & Departure",
        description:
          "Gear return, farewell with the team, and transfer back to Srinagar.",
      },
    ],
    faqs: [
      {
        question: "Do I need any prior ski or fitness background?",
        answer:
          "No prior ski experience is needed. Basic everyday fitness helps, and our instructors pace the week around the group.",
      },
      {
        question: "Can I choose snowboarding instead of skiing?",
        answer:
          "Yes! Let us know when booking so we assign a dedicated snowboard coach and fit your board stance.",
      },
    ],
  },
  {
    slug: "private-ski-snowboard",
    title: "Private Ski & Snowboard Coaching",
    category: "beginners",
    bestFor: "All levels",
    duration: "5 or 7 Days",
    instruction: "Private instructor",
    highlights: ["1-on-1 Instructor", "Flexible Timing", "All Levels"],
    price: 49500,
    oldPrice: 55000,
    startingPrice: "INR 49,500",
    popular: true,
    image: "/images/gulmarg-private-ski-coaching.webp",
    imageAlt:
      "Private one-to-one ski and snowboard coaching in Gulmarg – Gulmarg Ski Mount Adventures",
    summary:
      "Dedicated 1-on-1 coaching tailored completely to your goals, pace, and schedule—ideal for rapid beginner progress or intermediate technique breakthroughs.",
    inclusions: [
      "Dedicated personal ski or snowboard instructor",
      "Custom 5-day or 7-day schedule around your timing",
      "Fitted ski or snowboard equipment package",
      "Optional accommodation & Srinagar transfer coordination",
    ],
    exclusions: [
      "Flights and personal medical/winter travel insurance",
      "Gondola & chairlift tickets",
      "Meals not specified in chosen hotel plan",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival, Assessment & Gear Setup",
        description:
          "Meet your private coach, dial in boot and binding setup, and plan your week around your current level.",
      },
      {
        day: "Days 2–3",
        title: "Focused Technique & Terrain Progression",
        description:
          "Accelerated 1-on-1 drills targeting turn shape, balance, carving, or powder readiness without waiting on a group.",
      },
      {
        day: "Days 4–6",
        title: "Kongdori & Mary's Shoulder Exploration",
        description:
          "Apply your skills on varied gradients and snow conditions with continuous video/real-time feedback.",
      },
      {
        day: "Final Day",
        title: "Consolidation Run & Departure",
        description:
          "Wrap up with key takeaways for your next ski trip and depart for Srinagar.",
      },
    ],
    faqs: [
      {
        question: "Can two friends or a couple share a private instructor?",
        answer:
          "Yes, if you are at a similar ability level, private coaching can be arranged for 1–2 guests together.",
      },
      {
        question: "Is 5 days or 7 days better?",
        answer:
          "First-timers progress noticeably faster over 7 days, while returning intermediates get huge value from either 5 or 7 days.",
      },
    ],
  },
  {
    slug: "family-ski-snowboard",
    title: "Family Ski & Snowboard Holiday",
    category: "families",
    bestFor: "Families & non-skiers",
    duration: "7 Days & 6 Nights",
    instruction: "Family instructor",
    highlights: ["Kids & Adults", "Snow Activities", "Slope-side Stay"],
    price: 42000,
    oldPrice: 48000,
    startingPrice: "INR 42,000",
    popular: false,
    image: "/images/gulmarg-family-ski-holiday.webp",
    imageAlt:
      "Family in ski helmets and goggles smiling together in fresh snowfall in Gulmarg – Gulmarg Ski Mount Adventures",
    summary:
      "Designed for families travelling together—combining gentle ski lessons for kids and adults with snow bikes, sledging, Gondola rides, and warm slope-side stays.",
    inclusions: [
      "Family-friendly hotel stay close to Gulmarg Valley",
      "Patient family ski/snowboard instructor",
      "Kids and adult equipment sizing & helmets",
      "Flexible mix of ski sessions and non-ski snow fun",
    ],
    exclusions: [
      "Flights to Srinagar and travel insurance",
      "Gondola tickets & optional snow-bike/sledging fees",
      "Lunches and personal expenses",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Warm Welcome & Slope-Side Check-In",
        description:
          "Smooth arrival from Srinagar, warm rooms, and relaxed gear fitting for adults and children.",
      },
      {
        day: "Days 2–3",
        title: "Morning Ski Sessions & Afternoon Snow Play",
        description:
          "Kid-friendly ski games and beginner turns in the morning, with optional snow rides or sledging after lunch.",
      },
      {
        day: "Day 4",
        title: "Gulmarg Gondola Family Excursion",
        description:
          "Ride up to Kongdori for panoramic views, snow photos, and hot chocolate or Kashmiri kahwa.",
      },
      {
        day: "Days 5–6",
        title: "Family Valley Runs & Local Sightseeing",
        description:
          "Ski together on gentle valley slopes and enjoy optional snow bike rides or local village walks.",
      },
      {
        day: "Day 7",
        title: "Departure to Srinagar",
        description:
          "Unhurried breakfast and private transfer back to Srinagar Airport.",
      },
    ],
    faqs: [
      {
        question: "What if some family members don't want to ski?",
        answer:
          "That is completely fine—we plan Gondola sightseeing, snow bike rides, and cosy valley experiences for non-skiers.",
      },
      {
        question: "What age can children start skiing?",
        answer:
          "Children from around 5–6 years old usually enjoy private or family-paced snow introductions.",
      },
    ],
  },
  {
    slug: "powder-week",
    title: "Gulmarg Powder Week",
    category: "powder",
    bestFor: "Intermediate & advanced",
    duration: "7 Days & 6 Nights",
    instruction: "Local guide",
    highlights: ["6D Powder Guiding", "Apharwat Ridge", "Small Groups"],
    price: 54000,
    oldPrice: 60000,
    startingPrice: "INR 54,000",
    popular: false,
    image: "/images/gulmarg-powder-week.webp",
    imageAlt:
      "Deep powder skiing week in Gulmarg – Gulmarg Ski Mount Adventures",
    summary:
      "Seven days chasing fresh Himalayan powder across Kongdori trees, Mary's Shoulder, and Apharwat bowls with local mountain guides who know where the best snow holds.",
    inclusions: [
      "6 nights accommodation in Gulmarg",
      "Full-time local mountain guide for powder routing",
      "Daily weather, avalanche & snowpack briefings",
      "All-mountain / powder equipment option on request",
    ],
    exclusions: [
      "Gondola Phase 1 & Phase 2 daily lift passes",
      "Avalanche safety kit rental (transceiver/shovel/probe—required for off-piste)",
      "Flights and winter sports insurance",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival, Gear Check & Safety Brief",
        description:
          "Check into your Gulmarg hotel, verify wide-waist skis/board setup, and review avalanche transceiver basics.",
      },
      {
        day: "Day 2",
        title: "Kongdori Warm-Up & Tree Lines",
        description:
          "Dial in your snow legs through Kongdori glades and wind-sheltered powder pockets.",
      },
      {
        day: "Days 3–5",
        title: "Apharwat Ridge & Mary's Shoulder Bowls",
        description:
          "Chase fresh lines from Phase 2 down steep bowls and long valley exits depending on daily stability.",
      },
      {
        day: "Day 6",
        title: "Best-Aspect Powder Hunt",
        description:
          "Target cold north-facing aspects and hidden local stashes.",
      },
      {
        day: "Day 7",
        title: "Morning Laps & Return to Srinagar",
        description:
          "Final morning run (time permitting) and airport transfer.",
      },
    ],
    faqs: [
      {
        question: "What ability level is required for Powder Week?",
        answer:
          "You should be comfortable linking controlled turns on red/black runs and managing variable off-piste snow.",
      },
    ],
  },
  {
    slug: "backcountry-expedition",
    title: "Backcountry Ski Expedition",
    category: "powder",
    bestFor: "Advanced & expert",
    duration: "10 Days & 9 Nights",
    instruction: "Mountain guide",
    highlights: ["9N Stay", "Mountain Guide", "Pir Panjal Bowls"],
    price: 82000,
    oldPrice: 90000,
    startingPrice: "INR 82,000",
    popular: false,
    image: "/images/gulmarg-backcountry-expedition.webp",
    imageAlt:
      "Backcountry ski touring expedition in Gulmarg Himalayas – Gulmarg Ski Mount Adventures",
    summary:
      "A 10-day ski touring and high-alpine freeride expedition exploring Gulmarg's deeper ridges, remote couloirs, and uncrowded Pir Panjal lines.",
    inclusions: [
      "9 nights local Gulmarg accommodation",
      "Senior local mountain guide throughout",
      "Daily snowpack assessment & custom touring plan",
      "Airport & local Tangmarg 4x4 coordination",
    ],
    exclusions: [
      "Gondola lift passes & touring/safety equipment",
      "High-altitude rescue / winter sports insurance (mandatory)",
      "Flights and personal expenses",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival & Expedition Briefing",
        description:
          "Srinagar pickup, equipment/skin inspection, and companion-rescue refresher.",
      },
      {
        day: "Days 2–3",
        title: "Lift-Accessed Off-Piste & Acclimatisation",
        description:
          "Warm up on Apharwat bowls and assess group pacing and snow stability.",
      },
      {
        day: "Days 4–8",
        title: "Skin-Up Tours & Remote Ridges",
        description:
          "Multi-hour ski tours into quieter Pir Panjal bowls, long vertical descents, and ridge traverses.",
      },
      {
        day: "Day 9",
        title: "Reserve Weather / Summit Push Day",
        description:
          "Flexible day reserved for the best weather window of the expedition.",
      },
      {
        day: "Day 10",
        title: "Departure",
        description: "Private transfer to Srinagar Airport.",
      },
    ],
    faqs: [
      {
        question: "Do I need touring bindings and skins?",
        answer:
          "Yes, touring bindings, climbing skins, and avalanche safety gear (beacon, shovel, probe) are essential. Tell us what you need to rent ahead of arrival.",
      },
    ],
  },
  {
    slug: "full-day-heli-skiing",
    title: "Full-Day Heli-Skiing",
    category: "powder",
    bestFor: "Expert riders",
    duration: "Full Day",
    instruction: "Heli guide",
    highlights: ["Expert Riders", "Heli Drops", "High-Alpine Bowls"],
    price: 95000,
    oldPrice: null,
    startingPrice: "INR 95,000",
    popular: false,
    optionalFlag: true,
    image: "/images/gulmarg-full-day-heli-skiing.webp",
    imageAlt:
      "Red helicopter dropping skiers onto untracked powder snow in the Gulmarg mountains – Gulmarg Ski Mount Adventures",
    summary:
      "Single-day helicopter-assisted powder skiing across untracked high-alpine peaks surrounding Gulmarg for experienced off-piste skiers and snowboarders.",
    inclusions: [
      "Dedicated heli-ski mountain guide",
      "Pre-flight safety and helicopter loading briefing",
      "Custom weather-window scheduling",
    ],
    exclusions: [
      "Personal ski/board gear and avalanche pack",
      "Mandatory off-piste rescue insurance",
      "Accommodation (available as add-on)",
    ],
    itinerary: [
      {
        day: "Morning",
        title: "Weather Check & Safety Briefing",
        description:
          "Early morning snowpack review, beacon check, and helicopter safety orientation.",
      },
      {
        day: "Midday",
        title: "High-Alpine Drops & Powder Descents",
        description:
          "Multiple guided vertical runs across untouched Pir Panjal alpine bowls.",
      },
      {
        day: "Afternoon",
        title: "Return to Base & Debrief",
        description:
          "Touch down back in Gulmarg with hot drinks and ride debrief.",
      },
    ],
    faqs: [
      {
        question: "What happens if weather grounds flights?",
        answer:
          "Mountain flying depends strictly on visibility and wind. We coordinate backup lift-accessed guided powder runs or rescheduling options.",
      },
    ],
  },

  // SUMMER PACKAGES (Horse Riding, ATV Quad, Trekking, Camping, Gondola, Trout Fishing)
  {
    slug: "summer-trekking-and-camping",
    title: "Himalayan Trekking & Meadow Camping",
    category: "summer",
    bestFor: "Trekkers & nature lovers",
    duration: "3 Days & 2 Nights",
    instruction: "Mountain trek guide",
    highlights: ["Khilanmarg & Alpather", "Bonfire Nights", "Camp Meals"],
    price: 9500,
    oldPrice: 11500,
    startingPrice: "INR 9,500",
    popular: false,
    image: "/images/gulmarg-ski-mount-instructors.webp",
    imageAlt:
      "Summer alpine trekking and mountain ridge views in Gulmarg – Gulmarg Ski Mount Adventures",
    summary:
      "Guided summer treks across Gulmarg's alpine meadows, Khilanmarg, and Alpather Lake combined with overnight tented camping and evening bonfires.",
    inclusions: [
      "Local Kashmiri trekking guide & camp support",
      "Weather-rated tents, sleeping mats, and sleeping bags",
      "Hot camp meals, evening bonfire, and Kashmiri kahwa",
    ],
    exclusions: [
      "Personal trekking boots and rainwear",
      "Gondola tickets if used for Phase 1 ascent",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Gulmarg Meadow Walk & Base Camp",
        description:
          "Set out through pine forests to scenic alpine meadows, pitch camp, and enjoy an evening bonfire under clear skies.",
      },
      {
        day: "Day 2",
        title: "Khilanmarg & Alpather Lake Day Hike",
        description:
          "Ascend toward Khilanmarg ridge and high-altitude Alpather Lake with panoramic Pir Panjal views.",
      },
      {
        day: "Day 3",
        title: "Forest Descent & Return",
        description:
          "Leisurely morning breakfast in camp and gentle trail descent back to Gulmarg.",
      },
    ],
    faqs: [
      {
        question: "What is the best time for trekking and camping in Gulmarg?",
        answer:
          "May through October offers clear trails, green alpine meadows, and pleasant daytime hiking weather.",
      },
    ],
  },
  {
    slug: "summer-gondola-and-horse-riding",
    title: "Gulmarg Gondola & Horse Riding Explorer",
    category: "summer",
    bestFor: "Families & sightseeing",
    duration: "Full Day / 2D",
    instruction: "Local trip host",
    highlights: ["Horse & Pony Trails", "Gondola Phase 1 & 2", "Scenic Spots"],
    price: 4500,
    oldPrice: null,
    startingPrice: "INR 4,500",
    popular: false,
    image: "/images/gallery-gondola-ride.webp",
    imageAlt:
      "Gulmarg Gondola and summer valley exploration in Kashmir – Gulmarg Ski Mount Adventures",
    summary:
      "Discover Gulmarg's green bowl, Strawberry Valley, and Khilanmarg viewpoints on guided horse & pony trails paired with Gulmarg Gondola sightseeing.",
    inclusions: [
      "Guided horse/pony ride with trusted local handlers",
      "Gondola timing coordination & local sightseeing",
      "Visits to heritage landmarks and valley cafes",
    ],
    exclusions: [
      "Gondola official ticket fees",
      "Personal meals and shopping",
    ],
    itinerary: [
      {
        day: "Morning",
        title: "Gulmarg Gondola Ride to Kongdori & Apharwat",
        description:
          "Beat the midday rush with guided cable-car coordination and ridge viewpoints.",
      },
      {
        day: "Afternoon",
        title: "Horse & Pony Ride Across Green Meadows",
        description:
          "Ride through pine trails, Strawberry Valley, and historic St. Mary's Church meadows.",
      },
    ],
    faqs: [
      {
        question: "Is horse riding suitable for first-timers and kids?",
        answer:
          "Yes, local handlers walk alongside gentle mountain horses, making it safe for families and beginners.",
      },
    ],
  },
  {
    slug: "summer-atv-quad-and-cycling",
    title: "ATV Quad Rides & Mountain Cycling",
    category: "summer",
    bestFor: "Adventure seekers",
    duration: "Half or Full Day",
    instruction: "Trail guide",
    highlights: ["ATV Quad Trails", "Outer Circle Ride", "Helmets Included"],
    price: 3800,
    oldPrice: 4500,
    startingPrice: "INR 3,800",
    popular: false,
    optionalFlag: true,
    image: "/images/gulmarg-atv-quad-and-cycling.webp",
    imageAlt:
      "ATV quad riders and mountain cyclists riding green meadow trails beneath snow-capped Gulmarg peaks – Gulmarg Ski Mount Adventures",
    summary:
      "Action-packed summer trail package combining off-road ATV quad rides around Gulmarg's valley fringes with guided mountain cycling loops through deodar forests.",
    inclusions: [
      "Guided ATV quad ride session with helmet & safety brief",
      "Mountain cycling loop with local trail guide",
      "Refreshment stop at a local Gulmarg bakery",
    ],
    exclusions: [
      "Hotel accommodation (available as add-on)",
      "Personal sports insurance",
    ],
    itinerary: [
      {
        day: "Morning",
        title: "ATV Quad Trail Loop",
        description:
          "Safety briefing followed by guided off-road ATV riding along designated summer trails.",
      },
      {
        day: "Afternoon",
        title: "Outer Circle Forest Cycling",
        description:
          "Scenic cycling route past towering pine trees, meadows, and valley viewpoints.",
      },
    ],
    faqs: [
      {
        question: "Do I need prior ATV experience?",
        answer:
          "No prior ATV experience is required—guides demonstrate controls and lead at a comfortable trail pace.",
      },
    ],
  },
  {
    slug: "summer-trout-fishing-and-bonfire",
    title: "Trout Fishing & Bonfire Retreat",
    category: "summer",
    bestFor: "Couples & slow travellers",
    duration: "2 Days & 1 Night",
    instruction: "Local river guide",
    highlights: ["Glacial Streams", "Permits Arranged", "Bonfire & Kahwa"],
    price: 7500,
    oldPrice: null,
    startingPrice: "INR 7,500",
    popular: false,
    optionalFlag: true,
    image: "/images/gulmarg-trout-fishing-bonfire.webp",
    imageAlt:
      "Trout fishing by a glacial stream with a warm riverside bonfire and alpine cabin in Kashmir – Gulmarg Ski Mount Adventures",
    summary:
      "Spend a peaceful summer weekend trout fishing in crystal-clear glacial streams near Tangmarg, followed by Drung Waterfall sightseeing and a warm evening bonfire.",
    inclusions: [
      "Angling permit coordination & local stream guide",
      "Evening bonfire with Kashmiri kahwa",
      "Drung Waterfall & nearby village visit",
    ],
    exclusions: [
      "Personal fishing tackle (rental available on request)",
      "Srinagar airport transfers (optional add-on)",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Stream Angling & Evening Bonfire",
        description:
          "Morning and afternoon trout fishing along Tangmarg glacial waters, followed by a relaxed evening bonfire.",
      },
      {
        day: "Day 2",
        title: "Drung Waterfall & Heritage Walk",
        description:
          "Morning visit to Drung Waterfall, local bakeries, and scenic mountain viewpoints.",
      },
    ],
    faqs: [
      {
        question: "Are fishing permits included?",
        answer:
          "Yes, we coordinate the required local Jammu & Kashmir angling permits ahead of your arrival.",
      },
    ],
  },
];
