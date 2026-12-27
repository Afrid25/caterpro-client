import { House, Store, UtensilsCrossed } from "lucide-react";

// A link is added in the step that builds its page, so no link ever opens a missing page.
const ROLE_LINKS = {
  customer: [],
  manager: [{ href: "/dashboard/manager/packages", label: "Packages", Icon: UtensilsCrossed }],
  admin: [{ href: "/dashboard/admin/managers", label: "Managers", Icon: Store }],
};

const SITE_LINK = { href: "/", label: "Home", Icon: House };

/** For looks only. `RoleGate` and Express decide what a user may open. */
export function getDashboardLinks(user) {
  return [...(ROLE_LINKS[user?.role] ?? []), SITE_LINK];
}
