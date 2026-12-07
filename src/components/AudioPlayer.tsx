import { ChevronDown, Info, Pause, Play, Volume1, Volume2, VolumeX } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { CHORUS_START_SECONDS } from "@/config";
import { cn } from "@/utils/cn";

type AudioPlayerProps = {
  isPlaying: boolean;
  volume: number;
  audioError: boolean;
  onToggle: () => void;
  onVolumeChange: (volume: number) => void;
};

function Equalizer() {
  return (
    <span className="flex h-4 items-end gap-[2px]" aria-hidden="true">
      {[0.5, 0.9, 0.65, 1].map((height, index) => (
        <span
          key={index}
          className="eq-bar w-[2px] rounded-full bg-current"
          style={{ height: `${height * 16}px`, animationDelay: `${index * 0.13}s` }}
        />
      ))}
    </span>
  );
}

export function AudioPlayer({
  isPlaying,
  volume,
  audioError,
  onToggle,
  onVolumeChange,
}: AudioPlayerProps) {
  const [expanded, setExpanded] = useState(false);
  const isMuted = volume === 0;
  const VolumeIcon = isMuted ? VolumeX : volume < 0.45 ? Volume1 : Volume2;

  return (
    <div className="fixed bottom-3.5 right-3.5 z-[90] sm:bottom-5 sm:right-5">
      {/* Компактная кнопка на телефоне: разворачивает плеер по нажатию */}
      <button
        type="button"
        onClick={() => setExpanded(true)}
        aria-label="Открыть мини-плеер"
        className={cn(
          "relative grid h-[52px] w-[52px] place-items-center rounded-full border border-gold/35 bg-[#241a12]/95 text-amber shadow-[0_12px_30px_-8px_rgba(0,0,0,0.85)] backdrop-blur-xl transition-transform active:scale-95",
          expanded ? "hidden" : "grid",
          "sm:hidden",
        )}
      >
        {isPlaying ? <Equalizer /> : <Play className="ml-0.5 h-5 w-5" fill="currentColor" strokeWidth={1} />}
        <span className="absolute inset-0 rounded-full border border-amber/20" />
        {audioError ? (
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-ink bg-ember" />
        ) : null}
      </button>

      <div
        className={cn(
          "glass-panel gilded-frame relative w-[250px] overflow-hidden rounded-2xl p-3 sm:block sm:w-[292px] sm:p-3.5",
          expanded ? "block animate-fade-soft" : "hidden sm:block",
        )}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

        <div className="mb-2 flex items-center justify-between sm:hidden">
          <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-beige/45">мини-плеер</span>
          <button
            type="button"
            onClick={() => setExpanded(false)}
            aria-label="Свернуть плеер"
            className="grid h-6 w-6 place-items-center rounded-full border border-gold/20 text-beige/60"
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-gold/20 bg-gradient-to-br from-amber/20 to-wood/40 text-amber">
            {isPlaying ? <Equalizer /> : <span className="font-display text-base italic text-gold">42</span>}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] font-semibold leading-tight text-cream sm:text-xs">
              Пятёрка — «42»
            </p>
            <p className="mt-0.5 truncate text-[9px] leading-tight text-beige/50 sm:text-[10px]">
              {audioError
                ? "Добавьте 42.mp3 в папку сайта"
                : isPlaying
                  ? `Припев с 0:${CHORUS_START_SECONDS} · по кругу`
                  : "Нажмите, чтобы включить пар"}
            </p>
          </div>

          <button
            type="button"
            onClick={onToggle}
            aria-label={isPlaying ? "Поставить музыку на паузу" : "Включить музыку"}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-amber/40 bg-gradient-to-br from-amber to-[#c8872d] text-[#26180d] shadow-[0_6px_18px_-6px_rgba(224,163,68,0.8)] transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-cream/70"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" fill="currentColor" strokeWidth={1} />
            ) : (
              <Play className="ml-0.5 h-4 w-4" fill="currentColor" strokeWidth={1} />
            )}
          </button>
        </div>

        <div className="mt-2.5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onVolumeChange(isMuted ? 0.65 : 0)}
            aria-label={isMuted ? "Включить звук" : "Выключить звук"}
            className="shrink-0 text-beige/60 transition-colors hover:text-amber focus:outline-none focus-visible:text-amber"
          >
            <VolumeIcon className="h-3.5 w-3.5" strokeWidth={1.8} />
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(event) => onVolumeChange(Number(event.target.value))}
            aria-label="Громкость музыки"
            className="balm-range h-1 flex-1 cursor-pointer"
            style={{ "--range-value": `${volume * 100}%` } as CSSProperties}
          />
          <span className="w-6 text-right text-[9px] font-medium tabular-nums text-beige/45">
            {Math.round(volume * 100)}
          </span>
          {audioError ? (
            <span title="Положите MP3-файл с треком рядом с index.html и назовите его 42.mp3">
              <Info className="h-3.5 w-3.5 text-amber/60" />
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
