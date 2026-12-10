"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  CheckCircle2,
  Download,
  ExternalLink,
  KeyRound,
  Lock,
  LogOut,
  MessageCircle,
  Package,
  Plus,
  RotateCcw,
  Search,
  Settings,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Users,
} from "lucide-react";
import type { PackageCategory, SkiPackage } from "@/data/packages";
import { buildWhatsAppUrl } from "@/data/site";
import {
  addCustomPackage,
  deleteCustomPackage,
  deleteEnquiry,
  formatINR,
  getAdminPasscode,
  getCustomPackages,
  getEnquiries,
  isAdminAuthenticated,
  resetActivityOverrides,
  resetPackageOverrides,
  resetWinterBatches,
  resetWinterCourseConfig,
  saveActivityOverride,
  savePackageOverride,
  setAdminAuthenticated,
  setAdminPasscode,
  updateEnquiry,
  useLiveActivities,
  useLivePackages,
  useLiveWinterBatches,
  type AdminEnquiry,
  type EnquiryStatus,
} from "@/lib/adminStore";
import { WinterBatchesAdminTab } from "./WinterBatchesAdminTab";

type AdminTab =
  | "overview"
  | "batches"
  | "packages"
  | "activities"
  | "enquiries"
  | "settings";

const CATEGORY_LABELS: Record<PackageCategory, string> = {
  beginners: "Beginners",
  powder: "Powder & Backcountry",
  families: "Families",
  summer: "Summer Adventures",
};

const STATUS_BADGE: Record<EnquiryStatus, string> = {
  new: "bg-[#F2551D]/15 text-[#C94112] border-[#F2551D]/30",
  contacted: "bg-blue-50 text-blue-700 border-blue-200",
  booked: "bg-emerald-50 text-emerald-700 border-emerald-200",
  archived: "bg-gray-100 text-gray-600 border-gray-200",
};

