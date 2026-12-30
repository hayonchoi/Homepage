import { useRef, type ReactNode } from "react";
import { X } from "lucide-react";

const BASE = import.meta.env.BASE_URL;

// 홈페이지에 올린 영상 목록. 파일은 public/films 폴더에 있습니다.
export const films = {
  why: { title: "Why research matters", file: "why-research-matters", length: "1:05" },
  research: { title: "What our research has found", file: "step-lab-research", length: "1:05" },
};

type FilmButtonProps = { film: keyof typeof films; className?: string; children: ReactNode };

/** 누르면 영상이 화면 위에 크게 열리는 버튼 */
export function FilmButton({ film, className, children }: FilmButtonProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const { title, file } = films[film];

  const open = () => {
    dialog.current?.showModal();
    video.current?.play().catch(() => {});
  };

  const close = () => {
    video.current?.pause();
    dialog.current?.close();
  };

  return (
    <>
      <button type="button" onClick={open} className={className}>{children}</button>
      <dialog
        ref={dialog}
        aria-label={title}
        onClose={() => video.current?.pause()}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto w-[min(1200px,94vw)] max-w-none bg-transparent p-0 text-white backdrop:bg-black/85"
      >
        <div className="flex items-center justify-between gap-4 pb-3">
          <h2 className="text-xl md:text-2xl">{title}</h2>
          <button
            type="button"
            onClick={close}
            aria-label="Close film"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded border border-white/40 hover:bg-white/15 focus-visible:outline-white"
          >
            <X size={22} />
          </button>
        </div>
        <video
          ref={video}
          src={`${BASE}films/${file}.mp4`}
          poster={`${BASE}films/${file}.jpg`}
          controls
          playsInline
          preload="none"
          className="aspect-video max-h-[80vh] w-full bg-black"
        />
      </dialog>
    </>
  );
}
