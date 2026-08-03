import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { projects, images } from "@/lib/site-data";
import { Container, Eyebrow, SectionTitle } from "@/components/site/ui-kit";
import { FinalCta, PageHero } from "@/components/site/sections";

export const Route = createFileRoute("/portfolio/")({
  head: () => ({
    meta: [
      { title: "Portfolio — Ad Films, Campaigns & Photography | Orbit Studios" },
      { name: "description", content: "Selected commercials, brand films, catalogue systems and performance campaigns produced by Orbit Studios." },
      { property: "og:title", content: "Portfolio — Ad Films, Campaigns & Photography | Orbit Studios" },
      { property: "og:description", content: "Case studies with real numbers: recall lift, ROAS, conversion and sell-through." },
    ],
  }),
  component: Portfolio,
});

const filters = ["All", "Film", "Photography", "Campaign"] as const;

function Portfolio() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const list = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <PageHero
        eyebrow="Selected Work"
        title="Work that earns attention"
        subtitle="Commercials, brand films, catalogue systems and always-on campaigns."
        image={images.work1}
      />

      <section className="bg-background py-24 md:py-32">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <Eyebrow>Portfolio</Eyebrow>
              <SectionTitle className="mt-6">Browse by craft</SectionTitle>
            </div>
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActive(f)}
                  className={`rounded-full px-6 py-3 font-heading text-xs uppercase tracking-[0.18em] transition-all duration-300 ${
                    active === f ? "bg-ember text-primary-foreground shadow-lift" : "border border-border text-muted-foreground hover:border-primary"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {list.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  to="/portfolio/$slug"
                  params={{ slug: p.slug }}
                  className="group relative block overflow-hidden rounded-[2rem] shadow-soft"
                >
                  <img src={p.image} alt={p.title} loading="lazy" width={1440} height={1080} className="h-[420px] w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/30 to-transparent opacity-90" />
                  <div className="absolute inset-x-0 bottom-0 p-8 text-primary-foreground">
                    <p className="eyebrow text-primary">{p.category} — {p.client}</p>
                    <h3 className="mt-3 font-heading text-2xl uppercase tracking-[0.04em]">{p.title}</h3>
                    <p className="mt-2 max-h-0 overflow-hidden text-sm text-primary-foreground/70 transition-all duration-500 group-hover:max-h-24">
                      {p.summary}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}