import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { studio, services } from "@/lib/site-data";
import { Container, Eyebrow, SectionTitle } from "@/components/site/ui-kit";
import { Reveal } from "@/components/site/motion-primitives";
import { PageHero } from "@/components/site/sections";
import { images } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Orbit Studios — Start a Production" },
      { name: "description", content: "Tell us about your campaign. Studio in Mumbai, producing across India. Call, email or WhatsApp us." },
      { property: "og:title", content: "Contact Orbit Studios — Start a Production" },
      { property: "og:description", content: "Share your brief and get a plan, a schedule and a number." },
    ],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z.string().trim().min(7, "Please enter a valid phone number").max(20),
  email: z.string().trim().email("Enter a valid email").max(255),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  service: z.string().min(1, "Select a service"),
  budget: z.string().min(1, "Select a budget"),
  message: z.string().trim().min(10, "Tell us a little more").max(1000),
});

type FormValues = z.infer<typeof schema>;

const budgets = ["Under ₹2L", "₹2L – ₹5L", "₹5L – ₹15L", "₹15L+"];

const fieldClass =
  "w-full rounded-2xl border border-border bg-background px-5 py-4 text-sm outline-none transition-colors focus:border-primary";

function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    await new Promise((r) => setTimeout(r, 600));
    toast.success("Brief received", { description: `Thanks ${values.name}, we'll reply within one business day.` });
    reset();
  };

  return (
    <>
      <PageHero
        eyebrow="Start a project"
        title="Tell us the brief"
        subtitle="We'll come back with a plan, a schedule and a number — usually within one business day."
        image={images.svcDigital}
      />

      <section className="bg-background py-24 md:py-32">
        <Container className="grid gap-14 lg:grid-cols-[1.3fr_0.8fr]">
          <Reveal>
            <Eyebrow>Enquiry</Eyebrow>
            <SectionTitle className="mt-6">Project details</SectionTitle>
            <form onSubmit={handleSubmit(onSubmit)} className="mt-10 grid gap-5 sm:grid-cols-2" noValidate>
              <div>
                <input {...register("name")} placeholder="Name" className={fieldClass} />
                {errors.name && <p className="mt-2 text-xs text-destructive">{errors.name.message}</p>}
              </div>
              <div>
                <input {...register("phone")} placeholder="Phone" className={fieldClass} />
                {errors.phone && <p className="mt-2 text-xs text-destructive">{errors.phone.message}</p>}
              </div>
              <div>
                <input {...register("email")} placeholder="Email" className={fieldClass} />
                {errors.email && <p className="mt-2 text-xs text-destructive">{errors.email.message}</p>}
              </div>
              <div>
                <input {...register("company")} placeholder="Company" className={fieldClass} />
              </div>
              <div>
                <select {...register("service")} defaultValue="" className={fieldClass}>
                  <option value="" disabled>Required service</option>
                  {services.map((s) => (
                    <option key={s.slug} value={s.title}>{s.title}</option>
                  ))}
                </select>
                {errors.service && <p className="mt-2 text-xs text-destructive">{errors.service.message}</p>}
              </div>
              <div>
                <select {...register("budget")} defaultValue="" className={fieldClass}>
                  <option value="" disabled>Budget</option>
                  {budgets.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
                {errors.budget && <p className="mt-2 text-xs text-destructive">{errors.budget.message}</p>}
              </div>
              <div className="sm:col-span-2">
                <textarea {...register("message")} rows={5} placeholder="Tell us about the project" className={fieldClass} />
                {errors.message && <p className="mt-2 text-xs text-destructive">{errors.message.message}</p>}
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="sm:col-span-2 inline-flex items-center justify-center gap-3 rounded-full bg-ember px-10 py-5 font-heading text-sm uppercase tracking-[0.18em] text-primary-foreground shadow-lift transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-60"
              >
                {isSubmitting ? "Sending…" : "Send Enquiry →"}
              </button>
            </form>
          </Reveal>

          <Reveal delay={0.1} className="space-y-6">
            <div className="rounded-[2rem] bg-night p-9 text-primary-foreground shadow-soft">
              <p className="eyebrow text-primary">Studio</p>
              <ul className="mt-6 space-y-5 text-sm text-primary-foreground/75">
                <li className="flex gap-4"><MapPin className="size-5 shrink-0 text-primary" />{studio.address}</li>
                <li className="flex gap-4"><Phone className="size-5 shrink-0 text-primary" /><a href={`tel:${studio.phone.replace(/\s/g, "")}`}>{studio.phone}</a></li>
                <li className="flex gap-4"><Mail className="size-5 shrink-0 text-primary" /><a href={`mailto:${studio.email}`}>{studio.email}</a></li>
              </ul>
              <a
                href={`https://wa.me/${studio.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-success px-7 py-4 font-heading text-xs uppercase tracking-[0.18em] text-white"
              >
                <MessageCircle className="size-4" /> WhatsApp us
              </a>
            </div>
            <div className="overflow-hidden rounded-[2rem] shadow-soft">
              <iframe
                title="Orbit Studios location"
                src="https://www.google.com/maps?q=Film%20City%20Road%20Andheri%20East%20Mumbai&output=embed"
                className="h-80 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}