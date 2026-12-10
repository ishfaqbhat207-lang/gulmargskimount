export type InstructorDiscipline =
  | "skiing"
  | "snowboarding"
  | "mountaineering";

export interface TeamMember {
  id: string;
  slug: string;
  name: string;
  firstName: string;
  initials: string;
  role: string;
  experienceBadge: string;
  experienceLabel: string;
  disciplines: InstructorDiscipline[];
  primaryDisciplineLabel: string;
  qualifications: string[];
  specialties: string[];
  bio: string;
  photo: string;
  photoAlt: string;
  photoPosition?: string;
  featured?: boolean;
}

export interface TeamStat {
  value: string;
  label: string;
}

export const teamStats: TeamStat[] = [
  { value: "7", label: "Dedicated Local Instructors" },
  { value: "85+ Yrs", label: "Combined Snow Coaching" },
  { value: "3", label: "National-Level Athletes" },
  { value: "IISM", label: "Trained Mountain Experts" },
];

export const teamMembers: TeamMember[] = [
  {
    id: "ishfaq-ahmad-bhat",
    slug: "ishfaq-ahmad-bhat",
    name: "Ishfaq Ahmad Bhat",
    firstName: "Ishfaq",
    initials: "IB",
    role: "Owner & Ski Instructor",
    experienceBadge: "20+ Years Experience",
    experienceLabel: "20+ years on snow",
    disciplines: ["skiing"],
    primaryDisciplineLabel: "Founder · Alpine Skiing",
    qualifications: [
      "Owner & Ski Instructor",
      "National Ski Player",
      "20+ Years Experience",
    ],
    specialties: [
      "Beginner to Advanced Skiing",
      "Private 1-on-1 Coaching",
      "Custom Gulmarg Ski Packages",
    ],
    bio: "Founder of Gulmarg Ski Mount Adventures and a National Ski Player with 20+ years on snow, guiding beginners to advanced skiers with deep local mountain expertise.",
    photo: "/images/team/ishfaq-ahmad-bhat.jpg",
    photoAlt:
      "Ishfaq Ahmad Bhat – Owner & Ski Instructor, National Ski Player at Gulmarg Ski Mount Adventures",
    photoPosition: "35% 56%",
    featured: true,
  },
  {
    id: "bilal-ahmad-bhat",
    slug: "bilal-ahmad-bhat",
    name: "Bilal Ahmad Bhat",
    firstName: "Bilal",
    initials: "BB",
    role: "Snowboard Instructor",
    experienceBadge: "20 Years Experience",
    experienceLabel: "20 years on snow",
    disciplines: ["snowboarding", "skiing"],
    primaryDisciplineLabel: "Snowboarding · National Athlete",
    qualifications: [
      "Snowboard Instructor",
      "National Ski Player",
      "20 Years Experience",
    ],
    specialties: [
      "Snowboard Fundamentals & Carving",
      "Freeride Progression",
      "Powder Balance & Technique",
    ],
    bio: "National Ski Player and veteran Snowboard Instructor with 20 years in Gulmarg, blending athletic discipline with smooth snowboard progression.",
    photo: "/images/team/bilal-ahmad-bhat.jpg",
    photoAlt:
      "Bilal Ahmad Bhat – Snowboard Instructor and National Ski Player in Gulmarg",
  },
  {
    id: "jahangir-ahmad",
    slug: "jahangir-ahmad",
    name: "Jahangir Ahmad",
    firstName: "Jahangir",
    initials: "JA",
    role: "Snowboard Instructor",
    experienceBadge: "10 Years Experience",
    experienceLabel: "10 years on snow",
    disciplines: ["snowboarding"],
    primaryDisciplineLabel: "Snowboarding",
    qualifications: ["Snowboard Instructor", "10 Years Experience"],
    specialties: [
      "First-Timer Snowboard Coaching",
      "Group & Youth Lessons",
      "Dynamic Carving Progression",
    ],
    bio: "Energetic Snowboard Instructor with 10 years on Gulmarg's slopes, making first turns fun and safety-focused for beginners and young riders.",
    photo: "/images/team/jahangir-ahmad.jpg",
    photoAlt:
      "Jahangir Ahmad – Snowboard Instructor with 10 years of experience in Gulmarg",
  },
  {
    id: "war-burhan",
    slug: "war-burhan",
    name: "War Burhan",
    firstName: "Burhan",
    initials: "WB",
    role: "Snowboard Instructor",
    experienceBadge: "20 Years Experience",
    experienceLabel: "20 years on snow",
    disciplines: ["snowboarding"],
    primaryDisciplineLabel: "Snowboarding",
    qualifications: ["Snowboard Instructor", "20 Years Experience"],
    specialties: [
      "All-Mountain Snowboarding",
      "Edge Control & Linking Turns",
      "Gulmarg Powder Riding",
    ],
    bio: "Two decades of snowboarding instruction in Gulmarg, helping riders master edge control, carving rhythm, and confident powder riding.",
    photo: "/images/team/war-burhan.jpg",
    photoAlt:
      "War Burhan – Senior Snowboard Instructor with 20 years of experience in Gulmarg",
  },
  {
    id: "shahid-ahmad-khan",
    slug: "shahid-ahmad-khan",
    name: "Shahid Ahmad Khan",
    firstName: "Shahid",
    initials: "SK",
    role: "Snowboard Instructor",
    experienceBadge: "17 Years Experience",
    experienceLabel: "17 years on snow",
    disciplines: ["snowboarding"],
    primaryDisciplineLabel: "Snowboarding",
    qualifications: ["Snowboard Instructor", "17 Years Experience"],
    specialties: [
      "Beginner Snowboard Courses",
      "Heel-to-Toe Turn Mastery",
      "Confidence & Speed Control",
    ],
    bio: "17 years of dedicated snowboard coaching, known for his patient style that turns first-timers into confident riders linking clean turns.",
    photo: "/images/team/shahid-ahmad-khan.jpg",
    photoAlt:
      "Shahid Ahmad Khan – Snowboard Instructor with 17 years of experience in Gulmarg",
  },
  {
    id: "umer-bashir",
    slug: "umer-bashir",
    name: "Umer Bashir",
    firstName: "Umer",
    initials: "UB",
    role: "Ski Instructor & Ski Mountaineer",
    experienceBadge: "National Ski Mountaineer",
    experienceLabel: "National level athlete",
    disciplines: ["skiing", "mountaineering"],
    primaryDisciplineLabel: "Skiing · Ski Mountaineering",
    qualifications: [
      "Ski Instructor",
      "National Ski Mountaineering Player",
    ],
    specialties: [
      "Alpine Ski Instruction",
      "Ski Mountaineering & Touring",
      "High-Altitude Terrain Awareness",
    ],
    bio: "Ski Instructor and National Ski Mountaineering Player combining crisp alpine technique with endurance and high-altitude route awareness.",
    photo: "/images/team/umer-bashir.jpg",
    photoAlt:
      "Umer Bashir – Ski Instructor and National Ski Mountaineering Player in Gulmarg",
  },
  {
    id: "shabir-ahmad-bhat",
    slug: "shabir-ahmad-bhat",
    name: "Shabir Ahmad Bhat",
    firstName: "Shabir",
    initials: "SB",
    role: "Former IISM Ski Instructor & Mountain Expert",
    experienceBadge: "Former IISM Instructor",
    experienceLabel: "All-season mountain expert",
    disciplines: ["skiing", "mountaineering"],
    primaryDisciplineLabel: "IISM Ski · Water Ski · Trekking",
    qualifications: [
      "Former IISM Ski Instructor",
      "Water Ski Instructor",
      "Trekking & Mountain Adventure Expert",
    ],
    specialties: [
      "Structured IISM-Standard Skiing",
      "Water Skiing Instruction",
      "Himalayan Trekking & Mountain Expeditions",
    ],
    bio: "Former IISM Ski Instructor, Water Ski Instructor, and Trekking & Mountain Adventure Expert offering formal training and year-round Himalayan guiding.",
    photo: "/images/team/shabir-ahmad-bhat.jpg",
    photoAlt:
      "Shabir Ahmad Bhat – Former IISM Ski Instructor, Water Ski Instructor and Trekking Expert",
  },
];
