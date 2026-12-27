import { Suspense } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { OpenAssistantButton } from "@/components/assistant/OpenAssistantButton";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { partnerLink } from "@/components/layout/navLinks";
import { RowsSkeleton } from "@/components/shared/Skeletons";
import { buttonVariants } from "@/components/ui/button";
import { getSiteSettings } from "@/lib/siteSettings";

export const metadata = {
  title: "Contact | CaterPro",
  description: "How to reach CaterPro, and short answers about booking, prices and payment.",
};

const DETAILS = [
  { key: "phone", label: "Phone", Icon: Phone, getHref: (value) => `tel:${value.replace(/[^\d+]/g, "")}` },
  { key: "email", label: "Email", Icon: Mail, getHref: (value) => `mailto:${value}` },
  { key: "address", label: "Address", Icon: MapPin },
];

const QUESTIONS = [
  {
    question: "When do I pay?",
    answer: "After the event is completed. You pay the full amount once, by card through Stripe. There is no advance.",
  },
  {
    question: "Can the price change after I send a request?",
    answer: "No. The price per person and the number of guests are saved with your request, and so is the total.",
  },
  {
    question: "Can I cancel a request?",
    answer: "Yes, until the caterer answers it. After that, use Report an issue on the page of the booking.",
  },
  {
    question: "Is my date free?",
    answer: "The caterer checks the date when your request arrives, and then accepts or declines it.",
  },
  {
    question: "Something is wrong with my booking. What can I do?",
    answer: "Open the booking in your dashboard and choose Report an issue. An admin reads it and answers there.",
  },
];

/** Only the fields that are filled in. */
async function ContactDetails() {
  const settings = await getSiteSettings();
  return (
    <div className="grid gap-6">
      <ul className="grid gap-4 empty:hidden">
        {DETAILS.filter(({ key }) => settings[key]).map(({ key, label, Icon, getHref }) => {
          const value = settings[key];
          return (
            <li key={key} className="flex items-start gap-3">
              <Icon aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">{label}</p>
                {getHref ? (
                  <a
                    href={getHref(value)}
                    className="inline-flex min-h-11 items-center rounded-sm font-medium break-words underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="font-medium break-words">{value}</p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      <SocialLinks settings={settings} />
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="page-x grid gap-10 py-10 md:grid-cols-2 md:py-14 lg:gap-16">
      <div>
        <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">Contact</h1>
        <p className="mt-4 mb-6 max-w-lg text-muted-foreground">
          The assistant answers questions about packages, booking and payment at any time.
        </p>
        <Suspense fallback={<RowsSkeleton count={2} />}>
          <ContactDetails />
        </Suspense>
        <div className="mt-6 flex flex-wrap gap-3">
          <OpenAssistantButton variant="default" />
          <Link href={partnerLink.href} className={buttonVariants({ variant: "outline" })}>
            {partnerLink.label}
          </Link>
        </div>
      </div>
      <section aria-labelledby="questions-heading">
        <h2 id="questions-heading" className="text-2xl font-bold tracking-tight">
          Common questions
        </h2>
        <dl className="mt-4">
          {QUESTIONS.map(({ question, answer }) => (
            <div key={question} className="border-t py-4">
              <dt className="font-semibold">{question}</dt>
              <dd className="mt-1 text-muted-foreground">{answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
