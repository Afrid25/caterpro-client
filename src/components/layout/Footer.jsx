import { Suspense } from "react";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getSiteSettings } from "@/lib/siteSettings";
import { Logo } from "./Logo";
import { NewsletterForm } from "./NewsletterForm";
import { SocialLinks } from "./SocialLinks";
import { navLinks, partnerLink } from "./navLinks";

const contactRows = [
  { key: "phone", label: "Phone", Icon: Phone },
  { key: "email", label: "Email", Icon: Mail },
  { key: "address", label: "Address", Icon: MapPin },
];

/** Cached, because reading the clock directly would stop the page from prerendering. */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

function QuickLinks() {
  return (
    <nav aria-labelledby="footer-links">
      <h2 id="footer-links" className="mb-2 text-lg font-semibold">
        Quick links
      </h2>
      <ul>
        {[...navLinks, partnerLink].map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className="inline-flex min-h-11 items-center rounded-lg text-background/80 underline-offset-4 outline-none hover:text-background hover:underline focus-visible:ring-3 focus-visible:ring-background"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

async function SiteText() {
  const settings = await getSiteSettings();
  return (
    <>
      {settings.footerText && <p className="max-w-xs break-words text-background/80">{settings.footerText}</p>}
      <SocialLinks settings={settings} isOnDark />
    </>
  );
}

async function ContactDetails() {
  const settings = await getSiteSettings();
  const rows = contactRows.filter(({ key }) => settings[key]);
  if (rows.length === 0) return null;

  return (
    <section aria-labelledby="footer-contact">
      <h2 id="footer-contact" className="mb-2 text-lg font-semibold">
        Contact
      </h2>
      <ul className="text-background/80">
        {rows.map(({ key, label, Icon }) => (
          <li key={key} className="flex min-h-11 items-center gap-3">
            <Icon aria-hidden="true" className="size-4 shrink-0" />
            <span className="sr-only">{label}:</span>
            <span className="min-w-0 break-words">{settings[key]}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="page-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.6fr]">
        <div className="flex flex-col items-start gap-5">
          <Logo isOnDark className="focus-visible:ring-background" />
          <Suspense>
            <SiteText />
          </Suspense>
        </div>
        <QuickLinks />
        <Suspense>
          <ContactDetails />
        </Suspense>
        <section aria-labelledby="footer-newsletter" className="lg:col-start-4">
          <h2 id="footer-newsletter" className="mb-2 text-lg font-semibold">
            Newsletter
          </h2>
          <NewsletterForm />
        </section>
      </div>
      <div className="border-t border-background/15">
        <p className="page-x py-5 text-sm text-background/80">
          © <CurrentYear /> {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
