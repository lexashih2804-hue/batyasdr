import { useCallback, useEffect, useRef, useState, type SyntheticEvent } from "react";
import { Atmosphere } from "@/components/Atmosphere";
import { AudioPlayer } from "@/components/AudioPlayer";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Intro } from "@/components/Intro";
import { BanyaPage } from "@/pages/BanyaPage";
import { HomePage } from "@/pages/HomePage";
import { LetterPage } from "@/pages/LetterPage";
import { MomentsPage } from "@/pages/MomentsPage";
import { WhyBestPage } from "@/pages/WhyBestPage";
import { AUDIO_SRC, CHORUS_START_SECONDS, DEFAULT_VOLUME } from "@/config";
import { NAV_ITEMS, type PageId } from "@/data";
import { launchFireworks } from "@/lib/celebrate";

const PAGE_FROM_HASH = (): PageId => {
  const hash = window.location.hash.replace(/^#\/?/, "");
  return NAV_ITEMS.some((item) => item.id === hash) ? (hash as PageId) : "home";
};

export default function App() {
  const [entered, setEntered] = useState(false);
  const [opening, setOpening] = useState(false);
  const [page, setPage] = useState<PageId>(PAGE_FROM_HASH);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(DEFAULT_VOLUME);
  const [audioError, setAudioError] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const introTimer = useRef<number | null>(null);

  /* Пока открыт стартовый экран, страница не прокручивается. */
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = entered ? previous : "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [entered]);

  useEffect(() => {
    const onHashChange = () => setPage(PAGE_FROM_HASH());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    return () => {
      if (introTimer.current !== null) window.clearTimeout(introTimer.current);
    };
  }, []);

  const navigate = useCallback((next: PageId) => {
    setPage(next);
    window.history.replaceState(null, "", `#${next}`);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const seekToChorus = (audio: HTMLAudioElement) => {
    if (!Number.isFinite(audio.duration)) return;
    const start = audio.duration > CHORUS_START_SECONDS + 2 ? CHORUS_START_SECONDS : 0;
    try {
      if (audio.currentTime < 1) audio.currentTime = start;
    } catch {
      /* Браузер может ещё не знать длительность — попробуем после загрузки метаданных. */
    }
  };

  const enterSite = useCallback(() => {
    setEntered(true);
    setOpening(false);
  }, []);

  const handleOpen = () => {
    if (opening) return;

    setOpening(true);
    window.scrollTo({ top: 0, behavior: "auto" });

    /* Сайт должен открыться в любом браузере, даже если салют или звук
       не поддерживаются. Поэтому таймер входа ставим в первую очередь. */
    introTimer.current = window.setTimeout(enterSite, 1120);

    try {
      launchFireworks(1500);
    } catch {
      /* Праздничный эффект не критичен. */
    }

    const audio = audioRef.current;
    if (!audio) return;
    try {
      audio.volume = volume;
      seekToChorus(audio);
      const playAttempt = audio.play();
      if (playAttempt) {
        playAttempt.then(() => setAudioError(false)).catch(() => setAudioError(true));
      }
    } catch {
      setAudioError(true);
    }
  };

  /* Страховка: если анимация входа прервалась, через пару секунд
     всё равно показываем сайт. */
  useEffect(() => {
    if (!opening) return;
    const fallback = window.setTimeout(enterSite, 2200);
    return () => window.clearTimeout(fallback);
  }, [opening, enterSite]);

  const handleLoadedMetadata = (event: SyntheticEvent<HTMLAudioElement>) => {
    const audio = event.currentTarget;
    if (!Number.isFinite(audio.duration) || audio.duration <= CHORUS_START_SECONDS + 2) return;
    try {
      if (audio.currentTime < 1) audio.currentTime = CHORUS_START_SECONDS;
    } catch {
      /* Ничего страшного: трек начнётся с начала. */
    }
  };

  const handleEnded = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (Number.isFinite(audio.duration) && audio.duration > CHORUS_START_SECONDS + 2) {
      audio.currentTime = CHORUS_START_SECONDS;
    } else {
      audio.currentTime = 0;
    }
    const playAttempt = audio.play();
    if (playAttempt) playAttempt.catch(() => setAudioError(true));
  };

  const handleToggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.volume = volume;
      seekToChorus(audio);
      const playAttempt = audio.play();
      if (playAttempt) {
        playAttempt
          .then(() => setAudioError(false))
          .catch(() => setAudioError(true));
      }
    } else {
      audio.pause();
    }
  };

  const handleVolume = (nextVolume: number) => {
    setVolume(nextVolume);
    if (audioRef.current) audioRef.current.volume = nextVolume;
  };

  const celebrate = () => launchFireworks(1400);

  const renderPage = () => {
    switch (page) {
      case "best":
        return <WhyBestPage onNavigate={navigate} />;
      case "moments":
        return <MomentsPage onNavigate={navigate} />;
      case "letter":
        return <LetterPage onNavigate={navigate} />;
      case "banya":
        return <BanyaPage />;
      case "home":
      default:
        return <HomePage onNavigate={navigate} onCelebrate={celebrate} />;
    }
  };

  const showSite = entered || opening;

  return (
    <div className="relative min-h-screen">
      <Atmosphere />

      {/* Аудио живёт вне визуальных переключателей, чтобы музыка не прерывалась. */}
      <audio
        ref={audioRef}
        src={AUDIO_SRC}
        preload="auto"
        onLoadedMetadata={handleLoadedMetadata}
        onPlay={() => {
          setIsPlaying(true);
          setAudioError(false);
        }}
        onPause={() => setIsPlaying(false)}
        onEnded={handleEnded}
        onError={() => {
          setAudioError(true);
          setIsPlaying(false);
        }}
        className="hidden"
      />

      {!entered ? <Intro opening={opening} onOpen={handleOpen} /> : null}

      <div
        className={`relative z-10 transition-opacity duration-700 ${
          showSite ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!entered}
      >
        <Header page={page} onNavigate={navigate} />
        <main key={page} className="animate-fade-soft relative pb-16">
          {renderPage()}
        </main>
        <Footer onNavigate={navigate} />
      </div>

      {entered ? (
        <AudioPlayer
          isPlaying={isPlaying}
          volume={volume}
          audioError={audioError}
          onToggle={handleToggleMusic}
          onVolumeChange={handleVolume}
        />
      ) : null}
    </div>
  );
}
