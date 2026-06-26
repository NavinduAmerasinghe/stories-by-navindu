import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Code2, FlaskConical, GraduationCap, Camera, PenLine, Globe, Database } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { JournalLabel } from "@/components/JournalLabel";

export const metadata: Metadata = {
  title: "About",
  description:
    "Navindu Amerasinghe — Software Engineer, Research Assistant, international master's student at Tampere University, writer, photographer, and visual storyteller.",
};

const roles = [
  {
    icon: Code2,
    title: "Software Engineer",
    text: "Designing and building modern web applications, backend systems, and cloud-native solutions that solve real-world problems.",
  },

  {
    icon: FlaskConical,
    title: "Research Assistant",
    text: "Conducting research in AI, MLOps, and data engineering at Tampere University, focusing on intelligent systems and real-world applications.",
  },

  {
    icon: GraduationCap,
    title: "Master's Student",
    text: "Pursuing a Master's in Software, Web and Cloud at Tampere University while continuously exploring emerging technologies and research.",
  },

  {
    icon: Camera,
    title: "Photographer",
    text: "Capturing landscapes, travel, and everyday moments across Sri Lanka and Finland through my lens.",
  },

  {
    icon: Globe,
    title: "Content Creator",
    text: "Sharing experiences through photography, travel stories, and technology-focused content that inspires learning and exploration.",
  },

  {
    icon: Database,
    title: "AI & MLOps Enthusiast",
    text: "Passionate about machine learning, cloud infrastructure, automation, and building scalable AI systems from research to production.",
  },
];


export default function AboutPage() {
  return (
    <>
   
<PageHeader
  eyebrow="06°N → 61°N · About"
  title="Engineer, student, photographer building a life between Sri Lanka and Finland."
  intro="I moved from Sri Lanka to Finland to pursue my Master's in Software, Web and Cloud at Tampere University. This site documents that journey through technology, research, photography, and student life."
/>



      <section className="pb-8">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[1.5fr_1fr]">
            <Reveal className="article-prose max-w-prose">
              <p>
                Hi, I'm <strong>Navindu Amerasinghe</strong>. I'm from Sri Lanka, and
                I'm currently doing my Master's in Software, Web and Cloud at Tampere
                University in Finland. I'm also working as a Research Assistant here,
                which means my days split pretty evenly between writing code, reading
                papers, and wondering how I got here from a small island 9,000
                kilometres south.
              </p>
       
<p>
  This site started as a portfolio, but it has slowly become something more
  personal. I use it to share my journey as an international student, document
  research and software projects, publish travel photos, and reflect on life
  between Sri Lanka and Finland. It is still growing and that is exactly the
  point.
</p>


              <h2>The journey that shapes everything</h2>
              <p>
                Growing up in Sri Lanka gives you a very specific relationship with
                colour, heat, noise, and community. Moving to Finland where winters
                are long and quiet and the sky turns extraordinary shades of blue
                rewires the way you see ordinary things. I photograph both worlds
                because I'm genuinely in between them, and that tension is interesting
                to me.
              </p>
              <p>
                My background is in software engineering and applied research. I've
                worked on full-stack applications, data pipelines, and ML systems. But
                outside of work I'm just as likely to be editing photos, writing a
                travel piece, or trying to capture what a place feels like before the
                feeling fades. The technical and the creative aren't as separate as
                they look both are about deciding what matters and cutting everything
                else.
              </p>
              <h2>Why I built this</h2>
              <p>
                I wanted a space that was genuinely mine not just a LinkedIn profile or
                a GitHub repo, but something that showed the whole picture. I share
                stories about research and engineering, but also about navigating a new
                country, adjusting to student life in the global north, and finding good
                light in unfamiliar places. If you're reading this as part of evaluating
                my Student Ambassador or Content Crew application, I hope this gives you
                a sense of who I actually am not just what I've done.
              </p>
              <p>
                I'm interested in videography and video editing too, and I plan to add
                that to the site as I build more. For now, this is an honest snapshot
                of where I am.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="lg:sticky lg:top-24">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-black/5 dark:border-white/10">
                <Image
                  src="/navindu-portrait.jpg"
                  alt="Navindu Amerasinghe"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" />
                <div className="absolute inset-x-5 bottom-5">
                  <p className="font-mono text-[11px] uppercase tracking-journal text-amber-soft">
                    Currently
                  </p>
                  <p className="mt-1 font-display text-base text-paper-50">
                    Tampere, Finland · studying, researching & building
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <Reveal>
            <JournalLabel>What I do</JournalLabel>
            <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-ink-900 dark:text-paper-50">
              A few things at once
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {roles.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-black/5 bg-white/50 p-6 transition hover:border-amber/40 dark:border-white/5 dark:bg-white/[0.03] dark:hover:border-steel/40">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-journey-soft">
                    <r.icon className="h-5 w-5 text-amber-deep dark:text-amber-soft" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-medium text-ink-900 dark:text-paper-50">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700/70 dark:text-paper-100/60">
                    {r.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-12 flex flex-wrap items-center gap-4 rounded-2xl bg-journey-soft p-6 sm:p-8">
              <p className="flex-1 font-display text-xl font-medium text-ink-900 dark:text-paper-50">
                Want to see what this looks like in practice?
              </p>
              <Link
                href="/stories"
                className="group inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3 text-sm font-medium text-paper-50 transition hover:bg-ink-800 dark:bg-paper-50 dark:text-ink-950 dark:hover:bg-paper-100"
              >
                Read the stories
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
