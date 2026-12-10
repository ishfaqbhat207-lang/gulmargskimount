"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  Download,
  ExternalLink,
  Pencil,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Trash2,
  Upload,
  Video,
} from "lucide-react";
import {
  defaultWinterBatches,
  type BatchAvailabilityStatus,
  type CourseBatch,
  type TrainingVideo,
} from "@/data/winterCourses";
import {
  addCustomWinterBatch,
  deleteCustomWinterBatch,
  formatINR,
  getCustomWinterBatches,
  importWinterBatchesPayload,
  inferBatchStatus,
  resetWinterBatches,
  resetWinterCourseConfig,
  saveWinterBatchOverride,
  saveWinterCourseConfig,
  useLiveWinterBatches,
  useLiveWinterCourseConfig,
} from "@/lib/adminStore";

const STATUS_LABELS: Record<BatchAvailabilityStatus, string> = {
  open: "Open",
  limited: "Limited Slots",
  "filling-fast": "Filling Fast",
  "sold-out": "Sold Out",
};

const STATUS_PILL: Record<BatchAvailabilityStatus, string> = {
  open: "bg-emerald-50 text-emerald-700 border-emerald-200",
  limited: "bg-amber-50 text-amber-800 border-amber-200",
  "filling-fast": "bg-[#F2551D]/15 text-[#C94112] border-[#F2551D]/30",
  "sold-out": "bg-gray-100 text-gray-600 border-gray-200",
};

const DEFAULT_BATCH_IDS = new Set(defaultWinterBatches.map((b) => b.id));

interface WinterBatchesAdminTabProps {
  onToast: (message: string) => void;
}

