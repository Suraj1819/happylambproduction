import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import heroSet from "@/assets/hero-set.jpg";
import { services, projects, images } from "@/lib/site-data";
import { Container, Cta, Eyebrow, SectionTitle } from "@/components/site/ui-kit";
import { Counter, Reveal, Stagger, StaggerItem, TiltCard, WordReveal } from "@/components/site/motion-primitives";
import { FinalCta, HeroScene, LogoMarquee, TestimonialSlider } from "@/components/site/sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Orbit Studios — Advertising, Production & Brand Films" },
      {
        name: "description",
        content:
          "A premium advertising and production studio: ad films, product photography, corporate films, catalogue shoots and digital campaigns.",
      },
      { property: "og:title", content: "Orbit Studios — Advertising, Production & Brand Films" },
      {
        property: "og:description",
        content: "A premium advertising and production studio: ad films, product photography, corporate films, catalogue shoots and digital campaigns.",
      },
    ],
  }),
  component: Index,
});

const stats = [
  { value: 100, suffix: "+", label: "Projects delivered" },
  { value: 50, suffix: "+", label: "Brands served" },
  { value: 10, suffix: "+", label: "Industries" },
];

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-night text-primary-foreground">
        <img
          src={heroSet}
          alt="Cinema camera on a dolly on a production set"
          width={1920}
          height={1088}
          className="absolute inset-0 size-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/80 to-secondary/20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] opacity-90 lg:block">
          <HeroScene />
        </div>

        <Container className="relative pb-28 pt-40">
          <p className="eyebrow text-primary">Advertising • Production House • Est. 2015</p>
          <h1 className="display mt-8 max-w-5xl text-[clamp(3rem,9vw,8.5rem)]">
            <WordReveal text="Creating advertisements that build" />
            <span className="text-gradient-ember">
              <WordReveal text="powerful brands" />
            </span>
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-8 font-heading text-sm uppercase tracking-[0.28em] text-primary-foreground/60"
          >
            Premium Advertising • Production • Photography • Branding
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-12 flex flex-wrap gap-4"
          >
            <Cta to="/portfolio">View Portfolio</Cta>
            <Cta to="/contact" variant="light">Get Quote</Cta>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="mt-20 grid max-w-2xl grid-cols-3 gap-6 border-t border-white/10 pt-8"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div className="display text-4xl text-primary md:text-5xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-primary-foreground/50">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </Container>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-primary-foreground/50 md:flex"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <ArrowDown className="size-4" />
        </motion.div>
      </section>

      {/* TRUSTED BRANDS */}
      <section className="border-b border-border bg-background py-14">
        <Container className="mb-8">
          <p className="eyebrow text-muted-foreground">Trusted by brands across ten industries</p>
        </Container>
        <LogoMarquee />
      </section>

      {/* ABOUT PREVIEW */}
      <section className="bg-surface py-28 md:py-40">
        <Container className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <Eyebrow>The Studio</Eyebrow>
            <SectionTitle className="mt-6">
              We build brands <span className="text-gradient-ember">frame by frame</span>
            </SectionTitle>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Orbit Studios is a full-stack advertising and production house. Direction, cinematography,
              photography, post and performance media live under one roof — so the idea that leaves the
              room is the idea that ships.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="rounded-3xl glass p-6 shadow-soft">
                <p className="eyebrow text-primary">Mission</p>
                <p className="mt-3 text-sm text-muted-foreground">
                  Give every brand access to production quality usually reserved for the top ten spenders.
                </p>
              </div>
              <div className="rounded-3xl glass p-6 shadow-soft">
                <p className="eyebrow text-primary">Vision</p>
                <p className="mt-3 text-sm text-muted-foreground">
                  India&apos;s most trusted creative production partner for national campaigns.
                </p>
              </div>
            </div>
            <div className="mt-10">
              <Cta to="/about" variant="ghost">Our Story</Cta>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="grid grid-cols-2 gap-5">
            <img src={images.svcFilm} alt="Crew filming a corporate interview" loading="lazy" width={1024} height={1280} className="col-span-1 h-full w-full rounded-[2rem] object-cover shadow-soft" />
            <div className="flex flex-col gap-5">
              <img src={images.svcProduct} alt="Studio product photography" loading="lazy" width={1024} height={1280} className="h-56 w-full rounded-[2rem] object-cover shadow-soft" />
              <div className="flex-1 rounded-[2rem] bg-night p-8 text-primary-foreground shadow-soft">
                <div className="display text-6xl text-primary"><Counter to={100} suffix="+" /></div>
                <p className="mt-2 text-sm text-primary-foreground/60">Projects delivered since 2015</p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="bg-background py-28 md:py-40">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <Eyebrow>Capabilities</Eyebrow>
              <SectionTitle className="mt-6">What we produce</SectionTitle>
            </div>
            <Cta to="/services" variant="ghost">All Services</Cta>
          </div>

          <Stagger className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.slice(0, 6).map((s) => (
              <StaggerItem key={s.slug}>
                <TiltCard className="h-full">
                  <Link
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft transition-shadow duration-500 hover:shadow-lift"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={s.image}
                        alt={s.title}
                        loading="lazy"
                        width={1024}
                        height={1280}
                        className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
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

      {/* FEATURED PROJECTS */}
      <section className="bg-surface py-28 md:py-40">
        <Container>
          <Eyebrow>Selected Work</Eyebrow>
          <SectionTitle className="mt-6 max-w-3xl">Campaigns that moved numbers</SectionTitle>

          <div className="mt-16 space-y-8">
            {projects.slice(0, 3).map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.05}>
                <Link
                  to="/portfolio/$slug"
                  params={{ slug: p.slug }}
                  className="group relative block overflow-hidden rounded-[2.5rem] shadow-soft"
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    width={1440}
                    height={1080}
                    className="h-[380px] w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105 md:h-[520px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/40 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-8 text-primary-foreground md:p-12">
                    <p className="eyebrow text-primary">{p.category} — {p.client}</p>
                    <h3 className="display mt-4 text-[clamp(1.8rem,4.5vw,3.6rem)]">{p.title}</h3>
                    <p className="mt-3 max-w-xl text-sm text-primary-foreground/70">{p.summary}</p>
                    <div className="mt-6 flex flex-wrap gap-8">
                      {p.results.map((r) => (
                        <div key={r.label}>
                          <div className="font-heading text-2xl text-primary">{r.value}</div>
                          <div className="text-[11px] uppercase tracking-[0.18em] text-primary-foreground/50">{r.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-14">
            <Cta to="/portfolio">See Full Portfolio</Cta>
          </div>
        </Container>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-background py-28 md:py-36">
        <Container className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr]">
          <Reveal>
            <Eyebrow>Clients</Eyebrow>
            <SectionTitle className="mt-6">Kind words</SectionTitle>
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
