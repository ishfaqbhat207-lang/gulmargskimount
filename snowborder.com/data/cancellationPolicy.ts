export interface RefundTier {
  id: string;
  timeframe: string;
  refund: string;
  tone: "full" | "partial" | "none";
  note: string;
}

export interface PolicyRule {
  id: string;
  title: string;
  description: string;
}

export const cancellationPolicy = {
  title: "Cancellation & Refund Policy",
  eyebrow: "BOOKING TERMS · ADVANCE PAYMENT POLICY",
  intro:
    "Please review our Cancellation & Refund Policy carefully before confirming your booking and making advance payment. Our terms reflect the standard published cancellation practices of Gulmarg skiing and adventure operators.",
  shortNotice:
    "Please review our Cancellation & Refund Policy before confirming your booking and making advance payment.",
  refundTiers: [
    {
      id: "21-plus-days",
      timeframe: "21 days or more before arrival",
      refund: "100% refund",
      tone: "full",
      note: "Full refund of advance paid when cancelled at least 21 days prior to arrival.",
    },
    {
      id: "15-to-20-days",
      timeframe: "15–20 days before arrival",
      refund: "50% refund",
      tone: "partial",
      note: "50% of the booking amount refunded for cancellations made 15 to 20 days before arrival.",
    },
    {
      id: "under-15-days",
      timeframe: "Less than 15 days before arrival",
      refund: "No refund",
      tone: "none",
      note: "Bookings cancelled fewer than 15 days before arrival are non-refundable.",
    },
    {
      id: "no-show",
      timeframe: "No-show",
      refund: "No refund",
      tone: "none",
      note: "Failure to arrive for the scheduled course or package is non-refundable.",
    },
  ] as RefundTier[],
  rules: [
    {
      id: "written-request",
      title: "Written cancellation required",
      description: "Cancellation requests must be submitted in writing.",
    },
    {
      id: "processing-timeline",
      title: "Refund processing timeline",
      description:
        "Approved refunds will be processed within 7–14 working days.",
    },
    {
      id: "company-cancellation",
      title: "Company-initiated cancellation",
      description:
        "If the company cancels the entire course and the customer does not accept an alternative date, a full refund will be provided.",
    },
    {
      id: "weather-unavoidable",
      title: "Weather & unavoidable circumstances",
      description:
        "Weather-related changes and unavoidable circumstances will be handled fairly, subject to applicable laws and recoverable third-party costs.",
    },
  ] as PolicyRule[],
} as const;
