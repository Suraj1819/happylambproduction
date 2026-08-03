import { createFileRoute, notFound } from "@tanstack/react-router";
import { projects, type Project } from "@/lib/site-data";
import { Container, Cta, Eyebrow, SectionTitle } from "@/components/site/ui-kit";
import { Reveal } from "@/components/site/motion-primitives";
import { FinalCta, PageHero } from "@/components/site/sections";

export const Route = createFileRoute("/portfolio/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Project not found — Orbit Studios" }, { name: "robots", content: "noindex" }] };
    }
    const { project } = loaderData;
    return {
      meta: [
        { title: `${project.title} — Orbit Studios` },
        { name: "description", content: project.summary },
        { property: "og:title", content: `${project.title} — Orbit Studios` },
        { property: "og:description", content: project.summary },
      ],
    };
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { project } = Route.useLoaderData() as { project: Project };

  return (
    <>
      <PageHero eyebrow={`${project.category} — ${project.client}`} title={project.title} subtitle={project.summary} image={project.image} />

      <section className="bg-background py-24 md:py-32">
        <Container className="grid gap-14 lg:grid-cols-3">
          <Reveal>
            <p className="eyebrow text-primary">Client Objective</p>
            <p className="mt-5 text-muted-foreground">{project.objective}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="eyebrow text-primary">Challenges</p>
            <p className="mt-5 text-muted-foreground">{project.challenges}</p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="eyebrow text-primary">Production Process</p>
            <p className="mt-5 text-muted-foreground">
              Discovery, boards and recce, followed by a controlled shoot schedule and a full post pipeline —
              edit, grade, sound and multi-format delivery.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-surface py-24 md:py-32">
        <Container>
          <Eyebrow>Gallery</Eyebrow>
          <SectionTitle className="mt-6">Selected frames</SectionTitle>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {project.gallery.map((src, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <img src={src} alt={`${project.title} frame ${i + 1}`} loading="lazy" width={1440} height={1080} className="h-80 w-full rounded-[2rem] object-cover shadow-soft" />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-night py-24 text-primary-foreground md:py-32">
        <Container>
          <Eyebrow tone="light">Results</Eyebrow>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {project.results.map((r) => (
              <div key={r.label}>
                <div className="display text-6xl text-gradient-ember">{r.value}</div>
                <p className="mt-3 text-xs uppercase tracking-[0.2em] text-primary-foreground/50">{r.label}</p>
              </div>
            ))}
          </div>
          <blockquote className="mt-20 max-w-3xl font-heading text-2xl font-light leading-snug md:text-3xl">
            “{project.feedback.quote}”
          </blockquote>
          <p className="mt-5 text-sm uppercase tracking-[0.18em] text-primary-foreground/50">{project.feedback.author}</p>
          <div className="mt-12">
            <Cta to="/portfolio" variant="light">Back to portfolio</Cta>
          </div>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}