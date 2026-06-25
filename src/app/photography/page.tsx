import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Photography",
  description:
    "A photography gallery spanning Sri Lanka, Finland, nature, wildlife, street, architecture, campus life, and travel — captured by Navindu Amerasinghe.",
};

export default function PhotographyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Through My Lens"
        title="Photography"
        intro="Two countries, one way of seeing. Golden coastlines and misty hill country from home; blue winter mornings and brick-and-lake cityscapes from Finland."
      />
      <section className="pb-8">
        <Container>
          <GalleryGrid />
          <p className="mt-10 text-center font-mono text-[11px] uppercase tracking-journal text-ink-700/40 dark:text-paper-100/30">
            Placeholder images — swap for your own Sri Lanka, Finland & campus photos in /public
          </p>
        </Container>
      </section>
    </>
  );
}
