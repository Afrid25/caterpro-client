import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { OpenAssistantButton } from "@/components/assistant/OpenAssistantButton";
import { HowItWorks } from "@/components/home/HowItWorks";
import { partnerLink } from "@/components/layout/navLinks";
import { buttonVariants } from "@/components/ui/button";
import { getSiteSettings } from "@/lib/siteSettings";
import chefPlating from "../../../../public/images/chef-plating.jpg";

export const metadata = {
  title: "About us | CaterPro",
  description: "How CaterPro works: fixed-price catering packages, checked caterers and online payment after the event.",
};

const ROLES = [
  {
    title: "Customers",
    text: "Compare packages, send a booking request, follow the progress, pay online after the event and write a review.",
  },
  {
    title: "Catering managers",
    text: "Publish packages with a fixed price per person, accept or decline requests, and run each event step by step.",
  },
  {
    title: "Admins",
    text: "Check every partner application, look after the packages and answer the issues that customers report.",
  },
];

const PROMISES = [
  {
    title: "The price is fixed",
    text: "The total is the price per person times your number of guests. You see it before you send a request, and it does not change later.",
  },
  {
    title: "You pay after the event",
    text: "There is no advance. When the event is completed, you pay the full amount once, by card through Stripe.",
  },
  {
    title: "Caterers are checked first",
    text: "A catering business applies with its details, and an admin reviews them. Only an approved partner can publish packages.",
  },
];

function PointList({ id, title, points }) {
  return (
    <section aria-labelledby={id} className="page-x py-14 lg:py-22">
      <h2 id={id} className="text-3xl font-bold tracking-tight lg:text-5xl">
        {title}
      </h2>
      <ul className="mt-8 grid gap-8 md:grid-cols-3">
        {points.map(({ title: name, text }) => (
          <li key={name} className="border-t-2 border-primary pt-4">
            <h3 className="text-lg font-semibold lg:text-xl">{name}</h3>
            <p className="mt-2 text-muted-foreground">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

async function Intro() {
  const { aboutIntro } = await getSiteSettings();
  if (!aboutIntro) return null;
  return <p className="mt-4 max-w-lg text-lg break-words whitespace-pre-line text-muted-foreground">{aboutIntro}</p>;
}

export default function AboutPage() {
  return (
    <>
      <section className="page-x grid gap-8 py-10 md:grid-cols-2 md:items-center md:py-14 lg:gap-16">
        <div>
          <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">About CaterPro</h1>
          <Suspense fallback={<div className="mt-4 h-40 max-w-lg" />}>
            <Intro />
          </Suspense>
          <Link href="/packages" className={buttonVariants({ className: "mt-6" })}>
            See all packages
          </Link>
        </div>
        <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-muted">
          <Image
            src={chefPlating}
            alt="A chef arranging food on a plate"
            fill
            preload
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>
      <HowItWorks />
      <PointList id="promises-heading" title="What you can count on" points={PROMISES} />
      <PointList id="roles-heading" title="Who uses CaterPro" points={ROLES} />
      <section aria-labelledby="next-heading" className="page-x pb-14 lg:pb-22">
        <h2 id="next-heading" className="text-2xl font-bold tracking-tight">
          Do you have a question, or a catering business?
        </h2>
        <div className="mt-5 flex flex-wrap gap-3">
          <OpenAssistantButton />
          <Link href={partnerLink.href} className={buttonVariants({ variant: "outline" })}>
            {partnerLink.label}
          </Link>
        </div>
      </section>
    </>
  );
}
