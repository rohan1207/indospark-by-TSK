import AdminShell from "@/components/AdminShell";
import { requireAdmin } from "@/lib/auth";

export default async function DashboardLayout({ children }) {
  const session = await requireAdmin();

  return <AdminShell email={session.email}>{children}</AdminShell>;
}
