"use client";

import { useEffect, useState } from "react";
import { packages as basePackages, type SkiPackage } from "@/data/packages";
import { activities as baseActivities, type Activity } from "@/data/activities";
import {
  defaultWinterBatches,
  defaultWinterCourseConfig,
  type BatchAvailabilityStatus,
  type CourseBatch,
  type WinterCourseConfig,
} from "@/data/winterCourses";

export type EnquiryStatus = "new" | "contacted" | "booked" | "archived";

export interface AdminEnquiry {
  id: string;
  createdAt: string;
  fullName: string;
  email: string;
  phone: string;
  guests: string;
  subject: string;
  travelDates: string;
  message: string;
  status: EnquiryStatus;
  note: string;
}

export type PackageOverride = Partial<
  Pick<
    SkiPackage,
    | "title"
    | "category"
    | "bestFor"
    | "duration"
    | "instruction"
    | "highlights"
    | "price"
    | "oldPrice"
    | "startingPrice"
    | "popular"
    | "summary"
  >
>;

export type ActivityOverride = Partial<
  Pick<Activity, "enabled" | "shortDescription" | "bestTime" | "duration">
>;

export type BatchOverride = Partial<Omit<CourseBatch, "id">>;

const KEYS = {
  packageOverrides: "gsm_admin_packages_v1",
  customPackages: "gsm_admin_custom_packages_v1",
  activityOverrides: "gsm_admin_activities_v1",
  winterBatchOverrides: "gsm_admin_winter_batches_v1",
  customWinterBatches: "gsm_admin_custom_winter_batches_v1",
  winterCourseConfig: "gsm_admin_winter_course_config_v1",
  enquiries: "gsm_admin_enquiries_v1",
  passcode: "gsm_admin_passcode_v1",
  session: "gsm_admin_session_v1",
} as const;

export const DEFAULT_ADMIN_PASSCODE = "Gulmarg@123";
const ADMIN_EVENT = "gsm:admin-updated";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function readJson<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent(ADMIN_EVENT));
  } catch {
    // Ignore storage quota / private mode failures gracefully
  }
}

export function formatINR(amount: number): string {
  return amount.toLocaleString("en-IN");
}

export function getPackageOverrides(): Record<string, PackageOverride> {
  return readJson<Record<string, PackageOverride>>(KEYS.packageOverrides, {});
}

export function getCustomPackages(): SkiPackage[] {
  return readJson<SkiPackage[]>(KEYS.customPackages, []);
}

export function getMergedPackages(): SkiPackage[] {
  const overrides = getPackageOverrides();
  const custom = getCustomPackages();
  const mergedBase = basePackages.map((pkg) => {
    const patch = overrides[pkg.slug];
    return patch ? { ...pkg, ...patch } : pkg;
  });
  const mergedCustom = custom.map((pkg) => {
    const patch = overrides[pkg.slug];
    return patch ? { ...pkg, ...patch } : pkg;
  });
  return [...mergedBase, ...mergedCustom];
}

export function savePackageOverride(slug: string, patch: PackageOverride): void {
  const overrides = getPackageOverrides();
  overrides[slug] = { ...(overrides[slug] || {}), ...patch };
  writeJson(KEYS.packageOverrides, overrides);
}

export function addCustomPackage(pkg: SkiPackage): void {
  const custom = getCustomPackages();
  const filtered = custom.filter((p) => p.slug !== pkg.slug);
  filtered.push(pkg);
  writeJson(KEYS.customPackages, filtered);
}

export function deleteCustomPackage(slug: string): void {
  const custom = getCustomPackages().filter((p) => p.slug !== slug);
  writeJson(KEYS.customPackages, custom);
}

export function resetPackageOverrides(): void {
  if (!isBrowser()) return;
  window.localStorage.removeItem(KEYS.packageOverrides);
  window.localStorage.removeItem(KEYS.customPackages);
  window.dispatchEvent(new CustomEvent(ADMIN_EVENT));
}

export function getActivityOverrides(): Record<string, ActivityOverride> {
  return readJson<Record<string, ActivityOverride>>(KEYS.activityOverrides, {});
}

export function getMergedActivities(): Activity[] {
  const overrides = getActivityOverrides();
  return baseActivities.map((act) => {
    const patch = overrides[act.slug];
    return patch ? { ...act, ...patch } : act;
  });
}

