"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { recordEnquirySubmission } from "@/lib/adminStore";
import { CancellationPolicyCard } from "@/components/CancellationPolicyCard";

const GUEST_COUNTS = ["1", "2", "3–5", "6–10", "10+"] as const;

const SUBJECTS = [
  "Skiing package",
  "Snowboarding package",
  "Private lessons",
  "Equipment rental",
  "Snow bike ride",
  "Trekking",
  "Camping",
  "Accommodation",
  "Transfers",
  "Custom package",
  "General enquiry",
] as const;

interface EnquiryFormProps {
  defaultSubject?: string;
  heading?: string;
}

export function EnquiryForm({
  defaultSubject = "Skiing package",
  heading = "Send an enquiry",
}: EnquiryFormProps) {
  const initialSubject = SUBJECTS.includes(
    defaultSubject as (typeof SUBJECTS)[number]
  )
    ? defaultSubject
    : "General enquiry";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState<string>("2");
  const [subject, setSubject] = useState<string>(initialSubject);
  const [travelDates, setTravelDates] = useState("");
  const [message, setMessage] = useState("");
  const [policyAccepted, setPolicyAccepted] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 7) {
      nextErrors.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (!message.trim() || message.trim().length < 5) {
      nextErrors.message = "Please add a short message about your trip.";
    }
    if (!policyAccepted) {
      nextErrors.policyAccepted =
        "Please confirm that you have reviewed our Cancellation & Refund Policy before proceeding.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const formattedText = [
      `Hi Gulmarg Ski Mount Adventures,`,
      `Name: ${fullName.trim()}`,
      `Email: ${email.trim()}`,
      `Phone/WhatsApp: ${phone.trim()}`,
      `Guests: ${guests}`,
      `Subject: ${subject}`,
      `Travel dates: ${travelDates.trim() || "Flexible"}`,
      `Message: ${message.trim()}`,
      `Cancellation & Refund Policy: Reviewed & acknowledged`,
    ].join("\n");

    // Optional Formspree background POST if configured in site.ts
    if (siteConfig.integrations.formspreeEndpoint) {
      try {
        await fetch(siteConfig.integrations.formspreeEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fullName,
            email,
            phone,
            guests,
            subject,
            travelDates,
            message,
          }),
        });
      } catch {
        // Fallback smoothly to WhatsApp below
      }
    }

    recordEnquirySubmission({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      guests,
      subject,
      travelDates: travelDates.trim() || "Flexible",
      message: message.trim(),
    });

    window.open(buildWhatsAppUrl(formattedText), "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <div className="rounded-[24px] border border-[#E5E7EB] bg-white p-6 shadow-sm sm:p-8">
      <h3 className="font-heading text-2xl font-extrabold tracking-tight text-[#111418]">
        {heading}
      </h3>
      <p className="mt-1.5 text-sm text-[#4B5563]">
        Fill in your trip details and send directly to our local WhatsApp desk.
      </p>

      {submitted && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 p-4 text-sm font-medium text-[#053D1D]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <span>Thank you! We&apos;ll reply shortly.</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="enq-name"
            className="mb-1.5 block text-sm font-semibold text-[#111418]"
          >
            Full name <span className="text-[#C94112]">*</span>
          </label>
          <input
            id="enq-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your name"
            aria-invalid={Boolean(errors.fullName)}
            className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-4 py-3 text-sm text-[#111418] focus:border-[#F2551D] focus:bg-white focus:outline-none"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs font-medium text-[#B91C1C]">
              {errors.fullName}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enq-email"
              className="mb-1.5 block text-sm font-semibold text-[#111418]"
            >
              Email <span className="text-[#C94112]">*</span>
            </label>
            <input
              id="enq-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-4 py-3 text-sm text-[#111418] focus:border-[#F2551D] focus:bg-white focus:outline-none"
            />
            {errors.email && (
              <p className="mt-1 text-xs font-medium text-[#B91C1C]">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="enq-phone"
              className="mb-1.5 block text-sm font-semibold text-[#111418]"
            >
              Phone / WhatsApp <span className="text-[#C94112]">*</span>
            </label>
            <input
              id="enq-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98..."
              aria-invalid={Boolean(errors.phone)}
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-4 py-3 text-sm text-[#111418] focus:border-[#F2551D] focus:bg-white focus:outline-none"
            />
            {errors.phone && (
              <p className="mt-1 text-xs font-medium text-[#B91C1C]">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enq-guests"
              className="mb-1.5 block text-sm font-semibold text-[#111418]"
            >
              Number of guests
            </label>
            <select
              id="enq-guests"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-4 py-3 text-sm text-[#111418] focus:border-[#F2551D] focus:bg-white focus:outline-none"
            >
              {GUEST_COUNTS.map((g) => (
                <option key={g} value={g}>
                  {g} {g === "1" ? "guest" : "guests"}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="enq-subject"
              className="mb-1.5 block text-sm font-semibold text-[#111418]"
            >
              Subject
            </label>
            <select
              id="enq-subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-4 py-3 text-sm text-[#111418] focus:border-[#F2551D] focus:bg-white focus:outline-none"
            >
              {SUBJECTS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="enq-dates"
            className="mb-1.5 block text-sm font-semibold text-[#111418]"
          >
            Travel dates
          </label>
          <input
            id="enq-dates"
            type="text"
            value={travelDates}
            onChange={(e) => setTravelDates(e.target.value)}
            placeholder="e.g., 15 Jan – 22 Jan"
            className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-4 py-3 text-sm text-[#111418] focus:border-[#F2551D] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="enq-message"
            className="mb-1.5 block text-sm font-semibold text-[#111418]"
          >
            Message <span className="text-[#C94112]">*</span>
          </label>
          <textarea
            id="enq-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us your skill level, preferred activities, or accommodation needs..."
            aria-invalid={Boolean(errors.message)}
            className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-4 py-3 text-sm text-[#111418] focus:border-[#F2551D] focus:bg-white focus:outline-none"
          />
          {errors.message && (
            <p className="mt-1 text-xs font-medium text-[#B91C1C]">
              {errors.message}
            </p>
          )}
        </div>

        <CancellationPolicyCard variant="compact" />

        <div>
          <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[#E5E7EB] bg-[#F6F7F9]/60 p-3 text-xs leading-relaxed text-[#111418]">
            <input
              id="enq-policy"
              type="checkbox"
              checked={policyAccepted}
              onChange={(e) => {
                setPolicyAccepted(e.target.checked);
                if (e.target.checked && errors.policyAccepted) {
                  setErrors((prev) => {
                    const next = { ...prev };
                    delete next.policyAccepted;
                    return next;
                  });
                }
              }}
              aria-invalid={Boolean(errors.policyAccepted)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#F2551D]"
            />
            <span>
              I have reviewed and agree to the{" "}
              <Link
                href="/cancellation-policy"
                target="_blank"
                className="font-bold text-[#C94112] underline"
              >
                Cancellation &amp; Refund Policy
              </Link>{" "}
              before confirming my booking and making advance payment.{" "}
              <span className="text-[#C94112]">*</span>
            </span>
          </label>
          {errors.policyAccepted && (
            <p className="mt-1 text-xs font-medium text-[#B91C1C]">
              {errors.policyAccepted}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="btn-lift btn-sport inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#F2551D] px-5 py-3 text-[13px] font-bold text-[#0A0A0A] hover:bg-[#D9461A]"
        >
          <span>Send Enquiry via WhatsApp</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
