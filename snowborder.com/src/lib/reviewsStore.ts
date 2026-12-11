"use client";

import { useEffect, useState } from "react";
import {
  customerReviews as baseReviews,
  type CustomerReview,
  type ReviewCategory,
} from "@/data/reviews";

const STORAGE_KEY = "gsm_customer_reviews_v1";
const REVIEWS_EVENT = "gsm:reviews-updated";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function getSubmittedReviews(): CustomerReview[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CustomerReview[]) : [];
  } catch {
    return [];
  }
}

export function getMergedReviews(): CustomerReview[] {
  const submitted = getSubmittedReviews();
  return [...submitted, ...baseReviews];
}

export interface NewReviewInput {
  name: string;
  location: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  quote: string;
  category: ReviewCategory;
  experienceLabel: string;
  travelerType: string;
  instructor?: string;
}

function makeInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "GS";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function addSubmittedReview(input: NewReviewInput): CustomerReview {
  const now = new Date();
  const dateLabel = now.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
  const dateISO = now.toISOString().slice(0, 10);

  const entry: CustomerReview = {
    id: `rev_user_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name: input.name.trim(),
    initials: makeInitials(input.name),
    location: input.location.trim(),
    rating: input.rating,
    title: input.title.trim(),
    quote: input.quote.trim(),
    category: input.category,
    experienceLabel: input.experienceLabel,
    travelerType: input.travelerType,
    instructor: input.instructor?.trim() || undefined,
    dateLabel,
    dateISO,
    verified: false,
    featured: false,
    highlightTag: "Recent Guest",
    isUserSubmitted: true,
  };

  if (isBrowser()) {
    try {
      const existing = getSubmittedReviews();
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([entry, ...existing])
      );
      window.dispatchEvent(new CustomEvent(REVIEWS_EVENT));
    } catch {
      // Ignore storage quota / private browsing errors gracefully
    }
  }

  return entry;
}

export function useLiveReviews(): CustomerReview[] {
  const [reviews, setReviews] = useState<CustomerReview[]>(baseReviews);

  useEffect(() => {
    const sync = () => setReviews(getMergedReviews());
    sync();
    window.addEventListener(REVIEWS_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(REVIEWS_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return reviews;
}
