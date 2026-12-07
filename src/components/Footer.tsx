import { ArrowUp, ArrowUpRight, CalendarDays, Flame, Heart } from "lucide-react";
import { QUICK_LINKS, type PageId } from "@/data";

export function Footer({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  const backToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative z-10 overflow-hidden border-t border-gold/12 bg-[#0f0b08]">
      <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-ember/[0.06] blur-[80px]" />
      <div className="section-shell relative pb-32 pt-12 sm:pb-28 sm:pt-14">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_0.8fr_0.85fr]">
          <div>
            <button
              type="button"
              onClick={() => onNavigate("home")}
              className="group flex items-center gap-3 text-left"
              aria-label="На главную"
            >
              <span className="relative grid h-12 w-12 place-items-center rounded-full border border-gold/35 bg-[radial-gradient(circle_at_30%_20%,#4a3220,#21160f)]">
                <span className="absolute inset-[4px] rounded-full border border-dashed border-gold/20" />
                <span className="gold-text font-display text-xl">42</span>
              </span>
              <span>
                <span className="block font-display text-xl text-cream">Папа</span>
                <span className="mt-0.5 block text-[7px] font-semibold uppercase tracking-[0.24em] text-beige/40">
                  Баня · Пенное · Любовь
                </span>
              </span>
            </button>
            <p className="mt-5 max-w-sm text-[12.5px] leading-relaxed text-beige/50">
              Семейный сайт, собранный из тёплых слов, хороших воспоминаний
              и правильного пара. Для человека, который у нас один такой.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/15 bg-white/[0.025] px-3.5 py-2 text-[10px] text-beige/65">
              <CalendarDays className="h-3.5 w-3.5 text-amber" strokeWidth={1.7} />
              7 декабря · навсегда хороший день
            </div>
          </div>

          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-amber/70">Куда дальше</p>
            <div className="mt-4 flex flex-col items-start gap-2.5">
              {QUICK_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className="group inline-flex items-center gap-2 text-[12px] text-beige/60 transition-colors hover:text-cream"
                >
                  <span className="h-1 w-1 rotate-45 border border-gold/40 transition-colors group-hover:bg-amber/60" />
                  {link.label}
                  <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-amber/70">Главное напутствие</p>
            <div className="wood-panel grain mt-4 overflow-hidden rounded-2xl border border-gold/20 p-5">
              <Flame className="h-4.5 w-4.5 text-amber" strokeWidth={1.6} />
              <p className="relative z-10 mt-3 font-display text-lg leading-snug text-cream">
                Лёгкого пара, <span className="italic text-gold">пап</span>.
                И пусть дома всегда будет тепло.
              </p>
              <p className="relative z-10 mt-3 text-[10px] text-beige/40">С любовью, твоя семья</p>
            </div>
            <button
              type="button"
              onClick={backToTop}
              className="mt-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-beige/40 transition-colors hover:text-amber"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              наверх
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-5 text-[10px] text-beige/30 sm:flex-row sm:items-center">
          <p>© 2026 · Сделано семьёй для лучшего папы</p>
          <p className="inline-flex items-center gap-1.5">
            С любовью и лёгким паром
            <Heart className="h-3 w-3 fill-amber/50 text-amber/50" />
          </p>
        </div>
      </div>
    </footer>
  );
}
