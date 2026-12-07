import { useState, type MouseEvent } from "react";
import {
  Beer,
  Check,
  Flame,
  Gift,
  Sparkles,
  Star,
  Thermometer,
} from "lucide-react";
import { COUPONS, PREDICTIONS } from "@/data";
import { burstAt } from "@/lib/celebrate";
import { PageHero, Reveal, SectionHeading } from "@/components/ui";
import { cn } from "@/utils/cn";

const STORAGE_KEY = "papa42-activated-coupons";

function readActivatedCoupons(): string[] {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    const parsed: unknown = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function BanyaPage() {
  const [predictionIndex, setPredictionIndex] = useState<number | null>(null);
  const [pours, setPours] = useState(0);
  const [steamKey, setSteamKey] = useState(0);
  const [activated, setActivated] = useState<string[]>(readActivatedCoupons);

  const temperature = Math.min(100, 60 + pours * 5);

  const getTemperatureLabel = () => {
    if (predictionIndex === null) return "Пока только разогреваемся";
    if (temperature < 75) return "Пар мягкий, но уверенный";
    if (temperature < 90) return "Хороший пар. Можно поддать ещё";
    if (temperature < 100) return "Почти по-нашему. Ещё чуть-чуть";
    return "Вот это по-нашему!";
  };

  const makePrediction = () => {
    let nextIndex = Math.floor(Math.random() * PREDICTIONS.length);
    if (PREDICTIONS.length > 1 && nextIndex === predictionIndex) {
      nextIndex = (nextIndex + 1) % PREDICTIONS.length;
    }
    setPredictionIndex(nextIndex);
    setPours((value) => Math.min(8, value + 1));
    setSteamKey((value) => value + 1);
  };

  const activateCoupon = (id: string, event: MouseEvent<HTMLButtonElement>) => {
    if (activated.includes(id)) return;

    const rect = event.currentTarget.getBoundingClientRect();
    burstAt(
      (rect.left + rect.width / 2) / window.innerWidth,
      (rect.top + rect.height / 2) / window.innerHeight,
    );

    const next = [...activated, id];
    setActivated(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* Если localStorage недоступен, купон всё равно активируется в этой сессии. */
    }
  };

  return (
    <div>
      <PageHero
        eyebrow="Жарко и по делу"
        title={
          <>
            Банный <span className="gold-text italic">интерактив</span>
          </>
        }
        description="Здесь всё устроено правильно: сначала пар нашёпчет, что ждёт тебя в 42-м году, а потом семья вручит купоны. Активировать — обязательно."
        marker="100°C тепла"
        icon={<Flame className="h-8 w-8" strokeWidth={1.4} />}
      />

      {/* ПРЕДСКАЗАНИЕ */}
      <section className="section-shell py-12 sm:py-16 lg:py-20">
        <Reveal>
          <div className="glass-panel gilded-frame relative overflow-hidden rounded-[1.75rem] p-4 sm:rounded-[2rem] sm:p-6 lg:p-8">
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-amber/[0.06] blur-3xl" />
            <div className="grid gap-4 lg:grid-cols-[0.82fr_1.18fr] lg:gap-6">
              {/* Парная */}
              <div className="wood-panel grain relative min-h-[300px] overflow-hidden rounded-2xl border border-gold/20 p-6 sm:p-7">
                <div key={steamKey} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((puff) => (
                    <span
                      key={`${steamKey}-${puff}`}
                      className="absolute bottom-1/3 rounded-full bg-gradient-to-t from-transparent via-cream/20 to-transparent blur-xl"
                      style={{
                        left: `${12 + puff * 18}%`,
                        width: `${44 + puff * 9}px`,
                        height: `${70 + puff * 14}px`,
                        animation: `steam-puff 1.8s ease-out ${puff * 0.16}s both`,
                      }}
                    />
                  ))}
                </div>

                <div className="relative z-10 flex items-center justify-between">
                  <p className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-amber/80">
                    <Thermometer className="h-3.5 w-3.5" />
                    парилка
                  </p>
                  <span className="rounded-full border border-white/10 bg-black/20 px-2.5 py-1 text-[8px] uppercase tracking-[0.15em] text-cream/50">
                    № 42
                  </span>
                </div>

                <div className="relative z-10 mt-10 sm:mt-14">
                  <div className="flex items-end gap-1">
                    <span className="gold-text font-display text-[4.6rem] leading-none sm:text-[5.4rem]">{temperature}</span>
                    <span className="mb-2 text-xl text-cream/60">°C</span>
                  </div>
                  <p className="mt-2 text-[12px] text-beige/55">{getTemperatureLabel()}</p>

                  <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/[0.08]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-ember via-amber to-foam shadow-[0_0_18px_rgba(224,163,68,0.5)] transition-[width] duration-700 ease-out"
                      style={{ width: `${temperature}%` }}
                    />
                  </div>
                  <div className="mt-2 flex justify-between text-[8px] uppercase tracking-[0.16em] text-beige/35">
                    <span>60° разогрев</span>
                    <span>100° по-нашему</span>
                  </div>
                </div>

                <div className="relative z-10 mt-8 flex items-center gap-2 border-t border-white/[0.08] pt-4 text-[10px] text-beige/45">
                  <Sparkles className="h-3.5 w-3.5 text-amber/70" />
                  Поддач за сеанс: <span className="font-semibold text-cream/80">{pours}</span>
                </div>
              </div>

              {/* Предсказание */}
              <div className="flex min-h-[300px] flex-col justify-between rounded-2xl border border-gold/10 bg-black/15 p-6 sm:p-8">
                <div>
                  <p className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-amber/80">
                    <span className="h-px w-4 bg-amber/60" />
                    предсказание на 42-й год
                  </p>

                  {predictionIndex === null ? (
                    <div className="mt-8">
                      <p className="font-display text-[1.9rem] leading-tight text-cream/35 sm:text-[2.3rem]">
                        Пар пока молчит...
                      </p>
                      <p className="mt-3 max-w-md text-[13px] leading-relaxed text-beige/50">
                        Хорошие предсказания не торопятся. Поддай парку — и всё
                        узнаешь. Обещаем: только добрые новости и правильные градусы.
                      </p>
                    </div>
                  ) : (
                    <div key={predictionIndex} className="animate-fade-soft mt-6">
                      <p className="font-display text-[1.55rem] leading-[1.3] text-cream sm:text-[2rem]">
                        «{PREDICTIONS[predictionIndex]}»
                      </p>
                      <p className="mt-5 flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-beige/40">
                        <span className="h-1 w-1 rounded-full bg-amber" />
                        семейный прогноз · проверено любовью
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={makePrediction}
                    className="btn-gold group w-full justify-between px-5 py-3.5 sm:px-6"
                  >
                    <span className="relative z-10 flex items-center gap-3">
                      <Flame className="h-4.5 w-4.5" strokeWidth={1.9} />
                      <span className="text-left">
                        <span className="block text-[13px] font-extrabold leading-tight sm:text-sm">Поддать парку!</span>
                        <span className="block text-[9px] font-semibold uppercase tracking-[0.12em] opacity-70">
                          {predictionIndex === null ? "узнать предсказание на год" : "ещё одно предсказание"}
                        </span>
                      </span>
                    </span>
                    <Sparkles className="relative z-10 h-4 w-4 transition-transform group-hover:rotate-12" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* КУПОНЫ */}
      <section className="border-t border-gold/10 bg-[#17120e]/60 py-14 sm:py-18 lg:py-20">
        <div className="section-shell">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <SectionHeading
              eyebrow="Подарки, которые уже твои"
              title={<>Купоны от <span className="gold-text italic">семьи</span></>}
              description="Ничего не нужно печатать и вырезать. Просто нажми «Активировать» — и считай, что мы уже всё устроили."
            />
            <Reveal delay={120}>
              <span className="hidden items-center gap-2 rounded-full border border-gold/15 px-4 py-2 text-[10px] uppercase tracking-[0.16em] text-beige/55 sm:inline-flex">
                <Gift className="h-3.5 w-3.5 text-amber" />
                Бессрочный абонемент
              </span>
            </Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {COUPONS.map((coupon, index) => {
              const isActivated = activated.includes(coupon.id);
              return (
                <Reveal key={coupon.id} delay={index * 80}>
                  <article
                    className={cn(
                      "paper-texture relative flex h-full flex-col overflow-hidden rounded-2xl border p-5 text-[#3c2a1b] shadow-[0_24px_55px_-30px_rgba(0,0,0,0.9)] transition-all duration-500 sm:p-6",
                      isActivated
                        ? "border-[#b98a45] ring-1 ring-[#a87532]/40"
                        : "border-[#c7ab80]/70 hover:-translate-y-1 hover:border-[#a87c43]",
                    )}
                  >
                    {/* Перфорация по краям */}
                    <span className="pointer-events-none absolute -left-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-ink" />
                    <span className="pointer-events-none absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-ink" />

                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="grid h-11 w-11 place-items-center rounded-xl border border-[#9d7846]/45 bg-[#9d7846]/10 text-[#8b5b22]">
                          <coupon.icon className="h-5 w-5" strokeWidth={1.6} />
                        </span>
                        <div>
                          <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-[#96794f]">купон семьи</p>
                          <p className="mt-0.5 text-[10px] font-semibold tabular-nums text-[#7a5b35]">№ 042-0{index + 1}</p>
                        </div>
                      </div>
                      {isActivated ? (
                        <span className="animate-stamp grid h-11 w-11 rotate-[-8deg] place-items-center rounded-full border-2 border-[#a06328]/55 text-center text-[#a06328]">
                          <span>
                            <Check className="mx-auto h-2.5 w-2.5" strokeWidth={3} />
                            <span className="mt-0.5 block text-[6.5px] font-extrabold uppercase tracking-[0.1em]">
                              ок
                            </span>
                          </span>
                        </span>
                      ) : (
                        <span className="grid h-9 w-9 place-items-center rounded-full border border-[#9d7846]/30">
                          <span className="font-display text-[11px] italic text-[#96794f]">42</span>
                        </span>
                      )}
                    </div>

                    <h3 className="mt-5 font-display text-[1.35rem] leading-tight text-[#3a2515] sm:text-[1.55rem]">
                      {coupon.title}
                    </h3>
                    <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#54402a]">{coupon.description}</p>
                    <p className="mt-4 rounded-lg border border-[#a8814c]/30 bg-[#9d7846]/[0.09] px-3.5 py-3 text-[11.5px] italic leading-relaxed text-[#664b2d]">
                      {coupon.detail}
                    </p>

                    <div className="mt-auto pt-5">
                      <div className="mb-4 flex items-center justify-between border-t border-dashed border-[#a8814c]/45 pt-3 text-[8px] uppercase tracking-[0.12em] text-[#8d7049]">
                        <span>действует бессрочно</span>
                        <span>предъявитель: папа</span>
                      </div>

                      <button
                        type="button"
                        onClick={(event) => activateCoupon(coupon.id, event)}
                        disabled={isActivated}
                        className={cn(
                          "group flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[11px] font-bold uppercase tracking-[0.12em] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5b22]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#ecdec5]",
                          isActivated
                            ? "cursor-default border border-[#8b5b22]/25 bg-[#8b5b22]/10 text-[#795323]"
                            : "bg-[#3b2718] text-[#f4e9d8] shadow-[0_8px_20px_-10px_rgba(59,39,24,0.9)] hover:bg-[#523722]",
                        )}
                      >
                        {isActivated ? (
                          <>
                            <Check className="h-3.5 w-3.5" strokeWidth={2.4} />
                            Активирован
                          </>
                        ) : (
                          <>
                            <Star className="h-3.5 w-3.5 transition-transform group-hover:rotate-12" />
                            Активировать
                          </>
                        )}
                      </button>
                    </div>

                    {isActivated ? (
                      <div className="animate-fade-soft mt-2.5 flex items-center justify-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.16em] text-[#8b5b22]">
                        <span className="h-px w-4 bg-[#a06328]/40" />
                        семья подтверждает · 7 декабря
                        <span className="h-px w-4 bg-[#a06328]/40" />
                      </div>
                    ) : null}
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal>
            <div className="mt-6 flex flex-col items-start gap-3 rounded-2xl border border-gold/12 bg-white/[0.025] px-5 py-4 text-[11px] leading-relaxed text-beige/45 sm:flex-row sm:items-center sm:gap-4">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-gold/20 text-amber">
                <Beer className="h-4 w-4" strokeWidth={1.6} />
              </span>
              <p>
                <span className="font-semibold text-cream/70">Условия простые:</span>{" "}
                купоны именные, но предъявлять их можно только папе. Действуют
                бессрочно. Мы торжественно обещаем всё устроить — без мелкого шрифта.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