export function saveActivityOverride(slug: string, patch: ActivityOverride): void {
  const overrides = getActivityOverrides();
  overrides[slug] = { ...(overrides[slug] || {}), ...patch };
  writeJson(KEYS.activityOverrides, overrides);
}

export function resetActivityOverrides(): void {
  if (!isBrowser()) return;
  window.localStorage.removeItem(KEYS.activityOverrides);
  window.dispatchEvent(new CustomEvent(ADMIN_EVENT));
}

export function getEnquiries(): AdminEnquiry[] {
  return readJson<AdminEnquiry[]>(KEYS.enquiries, []);
}

export function recordEnquirySubmission(
  input: Omit<AdminEnquiry, "id" | "createdAt" | "status" | "note">
): AdminEnquiry {
  const entry: AdminEnquiry = {
    ...input,
    id: `enq_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
    status: "new",
    note: "",
  };
  const existing = getEnquiries();
  writeJson(KEYS.enquiries, [entry, ...existing]);
  return entry;
}

export function updateEnquiry(
  id: string,
  patch: Partial<Pick<AdminEnquiry, "status" | "note">>
): void {
  const list = getEnquiries().map((item) =>
    item.id === id ? { ...item, ...patch } : item
  );
  writeJson(KEYS.enquiries, list);
}

export function deleteEnquiry(id: string): void {
  const list = getEnquiries().filter((item) => item.id !== id);
  writeJson(KEYS.enquiries, list);
}

export function getAdminPasscode(): string {
  if (!isBrowser()) return DEFAULT_ADMIN_PASSCODE;
  return window.localStorage.getItem(KEYS.passcode) || DEFAULT_ADMIN_PASSCODE;
}

export function setAdminPasscode(nextPasscode: string): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(KEYS.passcode, nextPasscode);
}

export function isAdminAuthenticated(): boolean {
  if (!isBrowser()) return false;
  return window.sessionStorage.getItem(KEYS.session) === "1";
}

export function setAdminAuthenticated(authed: boolean): void {
  if (!isBrowser()) return;
  if (authed) {
    window.sessionStorage.setItem(KEYS.session, "1");
  } else {
    window.sessionStorage.removeItem(KEYS.session);
  }
}

export function useLivePackages(): SkiPackage[] {
  const [items, setItems] = useState<SkiPackage[]>(basePackages);

  useEffect(() => {
    const sync = () => setItems(getMergedPackages());
    sync();
    window.addEventListener(ADMIN_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(ADMIN_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return items;
}

export function useLiveActivities(): Activity[] {
  const [items, setItems] = useState<Activity[]>(baseActivities);

  useEffect(() => {
    const sync = () => setItems(getMergedActivities());
    sync();
    window.addEventListener(ADMIN_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(ADMIN_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return items;
}

/* ---------------- WINTER 2026-27 BATCHES & COURSE CONFIG ---------------- */

export function inferBatchStatus(
  availableSeats: number,
  totalSeats: number
): BatchAvailabilityStatus {
  if (availableSeats <= 0) return "sold-out";
  const ratio = totalSeats > 0 ? availableSeats / totalSeats : 0;
  if (availableSeats <= 4 || ratio <= 0.25) return "filling-fast";
  if (availableSeats <= 7 || ratio <= 0.45) return "limited";
  return "open";
}

export function getWinterBatchOverrides(): Record<string, BatchOverride> {
  return readJson<Record<string, BatchOverride>>(KEYS.winterBatchOverrides, {});
}

export function getCustomWinterBatches(): CourseBatch[] {
  return readJson<CourseBatch[]>(KEYS.customWinterBatches, []);
}

export function getMergedWinterBatches(): CourseBatch[] {
  const overrides = getWinterBatchOverrides();
  const custom = getCustomWinterBatches();
  const mergedBase = defaultWinterBatches.map((batch) => {
    const patch = overrides[batch.id];
    return patch ? { ...batch, ...patch } : batch;
  });
  const mergedCustom = custom.map((batch) => {
    const patch = overrides[batch.id];
    return patch ? { ...batch, ...patch } : batch;
  });
  return [...mergedBase, ...mergedCustom].sort(
    (a, b) => a.batchNumber - b.batchNumber
  );
}

export function saveWinterBatchOverride(
  id: string,
  patch: BatchOverride
): void {
  const overrides = getWinterBatchOverrides();
  overrides[id] = { ...(overrides[id] || {}), ...patch };
  writeJson(KEYS.winterBatchOverrides, overrides);
}

export function addCustomWinterBatch(batch: CourseBatch): void {
  const custom = getCustomWinterBatches().filter((b) => b.id !== batch.id);
  custom.push(batch);
  writeJson(KEYS.customWinterBatches, custom);
}

export function deleteCustomWinterBatch(id: string): void {
  const custom = getCustomWinterBatches().filter((b) => b.id !== id);
  writeJson(KEYS.customWinterBatches, custom);
  const overrides = getWinterBatchOverrides();
  if (overrides[id]) {
    delete overrides[id];
    writeJson(KEYS.winterBatchOverrides, overrides);
  }
}

export function resetWinterBatches(): void {
  if (!isBrowser()) return;
  window.localStorage.removeItem(KEYS.winterBatchOverrides);
  window.localStorage.removeItem(KEYS.customWinterBatches);
  window.dispatchEvent(new CustomEvent(ADMIN_EVENT));
}

export function getWinterCourseConfig(): WinterCourseConfig {
  const saved = readJson<Partial<WinterCourseConfig> | null>(
    KEYS.winterCourseConfig,
    null
  );
  if (!saved) return defaultWinterCourseConfig;
  return {
    ...defaultWinterCourseConfig,
    ...saved,
    inclusions:
      Array.isArray(saved.inclusions) && saved.inclusions.length > 0
        ? saved.inclusions
        : defaultWinterCourseConfig.inclusions,
    exclusions:
      Array.isArray(saved.exclusions) && saved.exclusions.length > 0
        ? saved.exclusions
        : defaultWinterCourseConfig.exclusions,
    trainingVideos:
      Array.isArray(saved.trainingVideos) && saved.trainingVideos.length > 0
        ? saved.trainingVideos
        : defaultWinterCourseConfig.trainingVideos,
  };
}

export function saveWinterCourseConfig(
  patch: Partial<WinterCourseConfig>
): void {
  const current = getWinterCourseConfig();
  writeJson(KEYS.winterCourseConfig, { ...current, ...patch });
}

export function resetWinterCourseConfig(): void {
  if (!isBrowser()) return;
  window.localStorage.removeItem(KEYS.winterCourseConfig);
  window.dispatchEvent(new CustomEvent(ADMIN_EVENT));
}

export function importWinterBatchesPayload(payload: {
  batches?: CourseBatch[];
  config?: Partial<WinterCourseConfig>;
}): boolean {
  if (!isBrowser()) return false;
  try {
    if (Array.isArray(payload.batches) && payload.batches.length > 0) {
      const defaultIds = new Set(defaultWinterBatches.map((b) => b.id));
      const nextOverrides: Record<string, BatchOverride> = {};
      const nextCustom: CourseBatch[] = [];

      for (const batch of payload.batches) {
        if (!batch || typeof batch.id !== "string") continue;
        if (defaultIds.has(batch.id)) {
          const { id: _id, ...rest } = batch;
          void _id;
          nextOverrides[batch.id] = rest;
        } else {
          nextCustom.push(batch);
        }
      }

      window.localStorage.setItem(
        KEYS.winterBatchOverrides,
        JSON.stringify(nextOverrides)
      );
      window.localStorage.setItem(
        KEYS.customWinterBatches,
        JSON.stringify(nextCustom)
      );
    }

    if (payload.config && typeof payload.config === "object") {
      const current = getWinterCourseConfig();
      window.localStorage.setItem(
        KEYS.winterCourseConfig,
        JSON.stringify({ ...current, ...payload.config })
      );
    }

    window.dispatchEvent(new CustomEvent(ADMIN_EVENT));
    return true;
  } catch {
    return false;
  }
}

export function useLiveWinterBatches(): CourseBatch[] {
  const [items, setItems] = useState<CourseBatch[]>(defaultWinterBatches);

  useEffect(() => {
    const sync = () => setItems(getMergedWinterBatches());
    sync();
    window.addEventListener(ADMIN_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(ADMIN_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return items;
}

export function useLiveWinterCourseConfig(): WinterCourseConfig {
  const [config, setConfig] = useState<WinterCourseConfig>(
    defaultWinterCourseConfig
  );

  useEffect(() => {
    const sync = () => setConfig(getWinterCourseConfig());
    sync();
    window.addEventListener(ADMIN_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(ADMIN_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return config;
}
