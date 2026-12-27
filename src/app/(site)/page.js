import { CategoryRow } from "@/components/home/CategoryRow";
import { FeaturedPackages } from "@/components/home/FeaturedPackages";
import { Hero } from "@/components/home/Hero";
import { HideFromPartners } from "@/components/home/HideFromPartners";
import { HowItWorks } from "@/components/home/HowItWorks";
import { PartnerCta } from "@/components/home/PartnerCta";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyChoose } from "@/components/home/WhyChoose";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedPackages />
      <CategoryRow />
      <HowItWorks />
      <WhyChoose />
      <Testimonials />
      <HideFromPartners>
        <PartnerCta />
      </HideFromPartners>
    </>
  );
}
