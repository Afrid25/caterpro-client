export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/packages", label: "Catering Services" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export const partnerLink = { href: "/become-a-partner", label: "Become a Partner" };

const OVERVIEW_PATTERN = /^\/dashboard\/[a-z]+$/;

/** Home and the overview of a dashboard match only themselves. Other links also match their sub-pages. */
export function isActivePath(pathname, href) {
  if (href === "/" || OVERVIEW_PATTERN.test(href)) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}
