export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    id: "ski-season",
    question: "When is the ski season in Gulmarg?",
    answer:
      "Usually December to March, with the best snow in January and February. Message us for current conditions.",
  },
  {
    id: "suitable-for-beginners",
    question: "Is Gulmarg suitable for beginners?",
    answer:
      "Yes. Our beginner courses start from zero on gentle slopes in Gulmarg Valley.",
  },
  {
    id: "bring-equipment",
    question: "Do I need to bring my own equipment?",
    answer:
      "No. We rent skis, boards, boots, poles, helmets and goggles.",
  },
  {
    id: "expert-required",
    question: "Do I need to be an expert to ski in Gulmarg?",
    answer:
      "No. We have courses for every level, from first-timers to advanced riders.",
  },
  {
    id: "accommodation-transfers",
    question: "Can you help with accommodation, transfers and other trip services?",
    answer:
      "Yes, we can arrange stays near the slopes and transfers from Srinagar.",
  },
  {
    id: "which-package",
    question: "Which package should I choose?",
    answer:
      "Use the Trip Matcher or message us on WhatsApp and we'll suggest the right one.",
  },
  {
    id: "cancellation-refund-policy",
    question: "What is your cancellation and refund policy?",
    answer:
      "Cancellations made 21 days or more before arrival receive a 100% refund; 15–20 days before arrival receive a 50% refund; less than 15 days before arrival and no-shows are non-refundable. All cancellation requests must be submitted in writing, and approved refunds are processed within 7–14 working days. If we cancel the entire course and you do not accept an alternative date, a full refund is provided. Weather-related changes and unavoidable circumstances are handled fairly, subject to applicable laws and recoverable third-party costs.",
  },
];
