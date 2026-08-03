import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { studio, services } from "@/lib/site-data";
import { Container } from "./ui-kit";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Work" },
  { to: "/clients", label: "Clients" },
  { to: "/team", label: "Team" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-500", scrolled ? "py-3" : "py-6")}>
      <Container>
        <div
          className={cn(
            "flex items-center justify-between rounded-full px-5 py-3 transition-all duration-500",
            "glass",
            scrolled ? "shadow-soft" : "",
          )}
        >
          <Link to="/" className="display text-2xl tracking-[0.12em]">
            <span className="text-foreground">ORBIT</span>
            <span className="text-primary">.</span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                className="font-heading text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-primary"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="hidden rounded-full bg-ember px-6 py-3 font-heading text-xs uppercase tracking-[0.18em] text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5 md:inline-flex"
            >
              Get Quote
            </Link>
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="grid size-11 place-items-center rounded-full border border-border lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="lg:hidden"
          >
            <Container>
              <div className="mt-3 flex flex-col gap-1 rounded-3xl glass p-4 shadow-soft">
                {nav.map((n) => (
                  <Link key={n.to} to={n.to} className="rounded-2xl px-4 py-3 font-heading text-sm uppercase tracking-[0.18em]">
                    {n.label}
                  </Link>
                ))}
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-night text-primary-foreground">
      <Container className="py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="display text-4xl">
              ORBIT<span className="text-primary">.</span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-primary-foreground/60">{studio.tagline}</p>
            <p className="mt-6 text-sm text-primary-foreground/60">{studio.address}</p>
          </div>
          <div>
            <p className="eyebrow text-primary">Services</p>
            <ul className="mt-5 space-y-2 text-sm text-primary-foreground/70">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link to="/services/$slug" params={{ slug: s.slug }} className="transition-colors hover:text-primary">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-primary">Contact</p>
            <ul className="mt-5 space-y-2 text-sm text-primary-foreground/70">
              <li><a href={`tel:${studio.phone.replace(/\s/g, "")}`} className="hover:text-primary">{studio.phone}</a></li>
              <li><a href={`mailto:${studio.email}`} className="hover:text-primary">{studio.email}</a></li>
              <li><Link to="/portfolio" className="hover:text-primary">Portfolio</Link></li>
              <li><Link to="/contact" className="hover:text-primary">Start a project</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-primary-foreground/40 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Orbit Studios. All rights reserved.</span>
          <span>Advertising • Production • Photography • Branding</span>
        </div>
      </Container>
    </footer>
  );
}

export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${studio.whatsapp}?text=${encodeURIComponent("Hi Orbit Studios, I'd like to discuss a project.")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 grid size-14 place-items-center rounded-full bg-success text-white shadow-lift transition-transform duration-300 hover:scale-110"
    >
      <MessageCircle className="size-6" />
    </a>
  );
}