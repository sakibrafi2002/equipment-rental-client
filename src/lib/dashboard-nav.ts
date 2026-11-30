import {
  Boxes,
  CalendarCheck,
  CirclePlus,
  ClipboardList,
  Heart,
  LayoutDashboard,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Role } from "@/lib/roles";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export const DASHBOARD_NAV: Record<Role, NavItem[]> = {
  customer: [
    { href: "/dashboard/customer/rentals", label: "My Rentals", icon: CalendarCheck },
    { href: "/dashboard/customer/favorites", label: "Favorites", icon: Heart },
    { href: "/dashboard/customer/profile", label: "Profile", icon: UserRound },
  ],
  owner: [
    { href: "/dashboard/owner", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/owner/add-equipment", label: "Add Equipment", icon: CirclePlus },
    { href: "/dashboard/owner/equipment", label: "My Equipment", icon: Boxes },
    { href: "/dashboard/owner/rentals", label: "My Equipment Rental", icon: ClipboardList },
    { href: "/dashboard/owner/profile", label: "My Profile", icon: UserRound },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/admin/users", label: "All Users", icon: Users },
    { href: "/dashboard/admin/equipment", label: "All Equipment", icon: Boxes },
    { href: "/dashboard/admin/rentals", label: "All Rentals", icon: ClipboardList },
    { href: "/dashboard/admin/profile", label: "My Profile", icon: UserRound },
  ],
};