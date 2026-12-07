import { ArrowRight, Beer, Heart, Mail, Quote } from "lucide-react";
import { LETTER_WISHES, type PageId } from "@/data";
import { PageHero, Reveal } from "@/components/ui";

export function LetterPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  return (
    <div>
      <PageHero
        eyebrow="Самое главное"
        title={
          <>
            Тёплые <span className="gold-text italic">слова</span>
          </>
        }
        description="Без красивых речей и громких тостов. Просто письмо от тех, кто знает тебя лучше всех, — и любит не за что-то, а просто так."
        marker="письмо семье"
        icon={<Mail className="h-8 w-8" strokeWidth={1.4} />}
      />

      <section className="relative py-12 sm:py-16 lg:py-20">
        <div className="pointer-events-none absolute right-0 top-20 h-80 w-80 rounded-full bg-amber/[0.04] blur-[100px]" />
        <div className="section-shell grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* ПИСЬМО */}
          <Reveal className="lg:col-span-8">
            <article className="paper-texture grain relative overflow-hidden rounded-[1.75rem] border border-[#b99b6e]/60 px-6 py-8 text-[#3c2a1b] shadow-[0_40px_100px_-35px_rgba(0,0,0,0.95)] sm:rounded-[2rem] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
              <div className="relative z-10">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.26em] text-[#8c6438]">
                      <span className="h-px w-5 bg-[#a47a45]" />
                      письмо семье · 7 декабря
                    </p>
                    <h2 className="mt-4 max-w-xl font-display text-[2rem] leading-[1.08] text-[#3a2515] sm:text-[2.7rem]">
                      Папе, <span className="italic text-[#9a6528]">с любовью</span>
                    </h2>
                  </div>
                  <div className="grid h-16 w-16 rotate-[7deg] place-items-center rounded-full border border-[#9d7846]/50 text-center sm:h-20 sm:w-20">
                    <div>
                      <span className="block font-display text-[11px] uppercase tracking-[0.14em] text-[#96794f]">7 · XII</span>
                      <span className="block font-display text-2xl leading-tight text-[#8b5b22] sm:text-3xl">42</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 h-px bg-gradient-to-r from-[#8d6a3f]/35 via-[#8d6a3f]/15 to-transparent" />

                <div className="mt-7 space-y-5 text-[13.5px] leading-[1.85] text-[#4a3422] sm:text-[15px] sm:leading-[1.9]">
                  <p className="font-display text-lg text-[#3d2817] sm:text-xl">
                    Пап, с 42-летием!
                    <span className="mt-4 block font-sans text-[13.5px] leading-[1.85] sm:text-[15px]">
                      Мы долго думали, что подарить человеку, у которого, кажется, есть всё.
                      Баня есть, кружка есть, руки золотые есть. А потом поняли: самый
                      лучший подарок — вовремя сказать то, что мы, конечно, знаем, но
                      редко произносим вслух.
                    </span>
                  </p>

                  <p>
                    <span className="float-left mr-2 mt-1 font-display text-[3.1rem] leading-[0.75] text-[#9b6628] sm:text-[3.8rem]">С</span>
                    пасибо тебе за то, что умеешь быть рядом, не мешая. За то, что твоё
                    «всё нормально» действительно успокаивает, а твоё молчание иногда
                    говорит громче любых советов. За то, что в доме всё держится не
                    только на гвоздях, но и на твоём характере.
                  </p>

                  <p>
                    И за то, что ты научил нас простой мужской мудрости: хороший пар
                    и хороший разговор начинаются с терпения. А хорошая компания —
                    с правильных людей за столом.
                  </p>

                  <p>
                    В 42-й год мы желаем тебе не гонки за достижениями, а больше
                    того, от чего внутри становится тепло. <strong className="font-semibold text-[#3a2515]">Крепкого здоровья</strong> —
                    настоящего, без шуток. <strong className="font-semibold text-[#3a2515]">Лёгкого пара</strong>, после которого хочется
                    жить. Хорошего пенного в надёжной компании. И новых вершин — тех,
                    на которые поднимаешься не ради рекорда, а потому что интересно,
                    что там, за поворотом.
                  </p>

                  <p>
                    Пусть дома тебя всегда ждут. Не потому, что надо, а потому что
                    с тобой лучше. Пусть будет вкусно, спокойно и по-настоящему.
                    И пусть в этом году будет больше вечеров, после которых ты
                    говоришь: «Вот это был хороший день».
                  </p>

                  <p className="text-[14.5px] font-medium text-[#3b2716] sm:text-base">
                    Мы любим тебя не за что-то. А просто потому, что ты — наш папа.
                    Самый надёжный, самый свой, лучший.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-[#8d6a3f]/25 pt-6">
                  <div>
                    <p className="font-hand text-[2rem] leading-none text-[#87571f] sm:text-[2.5rem]">
                      С любовью, твоя семья
                    </p>
                    <p className="mt-2 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#8b6c45]">
                      <Heart className="h-3 w-3 fill-[#9a6528] text-[#9a6528]" />
                      обнимаем крепко · 7 декабря
                    </p>
                  </div>
                  <div className="grid h-12 w-12 place-items-center rounded-full border border-[#9a6528]/40 bg-[#9a6528]/5 text-[#8b5b22]">
                    <Beer className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                </div>
              </div>

              {/* Восковая печать */}
              <div className="absolute -bottom-2 right-5 z-20 grid h-[74px] w-[74px] rotate-[-9deg] place-items-center rounded-full border border-[#7f4c1e]/50 bg-[radial-gradient(circle_at_32%_25%,#b57635,#7d4419)] shadow-[0_12px_22px_-8px_rgba(60,30,10,0.65),inset_0_2px_4px_rgba(255,214,160,0.25)] sm:right-10 sm:h-20 sm:w-20">
                <div className="grid h-[58px] w-[58px] place-items-center rounded-full border border-dashed border-[#f0d9b1]/35 sm:h-16 sm:w-16">
                  <span className="font-display text-lg tracking-widest text-[#f4dfb9] sm:text-xl">42</span>
                </div>
              </div>

              <div className="pointer-events-none absolute -left-10 top-1/3 h-28 w-28 rounded-full border border-[#8d6a3f]/10" />
              <div className="pointer-events-none absolute -right-12 top-2 h-40 w-40 rounded-full border border-[#8d6a3f]/10" />
            </article>
          </Reveal>

          {/* БОКОВАЯ КОЛОНКА */}
          <div className="space-y-4 lg:col-span-4">
            <Reveal delay={100}>
              <aside className="glass-panel rounded-2xl p-6">
                <p className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-amber/80">
                  <span className="h-px w-4 bg-amber/60" />
                  что мы загадали
                </p>
                <h3 className="mt-3 font-display text-xl text-cream">Список на 42-й год</h3>
                <ul className="mt-5 space-y-3.5">
                  {LETTER_WISHES.map((wish) => (
                    <li key={wish.text} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md border border-gold/15 bg-amber/[0.08] text-amber">
                        <wish.icon className="h-3 w-3" strokeWidth={1.8} />
                      </span>
                      <span className="text-[12px] leading-relaxed text-beige/65">{wish.text}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            </Reveal>

            <Reveal delay={180}>
              <aside className="wood-panel grain relative overflow-hidden rounded-2xl border border-gold/25 p-6">
                <Quote className="h-6 w-6 text-amber/65" strokeWidth={1.4} />
                <p className="relative z-10 mt-3 font-display text-lg leading-snug text-cream">
                  «Пусть дома всегда пахнет чем-то вкусным, звучит смех
                  и <span className="italic text-gold">ждёт твоя кружка</span>».
                </p>
                <p className="relative z-10 mt-4 text-[10px] uppercase tracking-[0.18em] text-beige/40">
                  семейное пожелание
                </p>
                <div className="pointer-events-none absolute -bottom-8 -right-4 h-28 w-28 rounded-full bg-amber/10 blur-2xl" />
              </aside>
            </Reveal>

            <Reveal delay={240}>
              <aside className="glass-panel rounded-2xl p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/25 bg-amber/10 font-display text-sm text-gold">
                    42
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-cream">P.S.</p>
                    <p className="text-[11px] text-beige/50">важная деталь</p>
                  </div>
                </div>
                <p className="mt-4 text-[12px] leading-relaxed text-beige/60">
                  Кружка уже стоит на столе. Баня ждёт. Лучшее пенное выбрано.
                  Осталось дождаться тебя.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate("banya")}
                  className="btn-ghost group mt-5 w-full justify-between border-gold/20 px-4 py-2.5 text-[12px]"
                >
                  Забрать купоны от семьи
                  <ArrowRight className="h-3.5 w-3.5 text-amber transition-transform group-hover:translate-x-1" />
                </button>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
