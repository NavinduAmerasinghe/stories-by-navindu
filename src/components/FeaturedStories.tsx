import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { StoryCard } from "./StoryCard";
import { Reveal } from "./Reveal";
import { ViewAllLink } from "./ViewAllLink";
import { featuredStories } from "@/data/stories";

export function FeaturedStories() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="The Journal"
            title="Featured stories"
            intro="Essays from a life split between code and creativity, between two very different latitudes."
          />
          <Reveal delay={0.1}>
            <ViewAllLink href="/stories" label="All stories" />
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredStories.slice(0, 3).map((story, i) => (
            <Reveal key={story.slug} delay={i * 0.08}>
              <StoryCard story={story} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
