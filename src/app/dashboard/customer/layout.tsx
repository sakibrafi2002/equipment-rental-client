import AuthGuard from "@/components/auth-guard";
import DashboardShell from "@/components/dashboard/dashboard-shell";

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard role="customer">
      <DashboardShell role="customer">{children}</DashboardShell>
    </AuthGuard>
  );
}