import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Camera,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import { GALLERY, type PageId } from "@/data";
import { PageHero, Reveal } from "@/components/ui";
import { cn } from "@/utils/cn";

const ASPECT_CLASS: Record<string, string> = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
};

export function MomentsPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const next = useCallback(() => {
    setActive((current) => (current === null ? null : (current + 1) % GALLERY.length));
  }, []);
  const previous = useCallback(() => {
    setActive((current) =>
      current === null ? null : (current - 1 + GALLERY.length) % GALLERY.length,
    );
  }, []);

  useEffect(() => {
    if (active === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active, close, next, previous]);

  const current = active === null ? null : GALLERY[active];

  return (
    <div>
      <PageHero
        eyebrow="Семейный фотоальбом"
        title={
          <>
            Наши <span className="gold-text italic">моменты</span>
          </>
        }
        description="Не самые идеальные кадры, зато самые настоящие. Здесь смех, долгие вечера, пар над камнями и те самые разговоры, ради которых мы и собираемся."
        marker="09 кадров"
        icon={<Camera className="h-8 w-8" strokeWidth={1.4} />}
      />

      <section className="section-shell py-12 sm:py-16 lg:py-20">
        <Reveal>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/20 text-amber">
                <Camera className="h-4 w-4" strokeWidth={1.6} />
              </span>
              <p className="text-[11px] uppercase tracking-[0.2em] text-beige/50">
                {GALLERY.length} кадров · одна хорошая жизнь
              </p>
            </div>
            <p className="text-[11px] text-beige/40">Нажмите на фото, чтобы рассмотреть</p>
          </div>
        </Reveal>

        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {GALLERY.map((photo, index) => (
            <Reveal key={photo.id} delay={(index % 3) * 70} className="mb-4 break-inside-avoid">
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Открыть фото: ${photo.caption}`}
                className="group relative block w-full overflow-hidden rounded-2xl border border-gold/15 bg-wood text-left shadow-[0_18px_40px_-26px_rgba(0,0,0,0.9)] transition-all duration-500 hover:border-gold/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber/70"
              >
                <div className={cn("relative w-full overflow-hidden", ASPECT_CLASS[photo.aspect])}>
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#110c08]/95 via-[#110c08]/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-amber/0 mix-blend-overlay transition-colors duration-500 group-hover:bg-amber/10" />

                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
                    <span className="rounded-full border border-white/15 bg-black/25 px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.16em] text-cream/85 backdrop-blur-md">
                      {photo.tag}
                    </span>
                    <span className="grid h-7 w-7 place-items-center rounded-full border border-white/15 bg-black/25 text-cream/70 opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                      <Maximize2 className="h-3 w-3" />
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <h2 className="font-display text-lg leading-tight text-cream sm:text-xl">{photo.caption}</h2>
                    <div className="mt-2 flex items-center gap-1.5 text-[10px] text-beige/55">
                      <CalendarDays className="h-3 w-3 text-amber/80" />
                      {photo.date}
                    </div>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-gold/12 bg-white/[0.025] p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-lg text-cream">Это только начало альбома</p>
              <p className="mt-1.5 max-w-xl text-[12px] leading-relaxed text-beige/50">
                Самое ценное мы храним не в телефонах, а в памяти. Но эти кадры
                напоминают, как хорошо нам вместе.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("letter")}
              className="btn-ghost group shrink-0 border-gold/25"
            >
              К тёплым словам
              <ArrowRight className="h-4 w-4 text-amber transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </Reveal>
      </section>

      {/* Лайтбокс */}
      {current !== null && active !== null ? (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#0c0907]/94 p-4 backdrop-blur-xl sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Фотография: ${current.caption}`}
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Закрыть фотографию"
            className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full border border-gold/25 bg-ink/70 text-cream transition-colors hover:border-gold/60 hover:text-amber sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            className="relative flex w-full max-w-5xl flex-col"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between px-1 text-[10px] uppercase tracking-[0.2em] text-beige/55">
              <span>{current.tag}</span>
              <span>
                {active + 1} / {GALLERY.length}
              </span>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-gold/25 bg-wood">
              <img
                src={current.src}
                alt={current.alt}
                className="max-h-[62vh] w-full object-contain sm:max-h-[68vh]"
              />
              <button
                type="button"
                onClick={previous}
                aria-label="Предыдущее фото"
                className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-gold/25 bg-ink/65 text-cream backdrop-blur-md transition-colors hover:border-gold/60 hover:text-amber sm:left-4 sm:h-12 sm:w-12"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Следующее фото"
                className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-gold/25 bg-ink/65 text-cream backdrop-blur-md transition-colors hover:border-gold/60 hover:text-amber sm:right-4 sm:h-12 sm:w-12"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-end justify-between gap-3 px-1">
              <div>
                <h3 className="font-display text-xl text-cream sm:text-2xl">{current.caption}</h3>
                <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-beige/50">
                  <CalendarDays className="h-3 w-3 text-amber/80" />
                  {current.date}
                </div>
              </div>
              <div className="flex items-center gap-2 text-[10px] text-beige/35">
                <span className="hidden sm:inline">← → для навигации · Esc для закрытия</span>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
