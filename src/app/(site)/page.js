import { CategoryRow } from "@/components/home/CategoryRow";
import { FeaturedPackages } from "@/components/home/FeaturedPackages";
import { Hero } from "@/components/home/Hero";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedPackages />
      <CategoryRow />
    </>
  );
}
