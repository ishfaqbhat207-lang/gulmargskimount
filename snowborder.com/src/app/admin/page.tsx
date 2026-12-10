import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin Panel | Gulmarg Ski Mount Adventures",
  description:
    "Manage packages, INR pricing, seasonal activities, and customer enquiries for Gulmarg Ski Mount Adventures.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return <AdminDashboard />;
}
