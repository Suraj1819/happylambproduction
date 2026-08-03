import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useEffect, useState, lazy, Suspense } from "react";
import { clientLogos, testimonials } from "@/lib/site-data";
import { Container } from "./ui-kit";

const Scene3D = lazy(() => import("./Scene3D"));

export function HeroScene() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return (
    <Suspense fallback={null}>
      <Scene3D />
    </Suspense>
  );
}

export function LogoMarquee({ tone = "light" }: { tone?: "light" | "dark" }) {
  const row = [...clientLogos, ...clientLogos];
  return (
    <div className="relative overflow-hidden py-4">
      <div className="flex w-max animate-marquee gap-16">
        {row.map((logo, i) => (
          <span
            key={`${logo}-${i}`}
            className={`display whitespace-nowrap text-3xl tracking-[0.14em] transition-colors duration-300 ${
              tone === "light" ? "text-ink/25 hover:text-primary" : "text-white/25 hover:text-primary"
            }`}
          >
            {logo}
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
    </div>
  );
}

export function TestimonialSlider() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % testimonials.length), 6000);
    return () => clearInterval(id);
  }, []);
  const t = testimonials[i] ?? testimonials[0]!;
  return (
    <div>
      <motion.blockquote
        key={i}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="font-heading text-[clamp(1.4rem,3.4vw,2.6rem)] font-light leading-tight"
      >
        “{t.quote}”
      </motion.blockquote>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
        <div>
          <p className="font-heading text-sm uppercase tracking-[0.18em]">{t.author}</p>
          <p className="mt-1 text-sm opacity-60">{t.role}</p>
        </div>
        <div className="flex gap-2">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              aria-label={`Testimonial ${idx + 1}`}
              onClick={() => setI(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${idx === i ? "w-10 bg-primary" : "w-4 bg-current opacity-30"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function FinalCta() {
  return (
    <section className="bg-night py-28 text-primary-foreground md:py-40">
      <Container className="text-center">
        <p className="eyebrow text-primary">Next Production</p>
        <h2 className="display mx-auto mt-6 max-w-4xl text-[clamp(2.6rem,7vw,6rem)]">
          Let&apos;s create something <span className="text-gradient-ember">extraordinary</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-primary-foreground/60">
          Tell us the brief. We&apos;ll come back with a plan, a schedule and a number.
        </p>
        <Link
          to="/contact"
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-ember px-10 py-5 font-heading text-sm uppercase tracking-[0.18em] text-primary-foreground shadow-lift transition-transform duration-300 hover:-translate-y-1"
        >
          Book Consultation →
        </Link>
      </Container>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-night pb-24 pt-44 text-primary-foreground md:pb-32 md:pt-56">
      {image && (
        <img
          src={image}
          alt=""
          aria-hidden
          className="absolute inset-0 size-full object-cover opacity-25"
          loading="lazy"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/70 to-transparent" />
      <Container className="relative">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="eyebrow text-primary"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="display mt-6 max-w-5xl text-[clamp(2.8rem,8vw,7rem)]"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 max-w-2xl text-lg text-primary-foreground/60"
          >
            {subtitle}
          </motion.p>
        )}
      </Container>
    </section>
  );
}