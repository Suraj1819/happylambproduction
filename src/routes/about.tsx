import { createFileRoute } from "@tanstack/react-router";
import { images, milestones } from "@/lib/site-data";
import { Container, Cta, Eyebrow, SectionTitle } from "@/components/site/ui-kit";
import { Counter, Reveal, Stagger, StaggerItem } from "@/components/site/motion-primitives";
import { FinalCta, PageHero } from "@/components/site/sections";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Orbit Studios — Creative Production House" },
      { name: "description", content: "Our story, mission, process and the people behind Orbit Studios' advertising and film production work." },
      { property: "og:title", content: "About Orbit Studios — Creative Production House" },
      { property: "og:description", content: "Founded 2015. 100+ projects, 50+ brands, one production standard." },
    ],
  }),
  component: About,
});

const why = [
  { t: "One roof", d: "Direction, camera, photography, post and media — no vendor relay races." },
  { t: "Owned studio floor", d: "6,000 sq ft with cyclorama, tabletop bays and set-build space." },
  { t: "Budget discipline", d: "Transparent line budgets and zero-variance delivery on committed scopes." },
  { t: "Outcome obsessed", d: "Every frame is judged on the business result, not the showreel." },
];

const process = [
  { n: "01", t: "Brief & Discovery", d: "Business goal, audience, channel and constraints — before ideas." },
  { n: "02", t: "Concept & Boards", d: "Scripts, mood, references and a locked creative direction." },
  { n: "03", t: "Pre-Production", d: "Casting, recce, permits, schedules and a costed production plan." },
  { n: "04", t: "Production", d: "Cinema crews, controlled light and live client monitoring on set." },
  { n: "05", t: "Post Production", d: "Edit, grade, sound, retouch, VFX and multi-format masters." },
  { n: "06", t: "Launch & Learn", d: "Channel cutdowns, performance testing and iteration." },
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="Since 2015"
        title="A production house built for brands"
        subtitle="We started with one camera in a rented garage. Ten years on we produce national campaigns across ten industries — with the same obsession over the frame."
        image={images.heroSet}
      />

      <section className="bg-background py-24 md:py-32">
        <Container className="grid gap-16 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>Our Story</Eyebrow>
            <SectionTitle className="mt-6">Craft first, always</SectionTitle>
            <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
              Orbit Studios exists because good ideas kept dying in bad execution. We assembled directors,
              cinematographers, photographers, editors and media strategists into one team so nothing gets
              lost between the pitch deck and the final master.
            </p>
            <p className="mt-5 text-muted-foreground">
              Today we work with FMCG, furniture, beauty, real estate and financial brands — producing
              everything from 1000fps commercials to 400-SKU catalogues.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="grid gap-6 sm:grid-cols-2">
            {[
              { v: 100, s: "+", l: "Projects" },
              { v: 50, s: "+", l: "Brands" },
              { v: 10, s: "+", l: "Industries" },
              { v: 6000, s: "", l: "Sq ft studio" },
            ].map((s) => (
              <div key={s.l} className="rounded-[2rem] border border-border bg-surface p-8 shadow-soft">
                <div className="display text-5xl text-primary"><Counter to={s.v} suffix={s.s} /></div>
                <p className="mt-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">{s.l}</p>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      <section className="bg-surface py-24 md:py-32">
        <Container className="grid gap-8 md:grid-cols-2">
          <Reveal className="rounded-[2rem] bg-night p-10 text-primary-foreground shadow-soft">
            <p className="eyebrow text-primary">Mission</p>
            <p className="mt-5 font-heading text-2xl font-light leading-snug">
              Give every brand access to production quality usually reserved for the top ten spenders.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[2rem] border border-border bg-card p-10 shadow-soft">
            <p className="eyebrow text-primary">Vision</p>
            <p className="mt-5 font-heading text-2xl font-light leading-snug">
              To become India&apos;s most trusted creative production partner for national campaigns.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-background py-24 md:py-32">
        <Container>
          <Eyebrow>Timeline</Eyebrow>
          <SectionTitle className="mt-6">Ten years on set</SectionTitle>
          <Stagger className="mt-14 space-y-0">
            {milestones.map((m) => (
              <StaggerItem key={m.year}>
                <div className="grid gap-4 border-t border-border py-8 md:grid-cols-[160px_1fr_1.4fr] md:items-baseline">
                  <div className="display text-4xl text-primary">{m.year}</div>
                  <h3 className="font-heading text-lg uppercase tracking-[0.08em]">{m.title}</h3>
                  <p className="text-muted-foreground">{m.detail}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="bg-surface py-24 md:py-32">
        <Container>
          <Eyebrow>Production Process</Eyebrow>
          <SectionTitle className="mt-6">How a project runs</SectionTitle>
          <Stagger className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {process.map((p) => (
              <StaggerItem key={p.n}>
                <div className="h-full rounded-[2rem] glass p-8 shadow-soft transition-transform duration-500 hover:-translate-y-2">
                  <span className="display text-5xl text-primary/30">{p.n}</span>
                  <h3 className="mt-4 font-heading text-lg uppercase tracking-[0.08em]">{p.t}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{p.d}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="bg-background py-24 md:py-32">
        <Container>
          <Eyebrow>Why Orbit</Eyebrow>
          <SectionTitle className="mt-6">Reasons brands stay</SectionTitle>
          <Stagger className="mt-14 grid gap-6 md:grid-cols-2">
            {why.map((w) => (
              <StaggerItem key={w.t}>
                <div className="flex gap-6 rounded-[2rem] border border-border bg-card p-8 shadow-soft">
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-primary" />
                  <div>
                    <h3 className="font-heading text-lg uppercase tracking-[0.08em]">{w.t}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{w.d}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <div className="mt-14">
            <Cta to="/portfolio" variant="ghost">See the work</Cta>
          </div>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}