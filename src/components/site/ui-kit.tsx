import { Link } from "@tanstack/react-router";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Magnetic } from "./motion-primitives";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1400px] px-6 md:px-10 xl:px-16", className)}>{children}</div>;
}

export function Eyebrow({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <span className={cn("eyebrow inline-flex items-center gap-3", tone === "light" ? "text-primary-foreground/70" : "text-muted-foreground")}>
      <span className="h-px w-8 bg-primary" />
      {children}
    </span>
  );
}

export function SectionTitle({ children, className }: { children: ReactNode; className?: string }) {
  return <h2 className={cn("display text-[clamp(2.4rem,6vw,5rem)]", className)}>{children}</h2>;
}

type CtaProps = {
  children: ReactNode;
  variant?: "solid" | "ghost" | "light";
  className?: string;
} & Omit<ComponentProps<typeof Link>, "children" | "className">;

export function Cta({ children, variant = "solid", className, ...rest }: CtaProps) {
  const styles = {
    solid: "bg-ember text-primary-foreground shadow-lift",
    ghost: "border border-border text-foreground hover:border-primary",
    light: "glass-dark text-primary-foreground hover:border-primary",
  }[variant];

  return (
    <Magnetic>
      <Link
        {...rest}
        className={cn(
          "group inline-flex items-center gap-3 rounded-full px-8 py-4 font-heading text-sm font-medium uppercase tracking-[0.16em] transition-all duration-300 hover:-translate-y-0.5",
          styles,
          className,
        )}
      >
        {children}
        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </Link>
    </Magnetic>
  );
}