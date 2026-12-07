import { useState } from "react";
import { CalendarDays, Menu, X } from "lucide-react";
import { NAV_ITEMS, type PageId } from "@/data";
import { cn } from "@/utils/cn";

export function Header({
  page,
  onNavigate,
}: {
  page: PageId;
  onNavigate: (page: PageId) => void;
}) {
  const [open, setOpen] = useState(false);

  const navigate = (next: PageId) => {
    setOpen(false);
    onNavigate(next);
  };

  return (
    <header className="sticky top-0 z-40">
      <div className="border-b border-gold/10 bg-ink/85 backdrop-blur-xl supports-[backdrop-filter]:bg-ink/72">
        <div className="section-shell flex h-[70px] items-center justify-between gap-4 lg:h-20">
          <button
            type="button"
            onClick={() => navigate("home")}
            className="group flex shrink-0 items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-amber/60 rounded-2xl"
            aria-label="На главную"
          >
            <span className="relative grid h-11 w-11 place-items-center rounded-full border border-gold/40 bg-[radial-gradient(circle_at_30%_20%,#4a3220,#21160f)] shadow-[inset_0_1px_0_rgba(255,231,186,0.18)] transition-transform duration-300 group-hover:-rotate-6 sm:h-12 sm:w-12">
              <span className="absolute inset-[4px] rounded-full border border-dashed border-gold/25" />
              <span className="gold-text font-display text-lg leading-none sm:text-xl">42</span>
            </span>
            <span>
              <span className="block font-display text-lg leading-none text-cream sm:text-xl">Папа</span>
              <span className="mt-1 block text-[7px] font-semibold uppercase tracking-[0.22em] text-beige/50 sm:text-[8px]">
                Баня · Пенное · Любовь
              </span>
            </span>
          </button>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Основная навигация">
            {NAV_ITEMS.map((item) => {
              const active = item.id === page;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-3 py-2 text-[12.5px] font-medium transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber/60",
                    active ? "text-cream" : "text-beige/65 hover:text-cream",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-3 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-amber to-transparent transition-opacity duration-300",
                      active ? "opacity-100" : "opacity-0",
                    )}
                  />
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 rounded-full border border-gold/15 bg-white/[0.025] px-3.5 py-2 text-[11px] font-medium text-beige/75 xl:flex">
              <CalendarDays className="h-3.5 w-3.5 text-amber" strokeWidth={1.7} />
              7 декабря
            </div>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
              className="grid h-11 w-11 place-items-center rounded-full border border-gold/25 bg-white/[0.03] text-cream transition-colors hover:border-gold/50 lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-navigation"
          className="animate-fade-soft absolute inset-x-0 top-full border-b border-gold/15 bg-[#16120e] px-4 pb-5 pt-3 shadow-[0_24px_50px_rgba(0,0,0,0.65)] lg:hidden"
        >
          <div className="mx-auto flex max-w-xl flex-col">
            {NAV_ITEMS.map((item, index) => {
              const active = item.id === page;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between border-b border-white/[0.06] py-3.5 text-left text-[15px] transition-colors last:border-none",
                    active ? "text-amber" : "text-cream/80 hover:text-cream",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-[9px] font-semibold tracking-[0.18em] text-beige/35">
                      0{index + 1}
                    </span>
                    {item.label}
                  </span>
                  <span className={cn("h-1.5 w-1.5 rotate-45 border", active ? "border-amber bg-amber/30" : "border-gold/30")} />
                </button>
              );
            })}
            <div className="mt-4 flex items-center gap-2 text-[11px] text-beige/60">
              <CalendarDays className="h-3.5 w-3.5 text-amber" />
              7 декабря · хороший повод собраться
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
