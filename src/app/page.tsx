import { Hero } from "@/components/Hero";
import { FeaturedStories } from "@/components/FeaturedStories";
import { PhotographyHighlights } from "@/components/PhotographyHighlights";
import { FinlandJourney } from "@/components/FinlandJourney";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedStories />
      <PhotographyHighlights />
      <FinlandJourney />
    </>
  );
}
