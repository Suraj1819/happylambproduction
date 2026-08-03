import { createFileRoute } from "@tanstack/react-router";
import { Linkedin, Instagram, Mail } from "lucide-react";
import { team, images } from "@/lib/site-data";
import { Container, Eyebrow, SectionTitle } from "@/components/site/ui-kit";
import { Stagger, StaggerItem, TiltCard, Reveal } from "@/components/site/motion-primitives";
import { FinalCta, PageHero } from "@/components/site/sections";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Our Team — Directors, DOPs & Producers | Orbit Studios" },
      { name: "description", content: "Meet the directors, cinematographers, photographers and producers behind Orbit Studios." },
      { property: "og:title", content: "Our Team — Directors, DOPs & Producers | Orbit Studios" },
      { property: "og:description", content: "A crew of directors, DOPs, photographers, editors and media strategists." },
    ],
  }),
  component: Team,
});

function Team() {
  return (
    <>
      <PageHero
        eyebrow="The Crew"
        title="People who make the frame"
        subtitle="Small, senior and permanently on set."
        image={images.svcFilm}
      />

      <section className="bg-background py-24 md:py-32">
        <Container>
          <Eyebrow>Leadership</Eyebrow>
          <SectionTitle className="mt-6">Meet the team</SectionTitle>
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {team.map((m) => (
              <StaggerItem key={m.name}>
                <TiltCard className="h-full">
                  <div className="group h-full overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft transition-shadow duration-500 hover:shadow-lift">
                    <div className="flex h-52 items-end bg-night p-8">
                      <span className="display text-6xl text-primary/40 transition-colors duration-500 group-hover:text-primary">
                        {m.name.split(" ").map((n) => n[0]).join("")}
                      </span>
                    </div>
                    <div className="p-8">
                      <h3 className="font-heading text-xl uppercase tracking-[0.04em]">{m.name}</h3>
                      <p className="mt-1 text-xs uppercase tracking-[0.18em] text-primary">{m.role}</p>
                      <p className="mt-4 text-sm text-muted-foreground">{m.bio}</p>
                      <div className="mt-6 flex gap-3 opacity-60 transition-opacity duration-300 group-hover:opacity-100">
                        <a href="#" aria-label={`${m.name} on LinkedIn`} className="grid size-9 place-items-center rounded-full border border-border hover:border-primary hover:text-primary"><Linkedin className="size-4" /></a>
                        <a href="#" aria-label={`${m.name} on Instagram`} className="grid size-9 place-items-center rounded-full border border-border hover:border-primary hover:text-primary"><Instagram className="size-4" /></a>
                        <a href="#" aria-label={`Email ${m.name}`} className="grid size-9 place-items-center rounded-full border border-border hover:border-primary hover:text-primary"><Mail className="size-4" /></a>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="bg-surface py-24 md:py-32">
        <Container className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <Eyebrow>Culture</Eyebrow>
            <SectionTitle className="mt-6">Set life, studio standards</SectionTitle>
            <p className="mt-8 text-lg text-muted-foreground">
              We run calm sets. Call sheets go out early, crews eat on time and the client always knows what
              frame we&apos;re on. Good work is a by-product of a well-run day.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <img src={images.heroSet} alt="Production crew on a lit set" loading="lazy" width={1920} height={1088} className="h-96 w-full rounded-[2rem] object-cover shadow-soft" />
          </Reveal>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}