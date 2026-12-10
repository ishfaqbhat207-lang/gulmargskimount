export type BatchAvailabilityStatus =
  | "open"
  | "limited"
  | "filling-fast"
  | "sold-out";

export interface CourseBatch {
  id: string;
  batchNumber: number;
  checkIn: string;
  checkOut: string;
  monthTag: string;
  highlight?: string;
  totalSeats: number;
  availableSeats: number;
  status: BatchAvailabilityStatus;
  priceOverride?: number | null;
  visible: boolean;
}

export interface TrainingPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  tag: string;
}

export interface TrainingVideo {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  thumbnail: string;
  thumbnailAlt: string;
  videoUrl: string;
  platform: "youtube" | "mp4" | "instagram";
}

export interface WinterCourseConfig {
  seasonLabel: string;
  sectionTitle: string;
  startDateLabel: string;
  durationLabel: string;
  pricePerPerson: number;
  currencySymbol: string;
  inclusions: string[];
  exclusions: string[];
  trainingVideos: TrainingVideo[];
}

export const defaultWinterCourseConfig: WinterCourseConfig = {
  seasonLabel: "WINTER 2026–27 SKIING COURSES",
  sectionTitle:
    "Gulmarg Ski Mount Adventures – Winter 2026–27 Skiing Courses & Batch Schedule",
  startDateLabel: "Starting from 20 December 2026",
  durationLabel: "6 Nights / 7 Days",
  pricePerPerson: 39000,
  currencySymbol: "₹",
  inclusions: [
    "6 Nights Accommodation",
    "Daily Breakfast & Dinner",
    "6 Days Professional Snow Skiing Training",
    "Complete Ski Equipment",
    "Professional Ski Instructors",
    "Training Staff and Instructor Wages",
    "Practical Skiing Sessions",
    "Safety Guidance and On-Slope Supervision",
  ],
  exclusions: [
    "Gondola tickets",
    "Transportation",
    "Lunch",
    "Personal expenses",
  ],
  trainingVideos: [
    {
      id: "vid-beginner-drills",
      title: "Beginner Snowplough & Balance Drills",
      subtitle: "Day 1–2 fundamentals on Gulmarg nursery slopes with our instructors",
      duration: "01:45",
      thumbnail: "/images/gulmarg-group-beginner-ski-lesson.webp",
      thumbnailAlt:
        "Beginner snow skiing balance drills in Gulmarg – Gulmarg Ski Mount Adventures",
      videoUrl: "https://www.instagram.com/skimount_?fqnt=N2V6eDBwNGdqNWs3",
      platform: "instagram",
    },
    {
      id: "vid-linked-turns",
      title: "Linked Turns & On-Slope Supervision",
      subtitle: "Practical skiing sessions progressing from wedge to parallel carving",
      duration: "02:15",
      thumbnail: "/images/gulmarg-private-ski-coaching.webp",
      thumbnailAlt:
        "Ski instructors supervising linked turns on snow slopes in Gulmarg",
      videoUrl: "https://www.instagram.com/skimount_?fqnt=N2V6eDBwNGdqNWs3",
      platform: "instagram",
    },
    {
      id: "vid-powder-progression",
      title: "Gulmarg Slopes & Team Action Reels",
      subtitle: "Real winter snow conditions, gear fitting, and group ski runs",
      duration: "01:30",
      thumbnail: "/images/gulmarg-ski-mount-instructors.webp",
      thumbnailAlt:
        "Gulmarg Ski Mount Adventures ski instructors team in action on snow",
      videoUrl: "https://www.instagram.com/skimount_?fqnt=N2V6eDBwNGdqNWs3",
      platform: "instagram",
    },
  ],
};

