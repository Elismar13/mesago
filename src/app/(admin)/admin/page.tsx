import type { Metadata } from "next";
import { DashboardOverview } from "@/features/admin/components/dashboard-overview";

export const metadata: Metadata = {
  title: "Visão geral",
};

export default function AdminDashboardPage() {
  return <DashboardOverview />;
}