export function WinterBatchesAdminTab({ onToast }: WinterBatchesAdminTabProps) {
  const batches = useLiveWinterBatches();
  const config = useLiveWinterCourseConfig();

  const [statusFilter, setStatusFilter] = useState<
    "all" | BatchAvailabilityStatus
  >("all");
  const [editingBatch, setEditingBatch] = useState<CourseBatch | null>(null);
  const [addingBatch, setAddingBatch] = useState(false);
  const [showCourseSettings, setShowCourseSettings] = useState(false);
  const [customIds, setCustomIds] = useState<Set<string>>(new Set());
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Course settings editor state
  const [priceInput, setPriceInput] = useState(String(config.pricePerPerson));
  const [durationInput, setDurationInput] = useState(config.durationLabel);
  const [startDateInput, setStartDateInput] = useState(config.startDateLabel);
  const [inclusionsText, setInclusionsText] = useState(
    config.inclusions.join("\n")
  );
  const [exclusionsText, setExclusionsText] = useState(
    config.exclusions.join("\n")
  );
  const [videosDraft, setVideosDraft] = useState<TrainingVideo[]>(
    config.trainingVideos
  );

  useEffect(() => {
    setPriceInput(String(config.pricePerPerson));
    setDurationInput(config.durationLabel);
    setStartDateInput(config.startDateLabel);
    setInclusionsText(config.inclusions.join("\n"));
    setExclusionsText(config.exclusions.join("\n"));
    setVideosDraft(config.trainingVideos);
  }, [config]);

  useEffect(() => {
    const syncCustom = () =>
      setCustomIds(new Set(getCustomWinterBatches().map((b) => b.id)));
    syncCustom();
    window.addEventListener("gsm:admin-updated", syncCustom);
    window.addEventListener("storage", syncCustom);
    return () => {
      window.removeEventListener("gsm:admin-updated", syncCustom);
      window.removeEventListener("storage", syncCustom);
    };
  }, []);

  const filteredBatches = useMemo(() => {
    return batches.filter(
      (b) => statusFilter === "all" || b.status === statusFilter
    );
  }, [batches, statusFilter]);

  const visibleCount = batches.filter((b) => b.visible).length;
  const openSeatsTotal = batches.reduce(
    (sum, b) =>
      b.visible && b.status !== "sold-out"
        ? sum + Math.max(0, b.availableSeats)
        : sum,
    0
  );
  const soldOutCount = batches.filter(
    (b) => b.status === "sold-out" || b.availableSeats <= 0
  ).length;

  const nextBatchNumber = useMemo(() => {
    if (batches.length === 0) return 1;
    return Math.max(...batches.map((b) => b.batchNumber)) + 1;
  }, [batches]);

  const adjustSeats = (batch: CourseBatch, delta: number) => {
    const nextSeats = Math.max(
      0,
      Math.min(batch.totalSeats, batch.availableSeats + delta)
    );
    const nextStatus = inferBatchStatus(nextSeats, batch.totalSeats);
    saveWinterBatchOverride(batch.id, {
      availableSeats: nextSeats,
      status: nextStatus,
    });
    onToast(
      `Batch ${batch.batchNumber}: ${nextSeats}/${batch.totalSeats} seats (${STATUS_LABELS[nextStatus]})`
    );
  };

  const handleExportBatches = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      config,
      batches,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "gulmarg-winter-2026-27-batches.json";
    a.click();
    URL.revokeObjectURL(url);
    onToast("Exported gulmarg-winter-2026-27-batches.json");
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const ok = importWinterBatchesPayload(
          Array.isArray(parsed) ? { batches: parsed } : parsed
        );
        if (ok) {
          onToast("Imported batch schedule successfully.");
        } else {
          onToast("Invalid JSON format for batch schedule.");
        }
      } catch {
        onToast("Could not read JSON file.");
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    };
    reader.readAsText(file);
  };

  const handleSaveCourseSettings = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedPrice = Math.round(Number(priceInput));
    const inclusions = inclusionsText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const exclusions = exclusionsText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    saveWinterCourseConfig({
      pricePerPerson:
        !Number.isNaN(parsedPrice) && parsedPrice > 0
          ? parsedPrice
          : config.pricePerPerson,
      durationLabel: durationInput.trim() || config.durationLabel,
      startDateLabel: startDateInput.trim() || config.startDateLabel,
      inclusions: inclusions.length > 0 ? inclusions : config.inclusions,
      exclusions: exclusions.length > 0 ? exclusions : config.exclusions,
      trainingVideos: videosDraft.filter((v) => v.title.trim()),
    });
    onToast("Saved Winter 2026–27 course settings & training videos.");
    setShowCourseSettings(false);
  };

  return (
    <div className="space-y-5">
      {/* KPI Summary Cards */}
      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4">
          <p className="font-mono-label text-[10px] uppercase tracking-wider text-[#4B5563]">
            Active Batches
          </p>
          <p className="font-heading mt-1 text-2xl font-extrabold text-[#111418]">
            {visibleCount}{" "}
            <span className="text-xs font-medium text-[#6B7280]">
              / {batches.length} total
            </span>
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4">
          <p className="font-mono-label text-[10px] uppercase tracking-wider text-[#4B5563]">
            Available Seats
          </p>
          <p className="font-heading mt-1 text-2xl font-extrabold text-emerald-700">
            {openSeatsTotal}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4">
          <p className="font-mono-label text-[10px] uppercase tracking-wider text-[#4B5563]">
            Package Price
          </p>
          <p className="font-heading mt-1 text-2xl font-extrabold text-[#C94112]">
            ₹{formatINR(config.pricePerPerson)}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4">
          <p className="font-mono-label text-[10px] uppercase tracking-wider text-[#4B5563]">
            Sold Out Batches
          </p>
          <p className="font-heading mt-1 text-2xl font-extrabold text-[#111418]">
            {soldOutCount}
          </p>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-4 xl:flex-row xl:items-center">
        <div className="flex flex-wrap items-center gap-1.5">
          {(["all", "open", "limited", "filling-fast", "sold-out"] as const).map(
            (st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  statusFilter === st
                    ? "bg-[#0A0A0A] text-white"
                    : "bg-[#F6F7F9] text-[#4B5563] hover:text-[#111418]"
                }`}
              >
                {st === "all" ? "All Batches" : STATUS_LABELS[st]}
              </button>
            )
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setAddingBatch(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#F2551D] px-3.5 py-2 text-xs font-bold text-[#0A0A0A] hover:bg-[#D9461A]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add New Batch</span>
          </button>

          <button
            type="button"
            onClick={() => setShowCourseSettings((s) => !s)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold ${
              showCourseSettings
                ? "border-[#0A0A0A] bg-[#0A0A0A] text-white"
                : "border-[#E5E7EB] bg-white text-[#111418] hover:border-[#111418]"
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Price, Inclusions &amp; Videos</span>
          </button>

          <button
            type="button"
            onClick={handleExportBatches}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] px-3 py-2 text-xs font-semibold text-[#4B5563] hover:border-[#111418] hover:text-[#111418]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Export JSON</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] px-3 py-2 text-xs font-semibold text-[#4B5563] hover:border-[#111418] hover:text-[#111418]"
          >
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Import JSON</span>
          </button>

          <button
            type="button"
            onClick={() => {
              resetWinterBatches();
              onToast("Winter 2026–27 batches reset to default schedule.");
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] px-3 py-2 text-xs font-semibold text-[#4B5563] hover:border-red-300 hover:text-red-700"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Batches</span>
          </button>

          <Link
            href="/winter-courses"
            className="inline-flex items-center gap-1 rounded-lg bg-[#F6F7F9] px-3 py-2 text-xs font-semibold text-[#C94112] hover:bg-[#F2551D]/15"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Preview Page</span>
          </Link>
        </div>
      </div>

      {/* Course Settings & Training Videos Panel */}
      {showCourseSettings && (
        <form
          onSubmit={handleSaveCourseSettings}
          className="rounded-2xl border border-[#F2551D]/40 bg-white p-6 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] pb-4">
            <div>
              <h2 className="font-heading text-lg font-extrabold text-[#111418]">
                Course Tariff, Inclusions, Exclusions &amp; Training Videos
              </h2>
              <p className="text-xs text-[#4B5563]">
                Changes update the live Winter 2026–27 section immediately.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                resetWinterCourseConfig();
                onToast("Course settings reset to default values.");
              }}
              className="text-xs font-semibold text-[#4B5563] hover:text-red-700"
            >
              Reset Settings
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#111418]">
                Default Price per Person (INR)
              </label>
              <input
                type="number"
                min={1000}
                value={priceInput}
                onChange={(e) => setPriceInput(e.target.value)}
                className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm font-semibold focus:border-[#F2551D] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#111418]">
                Course Duration Label
              </label>
              <input
                type="text"
                value={durationInput}
                onChange={(e) => setDurationInput(e.target.value)}
                className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm focus:border-[#F2551D] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#111418]">
                Start Date Banner Text
              </label>
              <input
                type="text"
                value={startDateInput}
                onChange={(e) => setStartDateInput(e.target.value)}
                className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm focus:border-[#F2551D] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#111418]">
                Package Includes (one per line)
              </label>
              <textarea
                rows={6}
                value={inclusionsText}
                onChange={(e) => setInclusionsText(e.target.value)}
                className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-xs leading-relaxed focus:border-[#F2551D] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#111418]">
                Exclusions (one per line)
              </label>
              <textarea
                rows={6}
                value={exclusionsText}
                onChange={(e) => setExclusionsText(e.target.value)}
                className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-xs leading-relaxed focus:border-[#F2551D] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Training Videos Editor */}
          <div className="mt-6 border-t border-[#E5E7EB] pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Video className="h-4 w-4 text-[#C94112]" aria-hidden="true" />
                <h3 className="font-heading text-sm font-bold text-[#111418]">
                  Skiing Training Videos (Paste YouTube, MP4, or Instagram Reel URLs)
                </h3>
              </div>
              <button
                type="button"
                onClick={() =>
                  setVideosDraft((prev) => [
                    ...prev,
                    {
                      id: `vid_${Date.now()}`,
                      title: "New Skiing Training Session",
                      subtitle: "Live on-slope ski coaching in Gulmarg",
                      duration: "01:30",
                      thumbnail: "/images/gulmarg-skiing-slopes.webp",
                      thumbnailAlt: "Skiing training video in Gulmarg",
                      videoUrl: "",
                      platform: "youtube",
                    },
                  ])
                }
                className="inline-flex items-center gap-1 rounded-lg bg-[#0A0A0A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#F2551D] hover:text-[#0A0A0A]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add Video</span>
              </button>
            </div>

            <div className="mt-3 space-y-3">
              {videosDraft.map((vid, index) => (
                <div
                  key={vid.id}
                  className="grid grid-cols-1 gap-3 rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] p-3.5 md:grid-cols-12"
                >
                  <div className="md:col-span-3">
                    <label className="mb-1 block text-[11px] font-semibold text-[#4B5563]">
                      Video Title
                    </label>
                    <input
                      type="text"
                      value={vid.title}
                      onChange={(e) => {
                        const next = [...videosDraft];
                        next[index] = { ...vid, title: e.target.value };
                        setVideosDraft(next);
                      }}
                      className="w-full rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div className="md:col-span-5">
                    <label className="mb-1 block text-[11px] font-semibold text-[#4B5563]">
                      Video URL (YouTube / .mp4 / Instagram)
                    </label>
                    <input
                      type="url"
                      value={vid.videoUrl}
                      placeholder="https://www.youtube.com/watch?v=... or .mp4"
                      onChange={(e) => {
                        const url = e.target.value;
                        const platform =
                          url.includes("youtu")
                            ? "youtube"
                            : /\.(mp4|webm|ogg)/i.test(url)
                            ? "mp4"
                            : "instagram";
                        const next = [...videosDraft];
                        next[index] = { ...vid, videoUrl: url, platform };
                        setVideosDraft(next);
                      }}
                      className="w-full rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="mb-1 block text-[11px] font-semibold text-[#4B5563]">
                      Duration
                    </label>
                    <input
                      type="text"
                      value={vid.duration}
                      onChange={(e) => {
                        const next = [...videosDraft];
                        next[index] = { ...vid, duration: e.target.value };
                        setVideosDraft(next);
                      }}
                      className="w-full rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div className="flex items-end justify-end md:col-span-2">
                    <button
                      type="button"
                      onClick={() =>
                        setVideosDraft((prev) =>
                          prev.filter((item) => item.id !== vid.id)
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowCourseSettings(false)}
              className="rounded-xl border border-[#E5E7EB] px-4 py-2 text-xs font-semibold text-[#4B5563]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#F2551D] px-5 py-2 text-xs font-bold text-[#0A0A0A] hover:bg-[#D9461A]"
            >
              Save Course Settings
            </button>
          </div>
        </form>
      )}

      {/* Interactive Batch Schedule Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] bg-[#F6F7F9]/70 px-5 py-3.5">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-[#C94112]" aria-hidden="true" />
            <h2 className="font-heading text-sm font-extrabold text-[#111418]">
              Winter 2026–27 Batch Schedule — Quick Availability Manager
            </h2>
          </div>
          <p className="text-xs text-[#4B5563]">
            Use <strong>− / +</strong> to update seats instantly, or click{" "}
            <strong>Edit</strong> for dates &amp; custom pricing.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E5E7EB] bg-white text-[11px] uppercase tracking-wider text-[#4B5563]">
                <th className="px-4 py-3 font-semibold">Batch</th>
                <th className="px-4 py-3 font-semibold">Check-in</th>
                <th className="px-4 py-3 font-semibold">Check-out</th>
                <th className="px-4 py-3 font-semibold">Price</th>
                <th className="px-4 py-3 font-semibold">Seats Left</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Visible</th>
                <th className="px-4 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {filteredBatches.map((batch) => {
                const isCustom =
                  customIds.has(batch.id) || !DEFAULT_BATCH_IDS.has(batch.id);
                const price =
                  typeof batch.priceOverride === "number" &&
                  batch.priceOverride > 0
                    ? batch.priceOverride
                    : config.pricePerPerson;

                return (
                  <tr
                    key={batch.id}
                    className={!batch.visible ? "bg-gray-50/80 opacity-65" : ""}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="font-mono-label inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#0A0A0A] text-xs font-bold text-white">
                          {batch.batchNumber}
                        </span>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-heading font-bold text-[#111418]">
                              Batch {batch.batchNumber}
                            </span>
                            {isCustom && (
                              <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700">
                                Custom
                              </span>
                            )}
                          </div>
                          {batch.highlight && (
                            <p className="text-[11px] text-[#C94112]">
                              {batch.highlight}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>

                    <td className="font-mono-label px-4 py-3 text-xs font-semibold text-[#111418]">
                      {batch.checkIn}
                    </td>

                    <td className="font-mono-label px-4 py-3 text-xs font-semibold text-[#111418]">
                      {batch.checkOut}
                    </td>

                    <td className="px-4 py-3 text-xs font-bold text-[#111418]">
                      ₹{formatINR(price)}
                      {batch.priceOverride ? (
                        <span className="ml-1 text-[10px] font-medium text-[#C94112]">
                          (custom)
                        </span>
                      ) : null}
                    </td>

                    <td className="px-4 py-3">
                      <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-[#F6F7F9] p-1">
                        <button
                          type="button"
                          onClick={() => adjustSeats(batch, -1)}
                          disabled={batch.availableSeats <= 0}
                          aria-label={`Decrease seats for Batch ${batch.batchNumber}`}
                          className="inline-flex h-6 w-6 items-center justify-center rounded bg-white text-sm font-bold text-[#111418] shadow-xs hover:bg-[#F2551D] hover:text-white disabled:opacity-40"
                        >
                          −
                        </button>
                        <span className="font-mono-label min-w-[48px] text-center text-xs font-bold text-[#111418]">
                          {batch.availableSeats}/{batch.totalSeats}
                        </span>
                        <button
                          type="button"
                          onClick={() => adjustSeats(batch, 1)}
                          disabled={batch.availableSeats >= batch.totalSeats}
                          aria-label={`Increase seats for Batch ${batch.batchNumber}`}
                          className="inline-flex h-6 w-6 items-center justify-center rounded bg-white text-sm font-bold text-[#111418] shadow-xs hover:bg-[#16A34A] hover:text-white disabled:opacity-40"
                        >
                          +
                        </button>
                      </div>
                    </td>

                    <td className="px-4 py-3">
                      <select
                        value={batch.status}
                        aria-label={`Availability status for Batch ${batch.batchNumber}`}
                        onChange={(e) => {
                          const nextStatus = e.target
                            .value as BatchAvailabilityStatus;
                          saveWinterBatchOverride(batch.id, {
                            status: nextStatus,
                            ...(nextStatus === "sold-out"
                              ? { availableSeats: 0 }
                              : batch.availableSeats === 0
                              ? { availableSeats: 4 }
                              : {}),
                          });
                          onToast(
                            `Batch ${batch.batchNumber} marked as ${STATUS_LABELS[nextStatus]}.`
                          );
                        }}
                        className={`rounded-full border px-2.5 py-1 text-xs font-bold focus:outline-none ${STATUS_PILL[batch.status]}`}
                      >
                        <option value="open">Open</option>
                        <option value="limited">Limited Slots</option>
                        <option value="filling-fast">Filling Fast</option>
                        <option value="sold-out">Sold Out</option>
                      </select>
                    </td>

                    <td className="px-4 py-3">
                      <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#111418]">
                        <input
                          type="checkbox"
                          checked={batch.visible}
                          onChange={(e) => {
                            saveWinterBatchOverride(batch.id, {
                              visible: e.target.checked,
                            });
                            onToast(
                              `Batch ${batch.batchNumber} ${
                                e.target.checked ? "shown" : "hidden"
                              } on website.`
                            );
                          }}
                          className="h-4 w-4 accent-[#F2551D]"
                        />
                        <span>{batch.visible ? "Shown" : "Hidden"}</span>
                      </label>
                    </td>

                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setEditingBatch(batch)}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#0A0A0A] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#F2551D] hover:text-[#0A0A0A]"
                        >
                          <Pencil className="h-3 w-3" aria-hidden="true" />
                          <span>Edit</span>
                        </button>
                        {isCustom && (
                          <button
                            type="button"
                            onClick={() => {
                              deleteCustomWinterBatch(batch.id);
                              onToast(`Deleted custom Batch ${batch.batchNumber}.`);
                            }}
                            aria-label={`Delete Batch ${batch.batchNumber}`}
                            className="inline-flex items-center justify-center rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* EDIT BATCH MODAL */}
      {editingBatch && (
        <BatchModal
          mode="edit"
          initialBatch={editingBatch}
          defaultPrice={config.pricePerPerson}
          onClose={() => setEditingBatch(null)}
          onSubmit={(updated) => {
            const { id, ...rest } = updated;
            saveWinterBatchOverride(id, rest);
            setEditingBatch(null);
            onToast(`Updated Batch ${updated.batchNumber} (${updated.checkIn} – ${updated.checkOut}).`);
          }}
        />
      )}

      {/* ADD NEW BATCH MODAL */}
      {addingBatch && (
        <BatchModal
          mode="add"
          initialBatch={{
            id: `batch-custom-${Date.now()}`,
            batchNumber: nextBatchNumber,
            checkIn: "28 Feb 2027",
            checkOut: "06 Mar 2027",
            monthTag: "Mar 2027",
            highlight: "Spring Snow Batch",
            totalSeats: 16,
            availableSeats: 12,
            status: "open",
            priceOverride: null,
            visible: true,
          }}
          defaultPrice={config.pricePerPerson}
          onClose={() => setAddingBatch(false)}
          onSubmit={(newBatch) => {
            addCustomWinterBatch(newBatch);
            setAddingBatch(false);
            onToast(`Added Batch ${newBatch.batchNumber} (${newBatch.checkIn} – ${newBatch.checkOut}).`);
          }}
        />
      )}
    </div>
  );
}

function BatchModal({
  mode,
  initialBatch,
  defaultPrice,
  onClose,
  onSubmit,
}: {
  mode: "add" | "edit";
  initialBatch: CourseBatch;
  defaultPrice: number;
  onClose: () => void;
  onSubmit: (batch: CourseBatch) => void;
}) {
  const [batchNumber, setBatchNumber] = useState(
    String(initialBatch.batchNumber)
  );
  const [checkIn, setCheckIn] = useState(initialBatch.checkIn);
  const [checkOut, setCheckOut] = useState(initialBatch.checkOut);
  const [monthTag, setMonthTag] = useState(initialBatch.monthTag);
  const [highlight, setHighlight] = useState(initialBatch.highlight || "");
  const [totalSeats, setTotalSeats] = useState(String(initialBatch.totalSeats));
  const [availableSeats, setAvailableSeats] = useState(
    String(initialBatch.availableSeats)
  );
  const [status, setStatus] = useState<BatchAvailabilityStatus>(
    initialBatch.status
  );
  const [priceOverride, setPriceOverride] = useState(
    typeof initialBatch.priceOverride === "number"
      ? String(initialBatch.priceOverride)
      : ""
  );
  const [visible, setVisible] = useState(initialBatch.visible);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Math.max(1, Math.round(Number(batchNumber) || initialBatch.batchNumber));
    const total = Math.max(1, Math.round(Number(totalSeats) || 16));
    const avail = Math.max(0, Math.min(total, Math.round(Number(availableSeats) || 0)));
    const parsedPrice = priceOverride.trim() ? Math.round(Number(priceOverride)) : null;

    onSubmit({
      id: initialBatch.id,
      batchNumber: num,
      checkIn: checkIn.trim() || initialBatch.checkIn,
      checkOut: checkOut.trim() || initialBatch.checkOut,
      monthTag: monthTag.trim() || "Upcoming",
      highlight: highlight.trim(),
      totalSeats: total,
      availableSeats: status === "sold-out" ? 0 : avail,
      status,
      priceOverride:
        parsedPrice && !Number.isNaN(parsedPrice) && parsedPrice > 0
          ? parsedPrice
          : null,
      visible,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[24px] bg-white p-6 shadow-2xl"
      >
        <h2 className="font-heading text-xl font-extrabold text-[#111418]">
          {mode === "add"
            ? "Add New Winter 2026–27 Batch"
            : `Edit Batch ${initialBatch.batchNumber}`}
        </h2>
        <p className="text-xs text-[#4B5563]">
          Updates reflect immediately on the Winter 2026–27 Batch Schedule.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#111418]">
              Batch Number *
            </label>
            <input
              type="number"
              min={1}
              required
              value={batchNumber}
              onChange={(e) => setBatchNumber(e.target.value)}
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm focus:border-[#F2551D] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#111418]">
              Month Filter Tag
            </label>
            <input
              type="text"
              value={monthTag}
              onChange={(e) => setMonthTag(e.target.value)}
              placeholder="e.g. Mar 2027"
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm focus:border-[#F2551D] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#111418]">
              Check-in Date *
            </label>
            <input
              type="text"
              required
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              placeholder="e.g. 28 Feb 2027"
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm focus:border-[#F2551D] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#111418]">
              Check-out Date *
            </label>
            <input
              type="text"
              required
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              placeholder="e.g. 06 Mar 2027"
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm focus:border-[#F2551D] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#111418]">
              Available Seats
            </label>
            <input
              type="number"
              min={0}
              value={availableSeats}
              onChange={(e) => {
                setAvailableSeats(e.target.value);
                const av = Number(e.target.value);
                const tot = Number(totalSeats) || 16;
                if (!Number.isNaN(av)) {
                  setStatus(inferBatchStatus(av, tot));
                }
              }}
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm focus:border-[#F2551D] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#111418]">
              Total Batch Capacity
            </label>
            <input
              type="number"
              min={1}
              value={totalSeats}
              onChange={(e) => setTotalSeats(e.target.value)}
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm focus:border-[#F2551D] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#111418]">
              Availability Status
            </label>
            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value as BatchAvailabilityStatus)
              }
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm"
            >
              <option value="open">Open</option>
              <option value="limited">Limited Slots</option>
              <option value="filling-fast">Filling Fast</option>
              <option value="sold-out">Sold Out</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#111418]">
              Custom Price Override (optional)
            </label>
            <input
              type="number"
              min={0}
              value={priceOverride}
              onChange={(e) => setPriceOverride(e.target.value)}
              placeholder={`Default ₹${formatINR(defaultPrice)}`}
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm focus:border-[#F2551D] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-[#111418]">
              Batch Tag / Highlight (optional)
            </label>
            <input
              type="text"
              value={highlight}
              onChange={(e) => setHighlight(e.target.value)}
              placeholder="e.g. Holi Long Weekend · Peak Powder"
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm focus:border-[#F2551D] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#111418]">
              <input
                type="checkbox"
                checked={visible}
                onChange={(e) => setVisible(e.target.checked)}
                className="h-4 w-4 accent-[#F2551D]"
              />
              <span>Visible on website batch schedule</span>
            </label>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#E5E7EB] px-4 py-2.5 text-xs font-semibold text-[#4B5563]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-xl bg-[#F2551D] px-5 py-2.5 text-xs font-bold text-[#0A0A0A] hover:bg-[#D9461A]"
          >
            {mode === "add" ? "Add Batch" : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
