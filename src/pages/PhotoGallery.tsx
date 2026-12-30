import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { newsItems } from "@/pages/News";
import { PageHeader } from "@/components/site";

// 뉴스(News.tsx)에 images 를 넣은 항목은 여기 "News & Awards" 에 자동으로 함께 나옵니다.
const newsPhotos = newsItems.flatMap((item) =>
  (item.images ?? []).map((file) => ({
    src: `${import.meta.env.BASE_URL}news/${file}`,
    caption: `${item.date} · ${item.title}`,
  })),
);

const sections = [
  {
    title: "Lab Life",
    description: "Everyday moments from the STEP Lab at KAIST.",
    photos: [
      { src: `${import.meta.env.BASE_URL}gallery/lab-life-cherry.webp`, caption: "2026.03.26. 카이스트 벚꽃 구경 완료! 첫 단체 사진" },
    ],
  },
  {
    title: "News & Awards",
    description: "Photos from lab news, awards, and conferences.",
    photos: newsPhotos,
  },
].filter((s) => s.photos.length > 0);

const allPhotos = sections.flatMap((s) => s.photos);

const iconButton =
  "flex h-12 w-12 items-center justify-center rounded border border-white/40 bg-black/50 hover:bg-white/20 focus-visible:outline-white";

export default function PhotoGallery() {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const isOpen = index !== null;
  const photo = index === null ? null : allPhotos[index];

  useEffect(() => {
    if (isOpen) dialog.current?.showModal();
    else dialog.current?.close();
  }, [isOpen]);

  const step = (by: number) =>
    setIndex((i) => (i === null ? null : (i + by + allPhotos.length) % allPhotos.length));

  return (
    <div className="pb-28">
      <PageHeader title="Gallery">Moments from the STEP Lab: research, conferences, fieldwork, and team events.</PageHeader>

      {sections.map((section) => (
        <section key={section.title} className="wrap mb-20">
          <div className="mb-8 border-t border-border pt-8">
            <h2 className="text-3xl md:text-4xl">{section.title}</h2>
            <p className="mt-2 text-muted-foreground">{section.description}</p>
          </div>
          <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {section.photos.map((p) => (
              <li key={p.src}>
                <button type="button" onClick={() => setIndex(allPhotos.indexOf(p))} className="block w-full text-left">
                  <img src={p.src} alt="" loading="lazy" className="aspect-[4/3] w-full rounded object-cover" />
                  <span className="mt-3 block text-[15px] leading-snug text-muted-foreground">{p.caption}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <dialog
        ref={dialog}
        aria-label="Photo"
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        className="m-auto w-[min(1200px,94vw)] max-w-none bg-transparent p-0 text-white backdrop:bg-black/90"
      >
        {photo && (
          <figure>
            <img src={photo.src} alt={photo.caption} className="mx-auto max-h-[74vh] w-auto max-w-full rounded" />
            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <span className="max-w-[44em]">{photo.caption}</span>
              <span className="flex gap-2">
                <button type="button" aria-label="Previous photo" className={iconButton} onClick={() => step(-1)}><ChevronLeft /></button>
                <button type="button" aria-label="Next photo" className={iconButton} onClick={() => step(1)}><ChevronRight /></button>
                <button type="button" aria-label="Close photo" className={iconButton} onClick={() => setIndex(null)}><X /></button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </div>
  );
}
