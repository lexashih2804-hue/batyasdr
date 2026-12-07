import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/utils/cn";

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("is-visible");
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function Ornament({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)} aria-hidden="true">
      <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold/70 sm:w-12" />
      <span className="h-1.5 w-1.5 rotate-45 border border-amber/80" />
      <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold/70 sm:w-12" />
    </div>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-amber/90 sm:text-[11px]", className)}>
      <span className="inline-block h-px w-6 bg-amber/60" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-4 font-display text-3xl leading-[1.1] text-cream sm:text-4xl lg:text-[2.9rem]">
          {title}
        </h2>
        {description ? (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-beige/75 sm:text-base">{description}</p>
        ) : null}
      </Reveal>
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  marker,
  icon,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  marker: string;
  icon: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden border-b border-gold/10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_120%_at_82%_-10%,rgba(224,163,68,0.13),transparent_62%)]" />
      <div className="pointer-events-none absolute -right-24 top-1/2 hidden h-80 w-80 -translate-y-1/2 rounded-full border border-gold/10 lg:block" />
      <div className="section-shell relative py-12 sm:py-16 lg:py-20">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <Reveal>
              <Eyebrow>{eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-5 max-w-4xl font-display text-[2.35rem] leading-[1.06] text-cream sm:text-5xl lg:text-6xl">
                {title}
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-beige/75 sm:text-base">
                {description}
              </p>
            </Reveal>
          </div>

          <Reveal delay={220} className="hidden lg:block">
            <div className="wood-panel grain gilded-frame relative flex h-40 w-40 flex-col justify-between overflow-hidden rounded-[2rem] border border-gold/25 p-5">
              <span className="relative z-10 text-[10px] font-semibold uppercase tracking-[0.24em] text-amber/90">
                {marker}
              </span>
              <div className="relative z-10 flex items-end justify-between">
                <div className="text-gold">{icon}</div>
                <span className="font-display text-3xl italic text-cream/35">42</span>
              </div>
              <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full border border-gold/15" />
              <div className="pointer-events-none absolute -bottom-10 -left-8 h-24 w-24 rounded-full bg-amber/10 blur-2xl" />
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
