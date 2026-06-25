import type { Metadata } from "next";
import { Instagram, Linkedin, Github, Mail, MapPin } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { JournalLabel } from "@/components/JournalLabel";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Navindu Amerasinghe — open to collaborations, creative projects, student ambassador activities, research discussions, and technology-driven storytelling.",
};

export default function ContactPage() {
  const links = [
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: Instagram, label: "Instagram", value: "@your-handle", href: site.socials.instagram },
    { icon: Linkedin, label: "LinkedIn", value: "in/your-handle", href: site.socials.linkedin },
    { icon: Github, label: "GitHub", value: "github.com/your-handle", href: site.socials.github },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Say Hello"
        title="Let's create something."
        intro="Open to collaborations, creative projects, student ambassador activities, research discussions, and technology-driven storytelling."
      />

      <section className="pb-8">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
            <Reveal>
              <JournalLabel>Reach me</JournalLabel>
              <h2 className="mt-4 font-display text-2xl font-medium tracking-tight text-ink-900 dark:text-paper-50">
                Find me here
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-700/70 dark:text-paper-100/60">
                Replace these placeholders with your real handles in{" "}
                <code className="font-mono text-xs text-amber-deep dark:text-amber-soft">
                  src/data/site.ts
                </code>
                . Until then, every link is wired and ready.
              </p>

              <div className="mt-7 space-y-3">
                {links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target={l.label === "Email" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-black/5 bg-white/50 p-4 transition hover:border-amber/40 dark:border-white/5 dark:bg-white/[0.03] dark:hover:border-steel/40"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-journey-soft">
                      <l.icon className="h-5 w-5 text-amber-deep dark:text-amber-soft" />
                    </span>
                    <span>
                      <span className="block font-mono text-[10px] uppercase tracking-journal text-ink-700/50 dark:text-paper-100/40">
                        {l.label}
                      </span>
                      <span className="block text-sm font-medium text-ink-900 dark:text-paper-50">
                        {l.value}
                      </span>
                    </span>
                  </a>
                ))}

                <div className="flex items-center gap-4 rounded-2xl border border-black/5 bg-white/50 p-4 dark:border-white/5 dark:bg-white/[0.03]">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-journey-soft">
                    <MapPin className="h-5 w-5 text-amber-deep dark:text-amber-soft" />
                  </span>
                  <span>
                    <span className="block font-mono text-[10px] uppercase tracking-journal text-ink-700/50 dark:text-paper-100/40">
                      Based in
                    </span>
                    <span className="block text-sm font-medium text-ink-900 dark:text-paper-50">
                      Tampere, Finland · 61°N
                    </span>
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <ContactForm />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
