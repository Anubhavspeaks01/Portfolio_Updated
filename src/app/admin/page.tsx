import { redirect } from "next/navigation";
import { isCurrentUserAdmin } from "@/lib/auth";
import { getPortfolioData } from "@/lib/data-store";
import AdminDashboard from "./AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const isAdmin = await isCurrentUserAdmin();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  const data = await getPortfolioData();

  return <AdminDashboard initialData={data} />;
}

