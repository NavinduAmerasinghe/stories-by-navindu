import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { StoriesList } from "@/components/StoriesList";

export const metadata: Metadata = {
  title: "Stories",
  description:
    "Essays and articles on Finland, Sri Lanka, university life, technology, research, travel, and personal growth — a visual journal by Navindu Amerasinghe.",
};

export default function StoriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Journal"
        title="Stories & writing"
        intro="A growing collection of essays on the journey north — student life, research, technology, travel, and the quiet work of growing up abroad."
      />
      <section className="pb-8">
        <Container>
          <StoriesList />
        </Container>
      </section>
    </>
  );
}
