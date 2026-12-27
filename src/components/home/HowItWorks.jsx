import Image from "next/image";
import buffetTable from "../../../public/images/buffet-table.jpg";
import { Reveal } from "./Reveal";

const STEPS = [
  {
    title: "Choose a package",
    text: "Compare menus, prices per person and minimum guests.",
  },
  {
    title: "Send your request",
    text: "Add the date, place and number of guests. You see the total before you send it.",
  },
  {
    title: "Get your confirmation",
    text: "The caterer checks the date and accepts or declines your request.",
  },
  {
    title: "Pay after the event",
    text: "Once the event is completed, pay the full amount online.",
  },
];

export function HowItWorks() {
  return (
    <section
      aria-labelledby="how-heading"
      className="page-x grid gap-8 py-14 md:grid-cols-[2fr_3fr] md:gap-10 lg:grid-cols-2 lg:gap-20 lg:py-22"
    >
      <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-muted md:aspect-auto">
        <Image
          src={buffetTable}
          alt="Guests filling their plates at a long buffet table"
          fill
          sizes="(min-width: 1200px) 540px, (min-width: 768px) 40vw, 100vw"
          className="object-cover"
        />
      </div>
      <div>
        <h2 id="how-heading" className="text-3xl font-bold tracking-tight lg:text-5xl">
          How it works
        </h2>
        <ol className="mt-4 lg:mt-8">
          {STEPS.map(({ title, text }, index) => (
            <li key={title} className="border-b last:border-b-0">
              <Reveal delay={index * 0.06} className="grid grid-cols-[3rem_1fr] py-5 lg:grid-cols-[5rem_1fr] lg:py-6">
                <span
                  aria-hidden="true"
                  className="font-heading text-4xl leading-none font-bold text-primary lg:text-6xl"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold lg:text-xl">{title}</h3>
                  <p className="mt-1 max-w-md text-muted-foreground">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
