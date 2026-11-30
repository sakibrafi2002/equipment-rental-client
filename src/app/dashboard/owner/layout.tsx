import AuthGuard from "@/components/auth-guard";
import DashboardShell from "@/components/dashboard/dashboard-shell";

export default function OwnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard role="owner">
      <DashboardShell role="owner">{children}</DashboardShell>
    </AuthGuard>
  );
}