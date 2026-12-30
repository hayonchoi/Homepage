import { useEffect, useRef, useState } from "react";

const BASE = import.meta.env.BASE_URL;

/** 첫 화면에서 소리 없이 자동 재생되는 배경 영상 (public/films/hero-city.mp4) */
export function HeroFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [small] = useState(() => window.matchMedia("(max-width: 767px)").matches);

  useEffect(() => {
    const el = video.current;
    // 기기에서 "움직임 줄이기"를 켠 방문자에게는 정지 화면을 보여줍니다.
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.muted = true;
    el.play().catch(() => {});
  }, []);

  const toggle = () => {
    const el = video.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <div className="relative h-[380px] md:absolute md:inset-0 md:h-full">
      <video
        ref={video}
        src={`${BASE}films/${small ? "hero-city-small" : "hero-city"}.mp4`}
        poster={`${BASE}films/hero-city.jpg`}
        muted
        loop
        playsInline
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="h-full w-full object-cover object-[70%_50%]"
      />
      <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,#050b10_6%,#050b10e6_32%,#050b1000_66%)] md:block" />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause background film" : "Play background film"}
        className="absolute bottom-4 right-[22px] z-10 min-h-11 rounded border border-white/40 bg-[#050b10]/70 px-4 text-sm font-medium text-white hover:bg-[#050b10] focus-visible:outline-white md:bottom-10 md:right-12"
      >
        {playing ? "Pause" : "Play"}
      </button>
    </div>
  );
}
