import {
  CalendarCheck,
  CalendarDays,
  Heart,
  House,
  Inbox,
  LayoutDashboard,
  ReceiptText,
  Settings,
  Store,
  Tags,
  UserRound,
  Users,
  UtensilsCrossed,
} from "lucide-react";

export const EXPLORE_PATH = "/dashboard/customer/packages";

// A link is added in the step that builds its page, so no link ever opens a missing page.
const ROLE_LINKS = {
  customer: [
    { href: "/dashboard/customer", label: "Overview", Icon: LayoutDashboard },
    { href: EXPLORE_PATH, label: "Explore", Icon: UtensilsCrossed },
    { href: "/dashboard/customer/bookings", label: "Bookings", Icon: CalendarCheck },
    { href: "/dashboard/customer/payments", label: "Payments", Icon: ReceiptText },
    { href: "/dashboard/customer/wishlist", label: "Wishlist", Icon: Heart },
    { href: "/dashboard/customer/profile", label: "Profile", Icon: UserRound },
  ],
  manager: [
    { href: "/dashboard/manager", label: "Overview", Icon: LayoutDashboard },
    { href: "/dashboard/manager/bookings", label: "Requests", Icon: Inbox },
    { href: "/dashboard/manager/events", label: "Events", Icon: CalendarDays },
    { href: "/dashboard/manager/packages", label: "Packages", Icon: UtensilsCrossed },
    { href: "/dashboard/manager/payments", label: "Payments", Icon: ReceiptText },
    { href: "/dashboard/manager/profile", label: "Profile", Icon: UserRound },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", Icon: LayoutDashboard },
    { href: "/dashboard/admin/managers", label: "Managers", Icon: Store },
    { href: "/dashboard/admin/customers", label: "Customers", Icon: Users },
    { href: "/dashboard/admin/packages", label: "Packages", Icon: UtensilsCrossed },
    { href: "/dashboard/admin/categories", label: "Categories", Icon: Tags },
    { href: "/dashboard/admin/bookings", label: "Bookings", Icon: CalendarCheck },
    { href: "/dashboard/admin/transactions", label: "Transactions", Icon: ReceiptText },
    { href: "/dashboard/admin/settings", label: "Settings", Icon: Settings },
  ],
};

const SITE_LINK = { href: "/", label: "Home", Icon: House };

/** For looks only. `RoleGate` and Express decide what a user may open. */
export function getDashboardLinks(user) {
  return [...(ROLE_LINKS[user?.role] ?? []), SITE_LINK];
}
