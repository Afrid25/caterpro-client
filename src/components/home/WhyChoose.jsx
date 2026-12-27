import { Reveal } from "./Reveal";

const REASONS = [
  {
    title: "Verified partners",
    text: "Our team approves every caterer before they can offer a package.",
  },
  {
    title: "Flexible packages",
    text: "Choose from different menus and group sizes, for small dinners and big weddings.",
  },
  {
    title: "Transparent pricing",
    text: "The price per person is fixed. Multiply it by your guests and that is the total.",
  },
  {
    title: "Easy booking",
    text: "One form sends your request. Follow each step from your dashboard.",
  },
  {
    title: "Secure payments",
    text: "Pay by card through Stripe, and only after your event is completed.",
  },
];

export function WhyChoose() {
  return (
    <section aria-labelledby="why-heading" className="bg-foreground text-background">
      <div className="page-x py-14 lg:py-22">
        <h2
          id="why-heading"
          className="max-w-3xl text-4xl leading-[1.05] font-bold tracking-tight text-balance lg:text-7xl"
        >
          Why choose CaterPro
        </h2>
        <dl className="mt-8 lg:mt-14">
          {REASONS.map(({ title, text }) => (
            // The only wrapper: a list of terms allows no second one.
            <Reveal
              key={title}
              className="grid gap-1 border-t border-background/20 py-5 md:grid-cols-2 md:items-baseline md:gap-8 lg:py-6"
            >
              <dt className="font-heading text-xl font-semibold lg:text-2xl">{title}</dt>
              <dd className="max-w-lg text-background/80 lg:text-lg">{text}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
