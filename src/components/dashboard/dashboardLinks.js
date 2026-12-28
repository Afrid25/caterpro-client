import {
  CalendarCheck,
  CalendarDays,
  CalendarPlus,
  Heart,
  House,
  Inbox,
  LayoutDashboard,
  Plus,
  ReceiptText,
  Settings,
  Store,
  Tags,
  UserRound,
  Users,
  UtensilsCrossed,
} from "lucide-react";

export const EXPLORE_PATH = "/dashboard/customer/packages";

// Groups in the order of the sidebar. The phone tab bar shows the first four links of all groups together.
// A link is added in the step that builds its page, so no link ever opens a missing page.
const ROLE_GROUPS = {
  customer: [
    { links: [{ href: "/dashboard/customer", label: "Overview", Icon: LayoutDashboard }] },
    {
      title: "Events",
      links: [
        { href: EXPLORE_PATH, label: "Explore", Icon: UtensilsCrossed },
        { href: "/dashboard/customer/bookings", label: "Bookings", Icon: CalendarCheck },
        { href: "/dashboard/customer/payments", label: "Payments", Icon: ReceiptText },
        { href: "/dashboard/customer/wishlist", label: "Wishlist", Icon: Heart },
      ],
    },
    { title: "Account", links: [{ href: "/dashboard/customer/profile", label: "Profile", Icon: UserRound }] },
  ],
  manager: [
    { links: [{ href: "/dashboard/manager", label: "Overview", Icon: LayoutDashboard }] },
    {
      title: "Work",
      links: [
        { href: "/dashboard/manager/bookings", label: "Requests", Icon: Inbox },
        { href: "/dashboard/manager/events", label: "Events", Icon: CalendarDays },
        { href: "/dashboard/manager/packages", label: "Packages", Icon: UtensilsCrossed },
        { href: "/dashboard/manager/payments", label: "Payments", Icon: ReceiptText },
      ],
    },
    { title: "Account", links: [{ href: "/dashboard/manager/profile", label: "Profile", Icon: UserRound }] },
  ],
  admin: [
    { links: [{ href: "/dashboard/admin", label: "Overview", Icon: LayoutDashboard }] },
    {
      title: "People",
      links: [
        { href: "/dashboard/admin/managers", label: "Managers", Icon: Store },
        { href: "/dashboard/admin/customers", label: "Customers", Icon: Users },
      ],
    },
    {
      title: "Catalog",
      links: [
        { href: "/dashboard/admin/packages", label: "Packages", Icon: UtensilsCrossed },
        { href: "/dashboard/admin/categories", label: "Categories", Icon: Tags },
      ],
    },
    {
      title: "Business",
      links: [
        { href: "/dashboard/admin/bookings", label: "Bookings", Icon: CalendarCheck },
        { href: "/dashboard/admin/transactions", label: "Transactions", Icon: ReceiptText },
      ],
    },
    { title: "System", links: [{ href: "/dashboard/admin/settings", label: "Settings", Icon: Settings }] },
  ],
};

// The most common task of a role, as the button at the top of the sidebar. Admins have none.
const QUICK_ACTIONS = {
  customer: { href: EXPLORE_PATH, label: "Book an event", Icon: CalendarPlus },
  manager: { href: "/dashboard/manager/packages/new", label: "Add package", Icon: Plus },
};

const SITE_LINK = { href: "/", label: "Home", Icon: House };

/** The links of a role under their headings: `[{ title, links }]`. The first group has no title. */
export function getDashboardGroups(user) {
  return ROLE_GROUPS[user?.role] ?? [];
}

export function getQuickAction(user) {
  return QUICK_ACTIONS[user?.role] ?? null;
}

/** The same links as one flat list, with Home. For looks only: `RoleGate` and Express decide what a user may open. */
export function getDashboardLinks(user) {
  return [...getDashboardGroups(user).flatMap(({ links }) => links), SITE_LINK];
}