export const defaultWinterBatches: CourseBatch[] = [
  {
    id: "batch-1",
    batchNumber: 1,
    checkIn: "20 Dec 2026",
    checkOut: "26 Dec 2026",
    monthTag: "Dec 2026",
    highlight: "Season Opening · Christmas",
    totalSeats: 16,
    availableSeats: 4,
    status: "filling-fast",
    priceOverride: null,
    visible: true,
  },
  {
    id: "batch-2",
    batchNumber: 2,
    checkIn: "27 Dec 2026",
    checkOut: "02 Jan 2027",
    monthTag: "Dec 2026",
    highlight: "New Year Special",
    totalSeats: 16,
    availableSeats: 3,
    status: "filling-fast",
    priceOverride: null,
    visible: true,
  },
  {
    id: "batch-3",
    batchNumber: 3,
    checkIn: "03 Jan 2027",
    checkOut: "09 Jan 2027",
    monthTag: "Jan 2027",
    highlight: "Fresh January Powder",
    totalSeats: 16,
    availableSeats: 6,
    status: "limited",
    priceOverride: null,
    visible: true,
  },
  {
    id: "batch-4",
    batchNumber: 4,
    checkIn: "10 Jan 2027",
    checkOut: "16 Jan 2027",
    monthTag: "Jan 2027",
    highlight: "Peak Snow",
    totalSeats: 16,
    availableSeats: 7,
    status: "limited",
    priceOverride: null,
    visible: true,
  },
  {
    id: "batch-5",
    batchNumber: 5,
    checkIn: "17 Jan 2027",
    checkOut: "23 Jan 2027",
    monthTag: "Jan 2027",
    highlight: "Peak Snow",
    totalSeats: 16,
    availableSeats: 8,
    status: "open",
    priceOverride: null,
    visible: true,
  },
  {
    id: "batch-6",
    batchNumber: 6,
    checkIn: "24 Jan 2027",
    checkOut: "30 Jan 2027",
    monthTag: "Jan 2027",
    highlight: "Republic Day Week",
    totalSeats: 16,
    availableSeats: 5,
    status: "limited",
    priceOverride: null,
    visible: true,
  },
  {
    id: "batch-7",
    batchNumber: 7,
    checkIn: "31 Jan 2027",
    checkOut: "06 Feb 2027",
    monthTag: "Feb 2027",
    highlight: "Deep Powder Season",
    totalSeats: 16,
    availableSeats: 9,
    status: "open",
    priceOverride: null,
    visible: true,
  },
  {
    id: "batch-8",
    batchNumber: 8,
    checkIn: "07 Feb 2027",
    checkOut: "13 Feb 2027",
    monthTag: "Feb 2027",
    highlight: "Valentine Week",
    totalSeats: 16,
    availableSeats: 6,
    status: "limited",
    priceOverride: null,
    visible: true,
  },
  {
    id: "batch-9",
    batchNumber: 9,
    checkIn: "14 Feb 2027",
    checkOut: "20 Feb 2027",
    monthTag: "Feb 2027",
    highlight: "Prime Skiing Conditions",
    totalSeats: 16,
    availableSeats: 10,
    status: "open",
    priceOverride: null,
    visible: true,
  },
  {
    id: "batch-10",
    batchNumber: 10,
    checkIn: "21 Feb 2027",
    checkOut: "27 Feb 2027",
    monthTag: "Feb 2027",
    highlight: "Late-Feb Snowpack",
    totalSeats: 16,
    availableSeats: 11,
    status: "open",
    priceOverride: null,
    visible: true,
  },
];

export const trainingPhotos: TrainingPhoto[] = [
  {
    id: "photo-beginner-group",
    src: "/images/gulmarg-group-beginner-ski-lesson.webp",
    alt: "Group beginner snow skiing training session on Gulmarg slopes – Gulmarg Ski Mount Adventures",
    title: "Group Beginner Training",
    caption: "Morning stance, braking, and balance drills on gentle Gulmarg slopes",
    tag: "Days 1–2 · Fundamentals",
  },
  {
    id: "photo-private-coaching",
    src: "/images/gulmarg-private-ski-coaching.webp",
    alt: "Certified local ski instructor guiding skier posture in Gulmarg – Gulmarg Ski Mount Adventures",
    title: "Hands-On Slope Coaching",
    caption: "Close on-slope supervision and turn-by-turn posture feedback",
    tag: "Practical Sessions",
  },
  {
    id: "photo-instructors-team",
    src: "/images/gulmarg-ski-mount-instructors.webp",
    alt: "Gulmarg Ski Mount Adventures professional ski instructors standing on snow slopes",
    title: "Our Instructor Squad",
    caption: "National ski players & IISM-trained coaches leading every batch",
    tag: "Instructors",
  },
  {
    id: "photo-complete-gear",
    src: "/images/gulmarg-fitted-local-gear.webp",
    alt: "Complete ski equipment including skis, boots, poles, helmet and goggles in Gulmarg",
    title: "Complete Ski Equipment",
    caption: "Properly fitted skis, boots, poles, and safety gear included in every batch",
    tag: "Equipment Included",
  },
  {
    id: "photo-skiing-slopes",
    src: "/images/gulmarg-skiing-slopes.webp",
    alt: "Skiers descending scenic snow slopes in Gulmarg, Jammu and Kashmir",
    title: "Gulmarg Training Slopes",
    caption: "Wide snowfields ideal for safe progression from day one to confident runs",
    tag: "Progression Runs",
  },
  {
    id: "photo-batch-group",
    src: "/images/gulmarg-ski-mount-group.webp",
    alt: "Ski course batch participants and instructors together after training in Gulmarg",
    title: "Course Batch Memories",
    caption: "Batch participants & local guides celebrating completed 6-day ski training",
    tag: "Course Community",
  },
];
