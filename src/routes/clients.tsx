import { createFileRoute } from "@tanstack/react-router";
import { clientLogos, industries, projects, images } from "@/lib/site-data";
import { Container, Eyebrow, SectionTitle } from "@/components/site/ui-kit";
import { Reveal, Stagger, StaggerItem } from "@/components/site/motion-primitives";
import { FinalCta, LogoMarquee, PageHero, TestimonialSlider } from "@/components/site/sections";

export const Route = createFileRoute("/clients")({
  head: () => ({
    meta: [
      { title: "Clients & Industries — Orbit Studios" },
      { name: "description", content: "The brands and industries we produce for, with success stories and client testimonials." },
      { property: "og:title", content: "Clients & Industries — Orbit Studios" },
      { property: "og:description", content: "50+ brands across ten industries trust Orbit Studios with their production." },
    ],
  }),
  component: Clients,
});

function Clients() {
  return (
    <>
      <PageHero
        eyebrow="Partnerships"
        title="Brands we produce for"
        subtitle="From category leaders to challengers scaling their first national campaign."
        image={images.svcBrand}
      />

      <section className="bg-background py-20">
        <LogoMarquee />
      </section>

      <section className="bg-surface py-24 md:py-32">
        <Container>
          <Eyebrow>Industries</Eyebrow>
          <SectionTitle className="mt-6">Where we work</SectionTitle>
          <Stagger className="mt-12 flex flex-wrap gap-3">
            {industries.map((i) => (
              <StaggerItem key={i}>
                <span className="inline-flex rounded-full border border-border bg-card px-6 py-3 font-heading text-xs uppercase tracking-[0.18em] shadow-soft">
                  {i}
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="bg-background py-24 md:py-32">
        <Container>
          <Eyebrow>Success Stories</Eyebrow>
          <SectionTitle className="mt-6">Numbers, not adjectives</SectionTitle>
          <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
            {projects.slice(0, 3).map((p) => (
              <StaggerItem key={p.slug}>
                <div className="h-full rounded-[2rem] border border-border bg-card p-8 shadow-soft">
                  <p className="eyebrow text-primary">{p.client}</p>
                  <h3 className="mt-4 font-heading text-xl uppercase tracking-[0.04em]">{p.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{p.summary}</p>
                  <div className="mt-6 flex flex-wrap gap-6 border-t border-border pt-6">
                    {p.results.slice(0, 2).map((r) => (
                      <div key={r.label}>
                        <div className="font-heading text-2xl text-primary">{r.value}</div>
                        <div className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{r.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="bg-surface py-24 md:py-32">
        <Container className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr]">
          <Reveal>
            <Eyebrow>Testimonials</Eyebrow>
            <SectionTitle className="mt-6">In their words</SectionTitle>
            <p className="mt-6 text-sm text-muted-foreground">{clientLogos.length} brands and counting.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <TestimonialSlider />
          </Reveal>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}