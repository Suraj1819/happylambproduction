import { createFileRoute, Link } from "@tanstack/react-router";
import { services, images } from "@/lib/site-data";
import { Container, Eyebrow, SectionTitle } from "@/components/site/ui-kit";
import { Stagger, StaggerItem, TiltCard } from "@/components/site/motion-primitives";
import { FinalCta, PageHero } from "@/components/site/sections";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Services — Ad Films, Photography & Digital | Orbit Studios" },
      { name: "description", content: "Corporate films, product photography, catalogue and furniture shoots, brand photography, AV and line production, digital and social marketing." },
      { property: "og:title", content: "Services — Ad Films, Photography & Digital | Orbit Studios" },
      { property: "og:description", content: "Ten production capabilities under one roof, from concept to master." },
    ],
  }),
  component: ServicesIndex,
});

function ServicesIndex() {
  return (
    <>
      <PageHero
        eyebrow="Capabilities"
        title="Everything a campaign needs"
        subtitle="Ten production services under one roof — briefed together, produced together, delivered together."
        image={images.svcFilm}
      />

      <section className="bg-background py-24 md:py-32">
        <Container>
          <Eyebrow>Services</Eyebrow>
          <SectionTitle className="mt-6">Pick a discipline</SectionTitle>
          <Stagger className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((s) => (
              <StaggerItem key={s.slug}>
                <TiltCard className="h-full">
                  <Link
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft transition-shadow duration-500 hover:shadow-lift"
                  >
                    <div className="relative h-52 overflow-hidden">
                      <img src={s.image} alt={s.title} loading="lazy" width={1024} height={1280} className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-secondary/70 to-transparent" />
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <h3 className="font-heading text-xl uppercase tracking-[0.06em]">{s.title}</h3>
                      <p className="mt-3 flex-1 text-sm text-muted-foreground">{s.short}</p>
                      <span className="mt-6 font-heading text-xs uppercase tracking-[0.2em] text-primary">Explore →</span>
                    </div>
                  </Link>
                </TiltCard>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}