export function AdminDashboard() {
  const [authed, setAuthed] = useState(false);
  const [passInput, setPassInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [activeTab, setActiveTab] = useState<AdminTab>("batches");
  const [toast, setToast] = useState<string | null>(null);

  const packages = useLivePackages();
  const activities = useLiveActivities();
  const winterBatches = useLiveWinterBatches();
  const [enquiries, setEnquiries] = useState<AdminEnquiry[]>([]);
  const [customSlugs, setCustomSlugs] = useState<Set<string>>(new Set());

  // Package editing state
  const [pkgSearch, setPkgSearch] = useState("");
  const [pkgCatFilter, setPkgCatFilter] = useState<"all" | PackageCategory>("all");
  const [editingPkg, setEditingPkg] = useState<SkiPackage | null>(null);
  const [addingPkg, setAddingPkg] = useState(false);

  // Activity filter state
  const [actFilter, setActFilter] = useState<"all" | "winter" | "summer" | "all-season">("all");

  // Enquiry filter state
  const [enqFilter, setEnqFilter] = useState<"all" | EnquiryStatus>("all");

  // Settings state
  const [newPasscode, setNewPasscode] = useState("");

  useEffect(() => {
    setAuthed(isAdminAuthenticated());
    setEnquiries(getEnquiries());
    setCustomSlugs(new Set(getCustomPackages().map((p) => p.slug)));

    const sync = () => {
      setEnquiries(getEnquiries());
      setCustomSlugs(new Set(getCustomPackages().map((p) => p.slug)));
    };
    window.addEventListener("gsm:admin-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("gsm:admin-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passInput.trim() === getAdminPasscode()) {
      setAdminAuthenticated(true);
      setAuthed(true);
      setAuthError("");
      setPassInput("");
    } else {
      setAuthError("Incorrect passcode. Please try again.");
    }
  };

  const handleLogout = () => {
    setAdminAuthenticated(false);
    setAuthed(false);
  };

  const filteredPackages = useMemo(() => {
    return packages.filter((pkg) => {
      const catOk = pkgCatFilter === "all" || pkg.category === pkgCatFilter;
      const q = pkgSearch.trim().toLowerCase();
      const searchOk =
        !q ||
        pkg.title.toLowerCase().includes(q) ||
        pkg.slug.toLowerCase().includes(q) ||
        pkg.duration.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [packages, pkgCatFilter, pkgSearch]);

  const filteredActivities = useMemo(() => {
    return activities.filter(
      (a) => actFilter === "all" || a.season === actFilter
    );
  }, [activities, actFilter]);

  const filteredEnquiries = useMemo(() => {
    return enquiries.filter(
      (e) => enqFilter === "all" || e.status === enqFilter
    );
  }, [enquiries, enqFilter]);

  const pricedCount = packages.filter((p) => typeof p.price === "number").length;
  const enabledActCount = activities.filter((a) => a.enabled).length;
  const newEnqCount = enquiries.filter((e) => e.status === "new").length;
  const activeBatchesCount = winterBatches.filter((b) => b.visible).length;
  const totalOpenBatchSeats = winterBatches.reduce(
    (sum, b) =>
      b.visible && b.status !== "sold-out"
        ? sum + Math.max(0, b.availableSeats)
        : sum,
    0
  );

  const handleExportPackagesJson = () => {
    const blob = new Blob([JSON.stringify(packages, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "gulmarg-packages.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported gulmarg-packages.json");
  };

  if (!authed) {
    return (
      <div className="min-h-screen bg-[#F6F7F9]">
        <div className="bg-[#0A0A0A] px-4 pb-12 pt-28 text-white sm:px-6 lg:px-10">
          <div className="mx-auto max-w-[1440px]">
            <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2551D]">
              [ ADMIN PORTAL ]
            </p>
            <h1 className="font-heading mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Gulmarg Ski Mount · Admin
            </h1>
          </div>
        </div>

        <div className="mx-auto max-w-md px-4 py-12">
          <form
            onSubmit={handleLogin}
            className="rounded-[24px] border border-[#E5E7EB] bg-white p-7 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2551D]/12 text-[#C94112]">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-heading text-xl font-bold text-[#111418]">
                  Sign in to Admin Panel
                </h2>
                <p className="text-xs text-[#4B5563]">
                  Manage Winter 2026–27 batches, package prices &amp; enquiries
                </p>
              </div>
            </div>

            <div className="mt-6">
              <label
                htmlFor="admin-passcode"
                className="mb-1.5 block text-sm font-semibold text-[#111418]"
              >
                Admin Passcode
              </label>
              <input
                id="admin-passcode"
                type="password"
                value={passInput}
                onChange={(e) => setPassInput(e.target.value)}
                placeholder="Enter passcode"
                className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-4 py-3 text-sm text-[#111418] focus:border-[#F2551D] focus:bg-white focus:outline-none"
                autoFocus
              />
              {authError && (
                <p className="mt-2 text-xs font-medium text-[#B91C1C]">
                  {authError}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="btn-lift btn-sport mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F2551D] px-5 py-3 text-sm font-bold text-[#0A0A0A] hover:bg-[#D9461A]"
            >
              <KeyRound className="h-4 w-4" aria-hidden="true" />
              <span>Unlock Dashboard</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F7F9] pb-16">
      {/* Dark top banner so fixed Header remains readable */}
      <div className="bg-[#0A0A0A] px-4 pb-8 pt-24 text-white sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2551D]">
              [ ADMIN DASHBOARD ]
            </p>
            <h1 className="font-heading mt-1.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Manage Winter Batches, Packages &amp; Leads
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/winter-courses"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 px-3.5 py-2 text-xs font-semibold text-white hover:border-[#F2551D] hover:text-[#F2551D]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Batch Schedule</span>
            </Link>
            <button
              type="button"
              onClick={handleExportPackagesJson}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 px-3.5 py-2 text-xs font-semibold text-white hover:border-[#F2551D] hover:text-[#F2551D]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Export JSON</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Lock</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mx-auto mt-6 flex max-w-[1440px] flex-wrap gap-2">
          {(
            [
              { id: "overview", label: "Overview", icon: SlidersHorizontal },
              {
                id: "batches",
                label: `Winter 2026–27 Batches (${activeBatchesCount})`,
                icon: CalendarDays,
              },
              {
                id: "packages",
                label: `Packages & Prices (${packages.length})`,
                icon: Package,
              },
              {
                id: "activities",
                label: `Activities (${enabledActCount}/${activities.length})`,
                icon: Sparkles,
              },
              {
                id: "enquiries",
                label: `Enquiries (${enquiries.length})`,
                icon: Users,
              },
              { id: "settings", label: "Settings", icon: Settings },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "bg-[#F2551D] text-[#0A0A0A]"
                    : "bg-white/8 text-white/80 hover:bg-white/15 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {toast && (
        <div className="mx-auto mt-4 max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex items-center gap-2 rounded-xl border border-[#25D366]/40 bg-[#E7F8EE] px-4 py-3 text-sm font-semibold text-[#053D1D]">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{toast}</span>
          </div>
        </div>
      )}

      <div className="mx-auto mt-6 max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
                <p className="font-mono-label text-[11px] uppercase tracking-wider text-[#4B5563]">
                  Winter 2026–27 Batches
                </p>
                <p className="font-heading mt-1 text-3xl font-extrabold text-[#C94112]">
                  {activeBatchesCount}
                </p>
                <p className="mt-1 text-xs text-[#4B5563]">
                  {totalOpenBatchSeats} open seats across season
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
                <p className="font-mono-label text-[11px] uppercase tracking-wider text-[#4B5563]">
                  Total Packages
                </p>
                <p className="font-heading mt-1 text-3xl font-extrabold text-[#111418]">
                  {packages.length}
                </p>
                <p className="mt-1 text-xs text-[#4B5563]">
                  {pricedCount} with live INR pricing
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
                <p className="font-mono-label text-[11px] uppercase tracking-wider text-[#4B5563]">
                  Active Activities
                </p>
                <p className="font-heading mt-1 text-3xl font-extrabold text-[#111418]">
                  {enabledActCount}
                </p>
                <p className="mt-1 text-xs text-[#4B5563]">
                  of {activities.length} total activities
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
                <p className="font-mono-label text-[11px] uppercase tracking-wider text-[#4B5563]">
                  Enquiries Captured
                </p>
                <p className="font-heading mt-1 text-3xl font-extrabold text-[#111418]">
                  {enquiries.length}
                </p>
                <p className="mt-1 text-xs text-[#C94112]">
                  {newEnqCount} new awaiting reply
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-heading text-lg font-bold text-[#111418]">
                  Quick Package Price Overview
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab("packages")}
                  className="rounded-lg bg-[#0A0A0A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#F2551D] hover:text-[#0A0A0A]"
                >
                  Edit Prices
                </button>
              </div>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[600px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] text-xs uppercase text-[#4B5563]">
                      <th className="py-2.5 pr-4">Package</th>
                      <th className="py-2.5 pr-4">Category</th>
                      <th className="py-2.5 pr-4">Duration</th>
                      <th className="py-2.5 pr-4">Current Price</th>
                      <th className="py-2.5">Old Price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB]">
                    {packages.map((pkg) => (
                      <tr key={pkg.slug}>
                        <td className="py-2.5 pr-4 font-semibold text-[#111418]">
                          {pkg.title}
                        </td>
                        <td className="py-2.5 pr-4 text-[#4B5563]">
                          {CATEGORY_LABELS[pkg.category]}
                        </td>
                        <td className="py-2.5 pr-4 text-[#4B5563]">
                          {pkg.duration}
                        </td>
                        <td className="py-2.5 pr-4 font-bold text-[#C94112]">
                          {typeof pkg.price === "number"
                            ? `INR ${formatINR(pkg.price)}`
                            : pkg.startingPrice}
                        </td>
                        <td className="py-2.5 text-[#6B7280] line-through">
                          {typeof pkg.oldPrice === "number"
                            ? `INR ${formatINR(pkg.oldPrice)}`
                            : "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* WINTER 2026-27 BATCHES TAB */}
        {activeTab === "batches" && (
          <WinterBatchesAdminTab onToast={showToast} />
        )}

        {/* PACKAGES & PRICES TAB */}
        {activeTab === "packages" && (
          <div className="space-y-5">
            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-4 sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={pkgSearch}
                    onChange={(e) => setPkgSearch(e.target.value)}
                    placeholder="Search packages..."
                    className="rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] py-2 pl-9 pr-3 text-sm focus:border-[#F2551D] focus:bg-white focus:outline-none"
                  />
                </div>
                <select
                  value={pkgCatFilter}
                  onChange={(e) =>
                    setPkgCatFilter(e.target.value as "all" | PackageCategory)
                  }
                  className="rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3 py-2 text-sm font-medium focus:border-[#F2551D] focus:outline-none"
                >
                  <option value="all">All Categories</option>
                  <option value="beginners">Beginners</option>
                  <option value="powder">Powder &amp; Backcountry</option>
                  <option value="families">Families</option>
                  <option value="summer">Summer Adventures</option>
                </select>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAddingPkg(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#F2551D] px-3.5 py-2 text-xs font-bold text-[#0A0A0A] hover:bg-[#D9461A]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add Package</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetPackageOverrides();
                    showToast("Packages reset to default values.");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] px-3.5 py-2 text-xs font-semibold text-[#4B5563] hover:border-[#111418] hover:text-[#111418]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset Defaults</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filteredPackages.map((pkg) => (
                <div
                  key={pkg.slug}
                  className="flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono-label rounded-md bg-[#F6F7F9] px-2 py-0.5 text-[11px] font-semibold uppercase text-[#4B5563]">
                            {CATEGORY_LABELS[pkg.category]}
                          </span>
                          {pkg.popular && (
                            <span className="rounded-md bg-[#F2551D] px-2 py-0.5 text-[11px] font-bold text-[#0A0A0A]">
                              Popular
                            </span>
                          )}
                          {customSlugs.has(pkg.slug) && (
                            <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
                              Custom
                            </span>
                          )}
                        </div>
                        <h3 className="font-heading mt-2 text-lg font-bold text-[#111418]">
                          {pkg.title}
                        </h3>
                        <p className="text-xs text-[#4B5563]">
                          {pkg.duration} · {pkg.bestFor} · {pkg.instruction}
                        </p>
                      </div>

                      <div className="text-right">
                        {typeof pkg.price === "number" ? (
                          <>
                            <p className="font-heading text-lg font-extrabold text-[#111418]">
                              INR {formatINR(pkg.price)}
                            </p>
                            {typeof pkg.oldPrice === "number" &&
                              pkg.oldPrice > pkg.price && (
                                <p className="text-xs text-[#6B7280] line-through">
                                  INR {formatINR(pkg.oldPrice)}
                                </p>
                              )}
                          </>
                        ) : (
                          <p className="text-sm font-bold text-[#4B5563]">
                            {pkg.startingPrice}
                          </p>
                        )}
                      </div>
                    </div>

                    <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#4B5563]">
                      {pkg.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E5E7EB] pt-3">
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="text-xs font-semibold text-[#4B5563] hover:text-[#C94112]"
                    >
                      Open Page →
                    </Link>

                    <div className="flex items-center gap-2">
                      {customSlugs.has(pkg.slug) && (
                        <button
                          type="button"
                          onClick={() => {
                            deleteCustomPackage(pkg.slug);
                            showToast(`Removed custom package "${pkg.title}"`);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Delete</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setEditingPkg(pkg)}
                        className="rounded-lg bg-[#0A0A0A] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#F2551D] hover:text-[#0A0A0A]"
                      >
                        Edit Price &amp; Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ACTIVITIES TAB */}
        {activeTab === "activities" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-4">
              <div className="flex flex-wrap gap-2">
                {(["all", "winter", "summer", "all-season"] as const).map(
                  (season) => (
                    <button
                      key={season}
                      type="button"
                      onClick={() => setActFilter(season)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ${
                        actFilter === season
                          ? "bg-[#0A0A0A] text-white"
                          : "bg-[#F6F7F9] text-[#4B5563] hover:text-[#111418]"
                      }`}
                    >
                      {season}
                    </button>
                  )
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  resetActivityOverrides();
                  showToast("Activities reset to defaults.");
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] px-3 py-1.5 text-xs font-semibold text-[#4B5563] hover:text-[#111418]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Activities</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredActivities.map((act) => (
                <div
                  key={act.slug}
                  className="flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-label text-[11px] font-semibold uppercase text-[#C94112]">
                        {act.season}
                      </span>
                      <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#111418]">
                        <input
                          type="checkbox"
                          checked={act.enabled}
                          onChange={(e) => {
                            saveActivityOverride(act.slug, {
                              enabled: e.target.checked,
                            });
                            showToast(
                              `${act.title} ${
                                e.target.checked ? "enabled" : "hidden"
                              }`
                            );
                          }}
                          className="h-4 w-4 accent-[#F2551D]"
                        />
                        <span>{act.enabled ? "Enabled" : "Hidden"}</span>
                      </label>
                    </div>
                    <h3 className="font-heading mt-2 text-lg font-bold text-[#111418]">
                      {act.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#4B5563]">
                      {act.bestTime} · {act.duration}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#4B5563]">
                      {act.shortDescription}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ENQUIRIES TAB */}
        {activeTab === "enquiries" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-4">
              <div className="flex flex-wrap gap-2">
                {(["all", "new", "contacted", "booked", "archived"] as const).map(
                  (st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setEnqFilter(st)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ${
                        enqFilter === st
                          ? "bg-[#0A0A0A] text-white"
                          : "bg-[#F6F7F9] text-[#4B5563] hover:text-[#111418]"
                      }`}
                    >
                      {st}
                    </button>
                  )
                )}
              </div>
              <p className="text-xs text-[#4B5563]">
                Website enquiry form submissions appear here automatically.
              </p>
            </div>

            {filteredEnquiries.length === 0 ? (
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-10 text-center">
                <p className="font-heading text-lg font-bold text-[#111418]">
                  No enquiries in this view yet
                </p>
                <p className="mt-1 text-sm text-[#4B5563]">
                  Submit the enquiry form on the home page or contact page to
                  test lead capture.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredEnquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="rounded-2xl border border-[#E5E7EB] bg-white p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-heading text-lg font-bold text-[#111418]">
                            {enq.fullName}
                          </h3>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase ${STATUS_BADGE[enq.status]}`}
                          >
                            {enq.status}
                          </span>
                          <span className="text-xs text-[#6B7280]">
                            {new Date(enq.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-medium text-[#4B5563]">
                          {enq.subject} · {enq.guests} guests ·{" "}
                          {enq.travelDates || "Flexible dates"}
                        </p>
                        <p className="mt-1 text-xs text-[#111418]">
                          Phone: {enq.phone} · Email: {enq.email}
                        </p>
                        <p className="mt-3 rounded-xl bg-[#F6F7F9] p-3 text-sm text-[#111418]">
                          {enq.message}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          value={enq.status}
                          onChange={(e) => {
                            updateEnquiry(enq.id, {
                              status: e.target.value as EnquiryStatus,
                            });
                            showToast("Enquiry status updated.");
                          }}
                          className="rounded-lg border border-[#E5E7EB] bg-[#F6F7F9] px-2.5 py-1.5 text-xs font-semibold"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="booked">Booked</option>
                          <option value="archived">Archived</option>
                        </select>

                        <a
                          href={buildWhatsAppUrl(
                            `Hi ${enq.fullName}, thanks for your enquiry about ${enq.subject} with Gulmarg Ski Mount Adventures!`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-[#25D366] px-3 py-1.5 text-xs font-bold text-[#053D1D]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Reply</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => {
                            deleteEnquiry(enq.id);
                            showToast("Enquiry deleted.");
                          }}
                          aria-label="Delete enquiry"
                          className="inline-flex items-center justify-center rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SETTINGS TAB */}
        {activeTab === "settings" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
              <h2 className="font-heading text-lg font-bold text-[#111418]">
                Change Admin Passcode
              </h2>
              <p className="mt-1 text-xs text-[#4B5563]">
                Updates the passcode stored in this browser.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (newPasscode.trim().length < 4) {
                    showToast("Passcode must be at least 4 characters.");
                    return;
                  }
                  setAdminPasscode(newPasscode.trim());
                  setNewPasscode("");
                  showToast("Admin passcode updated.");
                }}
                className="mt-4 flex gap-2"
              >
                <input
                  type="password"
                  value={newPasscode}
                  onChange={(e) => setNewPasscode(e.target.value)}
                  placeholder="New passcode (min 4 chars)"
                  className="flex-1 rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm focus:border-[#F2551D] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-[#0A0A0A] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#F2551D] hover:text-[#0A0A0A]"
                >
                  Save
                </button>
              </form>
            </div>

            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
              <h2 className="font-heading text-lg font-bold text-[#111418]">
                Data Export &amp; Reset
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                Because this site builds as a static export, edits made here are
                saved locally in your browser and update the site immediately.
                Export JSON anytime to sync changes into{" "}
                <code className="font-mono-label">data/packages.ts</code> for
                production deploys.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleExportPackagesJson}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#F2551D] px-4 py-2.5 text-xs font-bold text-[#0A0A0A] hover:bg-[#D9461A]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Packages JSON</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetPackageOverrides();
                    resetActivityOverrides();
                    resetWinterBatches();
                    resetWinterCourseConfig();
                    showToast(
                      "All batch, package, and activity overrides cleared."
                    );
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] px-4 py-2.5 text-xs font-semibold text-[#111418] hover:border-red-300 hover:text-red-700"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Reset All Overrides</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* EDIT PACKAGE MODAL */}
      {editingPkg && (
        <PackageEditorModal
          pkg={editingPkg}
          onClose={() => setEditingPkg(null)}
          onSave={(patch) => {
            savePackageOverride(editingPkg.slug, patch);
            setEditingPkg(null);
            showToast(`Saved changes for "${patch.title || editingPkg.title}"`);
          }}
        />
      )}

      {/* ADD PACKAGE MODAL */}
      {addingPkg && (
        <AddPackageModal
          onClose={() => setAddingPkg(false)}
          onAdd={(newPkg) => {
            addCustomPackage(newPkg);
            setAddingPkg(false);
            showToast(`Added package "${newPkg.title}"`);
          }}
        />
      )}
    </div>
  );
}

function PackageEditorModal({
  pkg,
  onClose,
  onSave,
}: {
  pkg: SkiPackage;
  onClose: () => void;
  onSave: (patch: Partial<SkiPackage>) => void;
}) {
  const [title, setTitle] = useState(pkg.title);
  const [duration, setDuration] = useState(pkg.duration);
  const [bestFor, setBestFor] = useState(pkg.bestFor);
  const [instruction, setInstruction] = useState(pkg.instruction);
  const [priceStr, setPriceStr] = useState(
    typeof pkg.price === "number" ? String(pkg.price) : ""
  );
  const [oldPriceStr, setOldPriceStr] = useState(
    typeof pkg.oldPrice === "number" ? String(pkg.oldPrice) : ""
  );
  const [popular, setPopular] = useState(pkg.popular);
  const [highlightsStr, setHighlightsStr] = useState(pkg.highlights.join(", "));
  const [summary, setSummary] = useState(pkg.summary);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedPrice = priceStr.trim() ? Number(priceStr) : null;
    const parsedOldPrice = oldPriceStr.trim() ? Number(oldPriceStr) : null;
    const validPrice =
      parsedPrice !== null && !Number.isNaN(parsedPrice) && parsedPrice > 0
        ? Math.round(parsedPrice)
        : null;
    const validOldPrice =
      parsedOldPrice !== null &&
      !Number.isNaN(parsedOldPrice) &&
      parsedOldPrice > 0
        ? Math.round(parsedOldPrice)
        : null;

    onSave({
      title: title.trim() || pkg.title,
      duration: duration.trim() || pkg.duration,
      bestFor: bestFor.trim() || pkg.bestFor,
      instruction: instruction.trim() || pkg.instruction,
      price: validPrice,
      oldPrice: validOldPrice,
      startingPrice:
        validPrice !== null
          ? `INR ${formatINR(validPrice)}`
          : "Price on request",
      popular,
      highlights: highlightsStr
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      summary: summary.trim() || pkg.summary,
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
          Edit Package
        </h2>
        <p className="text-xs text-[#4B5563]">{pkg.slug}</p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-[#111418]">
              Package Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm focus:border-[#F2551D] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#111418]">
              Price (INR)
            </label>
            <input
              type="number"
              min="0"
              value={priceStr}
              onChange={(e) => setPriceStr(e.target.value)}
              placeholder="e.g. 38500 (blank = on request)"
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm focus:border-[#F2551D] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#111418]">
              Old / Strike Price (INR)
            </label>
            <input
              type="number"
              min="0"
              value={oldPriceStr}
              onChange={(e) => setOldPriceStr(e.target.value)}
              placeholder="Optional e.g. 44000"
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm focus:border-[#F2551D] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#111418]">
              Duration
            </label>
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm focus:border-[#F2551D] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#111418]">
              Best For
            </label>
            <input
              type="text"
              value={bestFor}
              onChange={(e) => setBestFor(e.target.value)}
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm focus:border-[#F2551D] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#111418]">
              Instruction / Guide
            </label>
            <input
              type="text"
              value={instruction}
              onChange={(e) => setInstruction(e.target.value)}
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm focus:border-[#F2551D] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-end pb-2">
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#111418]">
              <input
                type="checkbox"
                checked={popular}
                onChange={(e) => setPopular(e.target.checked)}
                className="h-4 w-4 accent-[#F2551D]"
              />
              <span>Mark as &ldquo;Popular&rdquo;</span>
            </label>
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-[#111418]">
              Highlights (comma-separated)
            </label>
            <input
              type="text"
              value={highlightsStr}
              onChange={(e) => setHighlightsStr(e.target.value)}
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm focus:border-[#F2551D] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-[#111418]">
              Summary
            </label>
            <textarea
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm focus:border-[#F2551D] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#E5E7EB] px-4 py-2.5 text-xs font-semibold text-[#4B5563] hover:text-[#111418]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-xl bg-[#F2551D] px-5 py-2.5 text-xs font-bold text-[#0A0A0A] hover:bg-[#D9461A]"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

function AddPackageModal({
  onClose,
  onAdd,
}: {
  onClose: () => void;
  onAdd: (pkg: SkiPackage) => void;
}) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<PackageCategory>("beginners");
  const [duration, setDuration] = useState("5 Days & 4 Nights");
  const [bestFor, setBestFor] = useState("Beginners & families");
  const [instruction, setInstruction] = useState("Local instructor");
  const [priceStr, setPriceStr] = useState("32000");
  const [summary, setSummary] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const price = priceStr.trim() ? Math.round(Number(priceStr)) : null;
    const slug =
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") +
      "-" +
      Date.now().toString().slice(-4);

    onAdd({
      slug,
      title: title.trim(),
      category,
      bestFor: bestFor.trim(),
      duration: duration.trim(),
      instruction: instruction.trim(),
      highlights: [duration.trim(), instruction.trim(), "Gulmarg"],
      price: price && !Number.isNaN(price) ? price : null,
      oldPrice: null,
      startingPrice:
        price && !Number.isNaN(price)
          ? `INR ${formatINR(price)}`
          : "Price on request",
      popular: false,
      image: "/images/gulmarg-skiing-slopes.webp",
      imageAlt: `${title.trim()} – Gulmarg Ski Mount Adventures`,
      summary:
        summary.trim() ||
        `Custom ${title.trim()} experience in Gulmarg with local guides.`,
      inclusions: ["Local instructor/guide", "Fitted equipment available"],
      exclusions: ["Flights and personal insurance"],
      itinerary: [
        {
          day: "Day 1",
          title: "Arrival & Briefing",
          description: "Meet the Gulmarg Ski Mount team and prepare gear.",
        },
      ],
      faqs: [],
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
        className="w-full max-w-lg rounded-[24px] bg-white p-6 shadow-2xl"
      >
        <h2 className="font-heading text-xl font-extrabold text-[#111418]">
          Add Custom Package
        </h2>
        <div className="mt-4 space-y-3.5">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#111418]">
              Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Weekend Gulmarg Ski Intro"
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm focus:border-[#F2551D] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#111418]">
                Category
              </label>
              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as PackageCategory)
                }
                className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3 py-2.5 text-sm"
              >
                <option value="beginners">Beginners</option>
                <option value="powder">Powder &amp; Backcountry</option>
                <option value="families">Families</option>
                <option value="summer">Summer Adventures</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#111418]">
                Price (INR)
              </label>
              <input
                type="number"
                value={priceStr}
                onChange={(e) => setPriceStr(e.target.value)}
                className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#111418]">
                Duration
              </label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#111418]">
                Best For
              </label>
              <input
                type="text"
                value={bestFor}
                onChange={(e) => setBestFor(e.target.value)}
                className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#111418]">
              Instruction / Guide
            </label>
            <input
              type="text"
              value={instruction}
              onChange={(e) => setInstruction(e.target.value)}
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#111418]">
              Summary
            </label>
            <textarea
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#E5E7EB] px-4 py-2 text-xs font-semibold text-[#4B5563]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-xl bg-[#F2551D] px-5 py-2 text-xs font-bold text-[#0A0A0A] hover:bg-[#D9461A]"
          >
            Add Package
          </button>
        </div>
      </form>
    </div>
  );
}
