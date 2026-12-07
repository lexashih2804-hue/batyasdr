import { ArrowRight, Beer, Flame, Leaf, Volume2 } from "lucide-react";
import { CHORUS_START_SECONDS } from "@/config";
import { cn } from "@/utils/cn";

const SAUNA_PHOTO =
  "https://images.pexels.com/photos/7598370/pexels-photo-7598370.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1300&w=2000";

export function Intro({
  opening,
  onOpen,
}: {
  opening: boolean;
  onOpen: () => void;
}) {
  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] overflow-hidden",
        opening && "pointer-events-none",
      )}
      role="dialog"
      aria-modal="true"
      aria-label="Поздравление для папы"
    >
      {/* Две половинки «банной двери»: на входе — одна фотография, при открытии разъезжаются. */}
      <div
        className={cn(
          "absolute inset-y-0 left-0 w-1/2 overflow-hidden border-r border-gold/30 transition-transform duration-[1100ms] ease-[cubic-bezier(.76,0,.24,1)]",
          opening ? "-translate-x-full" : "translate-x-0",
        )}
      >
        <div
          className="absolute inset-0 scale-[1.02] bg-cover bg-left bg-no-repeat"
          style={{ backgroundImage: `url(${SAUNA_PHOTO})` }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,10,8,0.9),rgba(20,15,11,0.72))]" />
        <div className="wood-panel grain absolute inset-0 opacity-70" />
        <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-gold/70 to-transparent" />
        <div className="absolute left-5 top-5 h-14 w-14 rounded-full border border-gold/20 sm:left-8 sm:top-8" />
        <div className="absolute bottom-8 left-6 hidden font-display text-[11px] uppercase tracking-[0.34em] text-cream/35 sm:block">
          Баня · Пар · Свои
        </div>
      </div>

      <div
        className={cn(
          "absolute inset-y-0 right-0 w-1/2 overflow-hidden border-l border-gold/30 transition-transform duration-[1100ms] ease-[cubic-bezier(.76,0,.24,1)]",
          opening ? "translate-x-full" : "translate-x-0",
        )}
      >
        <div
          className="absolute inset-0 scale-[1.02] bg-cover bg-right bg-no-repeat"
          style={{ backgroundImage: `url(${SAUNA_PHOTO})` }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(270deg,rgba(14,10,8,0.9),rgba(20,15,11,0.72))]" />
        <div className="wood-panel grain absolute inset-0 opacity-70" />
        <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-gold/70 to-transparent" />
        <div className="absolute right-5 top-5 h-14 w-14 rounded-full border border-gold/20 sm:right-8 sm:top-8" />
        <div className="absolute bottom-8 right-6 hidden font-display text-[11px] uppercase tracking-[0.34em] text-cream/35 sm:block">
          Пенное · Тепло · 42
        </div>
      </div>

      {/* Тёплые блики и пар поверх фона */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-[2] h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 animate-soft-glow rounded-full bg-amber/15 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 z-[2] h-64 w-64 rounded-full bg-ember/20 blur-[90px]" />
      <div className="pointer-events-none absolute left-[20%] top-[24%] z-[2] h-40 w-24 animate-steam rounded-full bg-gradient-to-t from-transparent via-beige/10 to-transparent blur-2xl" />
      <div className="pointer-events-none absolute right-[18%] top-[34%] z-[2] h-52 w-28 animate-steam rounded-full bg-gradient-to-t from-transparent via-cream/10 to-transparent blur-2xl [animation-delay:3s]" />

      <div
        className={cn(
          "relative z-10 flex h-full w-full flex-col overflow-y-auto transition-all duration-500 ease-out",
          opening ? "pointer-events-none -translate-y-3 scale-[0.98] opacity-0" : "translate-y-0 scale-100 opacity-100",
        )}
      >
        <div className="flex min-h-full flex-col items-center justify-center px-5 py-10 sm:px-8 sm:py-12">
          <div className="w-full max-w-[680px] text-center">
            <div className="mx-auto mb-7 grid h-[74px] w-[74px] place-items-center rounded-full border border-gold/45 bg-[radial-gradient(circle_at_30%_20%,#4d3421,#1d140e)] shadow-[0_0_60px_-10px_rgba(224,163,68,0.45),inset_0_1px_0_rgba(255,231,186,0.2)] sm:mb-8 sm:h-[86px] sm:w-[86px]">
              <div className="relative grid h-[60px] w-[60px] place-items-center rounded-full border border-dashed border-gold/30 sm:h-[70px] sm:w-[70px]">
                <span className="gold-text font-display text-[28px] leading-none sm:text-[34px]">42</span>
                <Flame className="absolute -right-2 -top-1 h-4 w-4 text-amber/80" strokeWidth={1.5} />
              </div>
            </div>

            <div className="mb-4 flex items-center justify-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-amber/85 sm:text-[11px]">
              <span className="h-px w-7 bg-amber/40" />
              7 декабря · день рождения
              <span className="h-px w-7 bg-amber/40" />
            </div>

            <h1 className="font-display text-[3.35rem] leading-[0.98] text-cream sm:text-[5rem] lg:text-[5.25rem]">
              <span className="block">Папе <span className="gold-text italic">42!</span></span>
              <span className="mt-3 block text-[2rem] font-normal italic leading-tight text-cream/90 sm:mt-4 sm:text-[2.7rem]">
                Готов задать жару?
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-md text-[13px] leading-relaxed text-beige/70 sm:mt-6 sm:text-[15px]">
              Внутри — тёплые слова, наши моменты и много пара.
              <br className="hidden sm:block" /> Со звуком будет жарче.
            </p>

            <div className="mt-8 sm:mt-10">
              <button
                type="button"
                onClick={onOpen}
                className="btn-gold gold-shine group w-full max-w-[330px] px-7 py-4 text-[15px] sm:w-auto sm:px-10 sm:py-[18px] sm:text-base"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  Открыть поздравление
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.8} />
                </span>
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[10px] text-beige/55 sm:text-[11px]">
              <span className="inline-flex items-center gap-1.5">
                <Volume2 className="h-3.5 w-3.5 text-amber/80" />
                Пятёрка — «42» · припев с 0:{CHORUS_START_SECONDS}
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-beige/30 sm:block" />
              <span className="inline-flex items-center gap-1.5">
                <Beer className="h-3.5 w-3.5 text-amber/80" />
                Хорошее пенное уже ждёт
              </span>
            </div>
          </div>

          <div className="mt-10 flex w-full max-w-3xl items-center justify-between gap-4 text-[9px] uppercase tracking-[0.2em] text-cream/30 sm:mt-12 sm:text-[10px]">
            <span className="inline-flex items-center gap-2">
              <Leaf className="h-3.5 w-3.5 text-amber/50" />
              Лёгкого пара
            </span>
            <span className="hidden sm:inline">Сделано с любовью семьёй</span>
            <span>7 · XII</span>
          </div>
        </div>
      </div>
    </div>
  );
}
