import {
  ArrowRight,
  ArrowUpRight,
  Beer,
  CalendarDays,
  Flame,
  HeartHandshake,
  Leaf,
  Quote,
  Sparkles,
} from "lucide-react";
import { QUICK_LINKS, STATS, type PageId } from "@/data";
import { Eyebrow, Reveal, SectionHeading } from "@/components/ui";

const HERO_SAUNA =
  "https://images.pexels.com/photos/7598370/pexels-photo-7598370.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1100&w=900";
const BEER_PHOTO =
  "https://images.pexels.com/photos/35409269/pexels-photo-35409269.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400";
const FAMILY_PHOTO =
  "https://images.pexels.com/photos/8841351/pexels-photo-8841351.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000";

const STEPS = [
  {
    icon: Flame,
    title: "Сначала — хорошенько прогреть",
    text: "Баня, правильный пар и обязательная тишина, пока камни набирают характер.",
  },
  {
    icon: Beer,
    title: "Потом — лучшее пенное на стол",
    text: "Холодное, янтарное, с правильной закуской. И никакого «давай потом».",
  },
  {
    icon: HeartHandshake,
    title: "И главное — собрать своих",
    text: "Тех, с кем даже молчать хорошо. То есть всю нашу компанию.",
  },
];

export function HomePage({
  onNavigate,
  onCelebrate,
}: {
  onNavigate: (page: PageId) => void;
  onCelebrate: () => void;
}) {
  const handleHeat = () => {
    onCelebrate();
    onNavigate("banya");
  };

  return (
    <div>
      {/* ——— ПЕРВЫЙ ЭКРАН ——— */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-ember/10 blur-[100px]" />
        <div className="section-shell relative grid gap-12 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 lg:py-24">
          <div>
            <Reveal>
              <Eyebrow>7 декабря · день рождения</Eyebrow>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-5 font-display text-[2.68rem] leading-[1.03] text-cream sm:text-6xl lg:text-[4.5rem] xl:text-[5rem]">
                С Днём
                <br />
                Рождения,
                <br />
                <span className="gold-text italic">Папа!</span>
                <span className="mt-5 flex items-center gap-4 sm:mt-6">
                  <span className="text-[1.45rem] font-normal not-italic tracking-tight text-cream/80 sm:text-3xl">42 года</span>
                  <span className="h-px flex-1 bg-gradient-to-r from-gold/45 to-transparent" />
                </span>
              </h1>
            </Reveal>

            <Reveal delay={150}>
              <p className="mt-6 max-w-lg text-sm leading-7 text-beige/75 sm:text-[15px]">
                Человеку, который умеет всё: держать семью, чинить этот мир
                своими руками и превращать обычный вечер в хорошую историю.
                С днём рождения, наш главный по пару и душевному теплу.
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button type="button" onClick={handleHeat} className="btn-gold gold-shine group">
                  <span className="relative z-10 flex items-center gap-2.5">
                    <Flame className="h-4 w-4" strokeWidth={2} />
                    Задать жару!
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </button>
                <button type="button" onClick={() => onNavigate("letter")} className="btn-ghost group">
                  Прочитать поздравление
                  <ArrowUpRight className="h-4 w-4 text-amber transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </div>
            </Reveal>

            <Reveal delay={280}>
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-medium uppercase tracking-[0.16em] text-beige/45 sm:text-[11px]">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber/80" />
                  42 года выдержки
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber/80" />
                  100°C тепла
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber/80" />
                  7 декабря
                </span>
              </div>
            </Reveal>
          </div>

          {/* Фотокарточка героя */}
          <Reveal delay={180} className="relative mx-auto w-full max-w-[440px] lg:mx-0 lg:justify-self-end">
            <div className="relative">
              <div className="pointer-events-none absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(224,163,68,0.16),transparent_65%)] blur-2xl" />
              <span className="pointer-events-none absolute -right-6 -top-12 select-none font-display text-[9rem] italic leading-none text-cream/[0.035] sm:text-[12rem]">
                42
              </span>

              <div className="animate-gentle relative overflow-hidden rounded-[1.7rem] border border-gold/25 bg-wood p-2.5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] [--tilt:1.8deg]">
                <div className="grain relative overflow-hidden rounded-[1.25rem]">
                  <img
                    src={HERO_SAUNA}
                    alt="Тёплая деревянная парная с мягким янтарным светом"
                    className="h-[350px] w-full object-cover sm:h-[430px] lg:h-[480px]"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#130d08]/95 via-[#130d08]/15 to-transparent" />
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
                    <span className="rounded-full border border-white/15 bg-black/25 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-cream/85 backdrop-blur-md">
                      Парная № 42
                    </span>
                    <span className="grid h-8 w-8 place-items-center rounded-full border border-gold/40 bg-black/25 text-gold backdrop-blur-md">
                      <Flame className="h-3.5 w-3.5" strokeWidth={1.7} />
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-amber/90">Лучшему папе</p>
                    <p className="mt-2 font-display text-[1.7rem] leading-tight text-cream sm:text-3xl">
                      Лёгкого пара — <span className="italic text-gold">и большого счастья</span>
                    </p>
                    <div className="mt-3 flex items-center gap-2 text-[10px] text-beige/60">
                      <Leaf className="h-3.5 w-3.5 text-amber" />
                      Дубовый веник уже замочен
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-panel absolute -bottom-6 -left-2 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl sm:-left-6">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-amber/15 text-amber">
                  <CalendarDays className="h-5 w-5" strokeWidth={1.7} />
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.2em] text-beige/50">Дата праздника</p>
                  <p className="mt-0.5 text-sm font-bold text-cream">7 декабря</p>
                </div>
              </div>

              <div className="absolute -right-2 -top-5 grid h-16 w-16 rotate-6 place-items-center rounded-full border border-gold/50 bg-[radial-gradient(circle_at_35%_25%,#4b3421,#1d140e)] text-center shadow-lg sm:-right-5 sm:h-[74px] sm:w-[74px]">
                <div>
                  <span className="block text-[8px] uppercase tracking-[0.16em] text-beige/50">возраст</span>
                  <span className="gold-text block font-display text-2xl leading-none">42</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ——— ЦИФРЫ ——— */}
      <section className="relative border-y border-gold/10 bg-[#17120e]/70 py-12 sm:py-16">
        <div className="section-shell">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Немного арифметики"
              title={<>Считаем счастье <span className="gold-text italic">в цифрах</span></>}
            />
            <Reveal delay={120}>
              <span className="hidden items-center gap-2 rounded-full border border-gold/15 px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-beige/55 sm:inline-flex">
                <Sparkles className="h-3.5 w-3.5 text-amber" />
                Всё сходится
              </span>
            </Reveal>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {STATS.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 90}>
                <article className="group glass-panel relative h-full overflow-hidden rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1 hover:border-gold/35 sm:p-7">
                  <span className="pointer-events-none absolute -right-3 -top-6 select-none font-display text-[7rem] italic leading-none text-cream/[0.035]">
                    0{index + 1}
                  </span>
                  <div className="relative flex items-baseline gap-2">
                    <span className="gold-text font-display text-5xl leading-none sm:text-6xl">{stat.value}</span>
                    <span className="text-base font-semibold text-cream/65">{stat.unit}</span>
                  </div>
                  <h3 className="relative mt-4 text-sm font-bold uppercase tracking-[0.13em] text-cream">
                    {stat.label}
                  </h3>
                  <p className="relative mt-3 text-[13px] leading-relaxed text-beige/60">{stat.note}</p>
                  <div className="relative mt-5 h-px w-full bg-gradient-to-r from-gold/30 to-transparent" />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— АТМОСФЕРА ——— */}
      <section className="relative py-16 sm:py-20 lg:py-24">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Формула вечера"
              title={<>Три ингредиента <span className="gold-text italic">хорошего вечера</span></>}
              description="Проверено годами: сначала пар, потом пенное, а между ними — самое важное. Наши люди."
            />

            <div className="mt-8 space-y-1">
              {STEPS.map((step, index) => (
                <Reveal key={step.title} delay={index * 90}>
                  <div className="group flex gap-4 border-b border-white/[0.06] py-5 last:border-none">
                    <div className="relative grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-gold/20 bg-white/[0.03] text-amber transition-colors group-hover:border-gold/40 group-hover:bg-amber/10">
                      <step.icon className="h-5 w-5" strokeWidth={1.6} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-bold tracking-[0.18em] text-amber/60">0{index + 1}</span>
                        <h3 className="text-[15px] font-semibold text-cream">{step.title}</h3>
                      </div>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-beige/60">{step.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={280}>
              <button
                type="button"
                onClick={() => onNavigate("banya")}
                className="btn-ghost group mt-7 border-gold/20 text-[13px]"
              >
                Открыть купоны от семьи
                <ArrowRight className="h-4 w-4 text-amber transition-transform group-hover:translate-x-1" />
              </button>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <div className="relative">
              <div className="grain gilded-frame relative overflow-hidden rounded-[2rem] border border-gold/20">
                <img
                  src={BEER_PHOTO}
                  alt="Бокал хорошего янтарного пива на деревянном столе"
                  className="h-[330px] w-full object-cover sm:h-[420px]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#130e09] via-[#130e09]/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <Quote className="h-7 w-7 text-amber/70" strokeWidth={1.4} />
                  <p className="mt-3 max-w-md font-display text-xl leading-snug text-cream sm:text-[1.6rem]">
                    «Хороший вечер — это когда пар ещё держится, а разговор уже не хочется заканчивать».
                  </p>
                  <p className="mt-4 text-[9px] uppercase tracking-[0.22em] text-beige/50">Семейная мудрость № 42</p>
                </div>
              </div>

              <div className="animate-gentle absolute -bottom-8 right-4 w-[180px] rotate-2 overflow-hidden rounded-2xl border border-gold/25 bg-wood p-1.5 shadow-2xl sm:-right-6 sm:w-[210px] [--tilt:2deg]">
                <img
                  src={FAMILY_PHOTO}
                  alt="Папа с семьёй"
                  className="h-[120px] w-full rounded-xl object-cover sm:h-[140px]"
                  loading="lazy"
                />
                <div className="flex items-center justify-between px-2 py-2">
                  <span className="text-[8px] uppercase tracking-[0.14em] text-beige/55">наши</span>
                  <HeartHandshake className="h-3.5 w-3.5 text-amber" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ——— ЧТО ДАЛЬШЕ ——— */}
      <section className="relative pb-20 sm:pb-24">
        <div className="section-shell">
          <Reveal>
            <div className="hairline mb-10" />
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {QUICK_LINKS.map((link, index) => (
              <Reveal key={link.id} delay={index * 80}>
                <button
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className="group glass-panel flex h-full w-full flex-col items-start justify-between gap-6 rounded-2xl p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-gold/35 hover:bg-white/[0.045]"
                >
                  <div className="flex w-full items-start justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-gold/15 bg-amber/10 text-amber">
                      <link.icon className="h-4.5 w-4.5" strokeWidth={1.6} />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-beige/35 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber" />
                  </div>
                  <span className="text-[14px] font-semibold leading-snug text-cream">{link.label}</span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
