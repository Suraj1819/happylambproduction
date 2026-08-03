import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { services, projects, type Service } from "@/lib/site-data";
import { Container, Cta, Eyebrow, SectionTitle } from "@/components/site/ui-kit";
import { Reveal, Stagger, StaggerItem } from "@/components/site/motion-primitives";
import { FinalCta, PageHero } from "@/components/site/sections";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Service not found — Orbit Studios" }, { name: "robots", content: "noindex" }] };
    }
    const { service } = loaderData;
    return {
      meta: [
        { title: `${service.title} — Orbit Studios` },
        { name: "description", content: service.short },
        { property: "og:title", content: `${service.title} — Orbit Studios` },
        { property: "og:description", content: service.short },
      ],
    };
  },
  component: ServicePage,
});

function ServicePage() {
  const { service } = Route.useLoaderData() as { service: Service };
  const related = projects.slice(0, 2);

  return (
    <>
      <PageHero eyebrow="Service" title={service.title} subtitle={service.short} image={service.image} />

      <section className="bg-background py-24 md:py-32">
        <Container className="grid gap-16 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <Eyebrow>Overview</Eyebrow>
            <p className="mt-8 font-heading text-2xl font-light leading-snug">{service.overview}</p>
            <div className="mt-10">
              <Cta to="/contact">Request a quote</Cta>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-[2rem] bg-night p-9 text-primary-foreground shadow-soft">
              <p className="eyebrow text-primary">Benefits</p>
              <ul className="mt-6 space-y-4">
                {service.benefits.map((b) => (
                  <li key={b} className="flex gap-4 text-sm text-primary-foreground/80">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-surface py-24 md:py-32">
        <Container>
          <Eyebrow>Process</Eyebrow>
          <SectionTitle className="mt-6">From brief to master</SectionTitle>
          <Stagger className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {service.process.map((p, i) => (
              <StaggerItem key={p.step}>
                <div className="h-full rounded-[2rem] glass p-8 shadow-soft">
                  <span className="display text-4xl text-primary/30">0{i + 1}</span>
                  <h3 className="mt-4 font-heading text-lg uppercase tracking-[0.08em]">{p.step}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{p.detail}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="bg-background py-24 md:py-32">
        <Container>
          <Eyebrow>Gallery</Eyebrow>
          <SectionTitle className="mt-6">Recent frames</SectionTitle>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[service.image, related[0]!.image, related[1]!.image].map((src, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <img src={src} alt={`${service.title} sample ${i + 1}`} loading="lazy" width={1024} height={1280} className="h-80 w-full rounded-[2rem] object-cover shadow-soft transition-transform duration-700 hover:scale-[1.02]" />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface py-24 md:py-32">
        <Container>
          <Eyebrow>Case Studies</Eyebrow>
          <SectionTitle className="mt-6">Proof of work</SectionTitle>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {related.map((p) => (
              <Link
                key={p.slug}
                to="/portfolio/$slug"
                params={{ slug: p.slug }}
                className="group relative overflow-hidden rounded-[2rem] shadow-soft"
              >
                <img src={p.image} alt={p.title} loading="lazy" width={1440} height={1080} className="h-80 w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8 text-primary-foreground">
                  <p className="eyebrow text-primary">{p.client}</p>
                  <h3 className="mt-3 font-heading text-2xl uppercase">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-background py-24 md:py-32">
        <Container className="max-w-3xl">
          <Eyebrow>FAQs</Eyebrow>
          <SectionTitle className="mt-6">Good questions</SectionTitle>
          <Accordion type="single" collapsible className="mt-10">
            {service.faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger className="text-left font-heading text-lg uppercase tracking-[0.04em]">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}