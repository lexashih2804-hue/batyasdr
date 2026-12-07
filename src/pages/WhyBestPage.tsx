import { ArrowRight, Award, Quote, Sparkles } from "lucide-react";
import { BANYA_RULES, QUALITIES, type PageId } from "@/data";
import { Eyebrow, PageHero, Reveal } from "@/components/ui";

export function WhyBestPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  return (
    <div>
      <PageHero
        eyebrow="Без права на скромность"
        title={
          <>
            Почему ты <span className="gold-text italic">лучший</span>
          </>
        }
        description="Потому что это не праздничная вежливость, а семейный факт. Мы собрали несколько причин — и ни одна из них не про возраст. Хотя 42 года выдержки тоже заслуживают уважения."
        marker="06 причин"
        icon={<Award className="h-8 w-8" strokeWidth={1.4} />}
      />

      <section className="section-shell py-14 sm:py-16 lg:py-20">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {QUALITIES.map((quality, index) => (
            <Reveal key={quality.title} delay={(index % 3) * 80}>
              <article className="group glass-panel relative flex h-full flex-col overflow-hidden rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1 hover:border-gold/35 sm:p-7">
                <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-amber/[0.045] blur-2xl transition-colors duration-500 group-hover:bg-amber/[0.09]" />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl border border-gold/20 bg-gradient-to-br from-amber/15 to-transparent text-amber shadow-[inset_0_1px_0_rgba(255,231,186,0.08)]">
                    <quality.icon className="h-5.5 w-5.5" strokeWidth={1.55} />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-beige/40">{quality.kicker}</span>
                    <span className="font-display text-lg italic text-cream/20">0{index + 1}</span>
                  </div>
                </div>

                <h2 className="relative mt-6 font-display text-[1.45rem] leading-tight text-cream sm:text-2xl">
                  {quality.title}
                </h2>
                <p className="relative mt-3 text-[13px] leading-relaxed text-beige/65">{quality.text}</p>

                {/* Место для тёплой семейной истории */}
                <div className="relative mt-auto pt-6">
                  <div className="rounded-xl border-l-2 border-amber/40 bg-black/15 px-4 py-3.5">
                    <p className="mb-1.5 flex items-center gap-1.5 text-[8px] font-semibold uppercase tracking-[0.2em] text-amber/65">
                      <Quote className="h-2.5 w-2.5" />
                      история семьи
                    </p>
                    <p className="text-[12px] italic leading-relaxed text-beige/55">{quality.story}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-gold/10 bg-white/[0.02] px-5 py-4 text-[11px] leading-relaxed text-beige/40">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber/60" />
            <p>
              Это только то, что лежит на поверхности. Полный список наших любимых папиных
              качеств не поместился бы даже на самой длинной банной полке.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="relative border-t border-gold/10 bg-[#17120e]/60 py-14 sm:py-18 lg:py-20">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <Reveal>
              <Eyebrow>Наши правила</Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-4 font-display text-3xl leading-tight text-cream sm:text-4xl">
                Чему мы научились <span className="gold-text italic">у тебя</span>
              </h2>
            </Reveal>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {BANYA_RULES.map((rule, index) => (
                <Reveal key={rule.title} delay={index * 80}>
                  <div className="group h-full rounded-2xl border border-white/[0.07] bg-white/[0.022] p-5 transition-colors hover:border-gold/25 hover:bg-white/[0.04]">
                    <span className="font-display text-2xl italic text-amber/60">0{index + 1}</span>
                    <p className="mt-3 text-sm font-semibold text-cream">{rule.title}</p>
                    <p className="mt-1 text-[12px] leading-relaxed text-beige/50">{rule.note}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={160}>
            <div className="wood-panel grain gilded-frame relative overflow-hidden rounded-[2rem] border border-gold/25 p-7 sm:p-10">
              <div className="relative z-10">
                <div className="grid h-12 w-12 place-items-center rounded-full border border-gold/35 bg-amber/10">
                  <span className="gold-text font-display text-lg">42</span>
                </div>
                <blockquote className="mt-7 font-display text-[1.65rem] leading-snug text-cream sm:text-[2.1rem]">
                  «Главный показатель мужчины — не то, сколько он умеет,
                  а то, <span className="gold-text italic">как с ним рядом людям</span>».
                </blockquote>
                <p className="mt-6 text-[13px] leading-relaxed text-beige/60">
                  А рядом с тобой нам всегда тепло, спокойно и хочется остаться
                  подольше. Это и есть твоя самая большая суперсила.
                </p>
                <div className="mt-8 h-px bg-gradient-to-r from-gold/35 via-gold/10 to-transparent" />
                <button
                  type="button"
                  onClick={() => onNavigate("moments")}
                  className="btn-ghost group mt-6 border-gold/25"
                >
                  Посмотреть наши моменты
                  <ArrowRight className="h-4 w-4 text-amber transition-transform group-hover:translate-x-1" />
                </button>
              </div>
              <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-gold/10" />
              <div className="pointer-events-none absolute -bottom-16 -right-8 h-56 w-56 rounded-full bg-amber/[0.06] blur-3xl" />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
