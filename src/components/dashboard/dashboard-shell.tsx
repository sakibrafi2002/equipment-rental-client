"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Menu, Store, Wrench } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { DASHBOARD_NAV } from "@/lib/dashboard-nav";
import type { Role } from "@/lib/roles";
import { SITE_NAME } from "@/lib/site";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/theme-toggle";
import UserAvatar from "@/components/user-avatar";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export default function DashboardShell({
  role,
  children,
}: {
  role: Role;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: session } = authClient.useSession();

  const navItems = DASHBOARD_NAV[role];
  const indexPath = `/dashboard/${role}`;
  const isActive = (href: string) =>
    href === indexPath ? pathname === href : pathname.startsWith(href);
  const currentTitle =
    navItems.find((item) => isActive(item.href))?.label ?? "Dashboard";

  const userName = session?.user.name ?? "";
  const userEmail = session?.user.email ?? "";

  const handleLogout = async () => {
    await authClient.signOut();
    toast.success("Logged out successfully.");
    router.push("/");
  };

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 shrink-0 items-center border-b px-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#111827] text-primary ring-1 ring-border">
            <Wrench className="h-5 w-5" />
          </span>
          <span className="font-heading text-2xl font-bold uppercase tracking-wide">
            {SITE_NAME}
          </span>
        </Link>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive(item.href)
                  ? "bg-primary text-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="shrink-0 space-y-3 border-t p-4">
        <div className="flex items-center gap-3">
          <UserAvatar name={userName} image={session?.user.image} />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{userName}</p>
            <p className="truncate text-xs text-muted-foreground">{userEmail}</p>
          </div>
        </div>
        <Badge variant="secondary" className="capitalize">
          {role}
        </Badge>
        <div className="flex gap-2">
          <Link
            href="/"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "flex-1")}
          >
            <Store className="h-4 w-4" />
            Website
          </Link>
          <Button variant="outline" size="sm" className="flex-1" onClick={handleLogout}>
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-muted/30">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r bg-sidebar text-sidebar-foreground lg:block">
        {sidebar}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b bg-background/80 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="icon"
              className="lg:hidden"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <h1 className="text-2xl font-bold">{currentTitle}</h1>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <div className="hidden items-center gap-2 sm:flex">
              <UserAvatar name={userName} image={session?.user.image} />
              <div className="text-sm leading-tight">
                <p className="font-semibold">{userName}</p>
                <p className="capitalize text-muted-foreground">{role}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="w-72 p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>Dashboard menu</SheetTitle>
          </SheetHeader>
          {sidebar}
        </SheetContent>
      </Sheet>
    </div>
  );
}