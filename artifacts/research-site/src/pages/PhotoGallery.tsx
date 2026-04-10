import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const sections = [
  {
    title: "Lab Life",
    description: "Everyday moments from the STEP Lab at KAIST.",
    photos: [
      { src: `${import.meta.env.BASE_URL}gallery/lab-life-1.jpg`, caption: "STEP Lab workspace at KAIST" },
      { src: `${import.meta.env.BASE_URL}gallery/lab-life-2.jpg`, caption: "Lab meeting" },
      { src: `${import.meta.env.BASE_URL}gallery/lab-life-3.jpg`, caption: "Research discussion" },
      { src: `${import.meta.env.BASE_URL}gallery/lab-life-4.jpg`, caption: "Working together" },
    ],
  },
  {
    title: "Conferences & Presentations",
    description: "STEP Lab members sharing research at academic conferences.",
    photos: [
      { src: `${import.meta.env.BASE_URL}gallery/conf-1.jpg`, caption: "Conference presentation" },
      { src: `${import.meta.env.BASE_URL}gallery/conf-2.jpg`, caption: "Poster session" },
      { src: `${import.meta.env.BASE_URL}gallery/conf-3.jpg`, caption: "Networking at conference" },
    ],
  },
  {
    title: "Field Work",
    description: "Data collection and fieldwork activities.",
    photos: [
      { src: `${import.meta.env.BASE_URL}gallery/field-1.jpg`, caption: "Field data collection" },
      { src: `${import.meta.env.BASE_URL}gallery/field-2.jpg`, caption: "Environmental monitoring" },
    ],
  },
  {
    title: "Lab Events",
    description: "Celebrations, outings, and special moments with the team.",
    photos: [
      { src: `${import.meta.env.BASE_URL}gallery/event-1.jpg`, caption: "Lab dinner" },
      { src: `${import.meta.env.BASE_URL}gallery/event-2.jpg`, caption: "Team outing" },
      { src: `${import.meta.env.BASE_URL}gallery/event-3.jpg`, caption: "Lab celebration" },
    ],
  },
];

const allPhotos = sections.flatMap((s) => s.photos.map((p) => ({ ...p, section: s.title })));

type Photo = { src: string; caption: string; section?: string };

function Placeholder({ caption }: { caption: string }) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-primary/10 to-accent/10 flex flex-col items-center justify-center text-center p-4">
      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
        <svg className="w-6 h-6 text-primary/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
      <p className="text-xs text-primary/40">{caption}</p>
    </div>
  );
}

function PhotoCard({ photo, onClick }: { photo: Photo; onClick: () => void }) {
  const [error, setError] = useState(false);

  return (
    <motion.div
      className="relative overflow-hidden rounded-xl cursor-pointer group bg-gray-100 aspect-[4/3]"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
    >
      {error ? (
        <Placeholder caption={photo.caption} />
      ) : (
        <img
          src={photo.src}
          alt={photo.caption}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={() => setError(true)}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
        <p className="text-white text-sm font-medium">{photo.caption}</p>
      </div>
    </motion.div>
  );
}

function Lightbox({
  photos,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  photos: Photo[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const photo = photos[index];
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        className="absolute top-4 right-4 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        onClick={onClose}
      >
        <X size={24} />
      </button>
      <button
        className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
      >
        <ChevronLeft size={28} />
      </button>
      <button
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        onClick={(e) => { e.stopPropagation(); onNext(); }}
      >
        <ChevronRight size={28} />
      </button>

      <motion.div
        key={index}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-4xl w-full flex flex-col items-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full max-h-[75vh] flex items-center justify-center rounded-xl overflow-hidden bg-gray-900">
          {imgError ? (
            <div className="w-full h-64 flex flex-col items-center justify-center text-white/40 gap-3">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-sm">{photo.caption}</span>
            </div>
          ) : (
            <img
              src={photo.src}
              alt={photo.caption}
              className="max-h-[75vh] w-auto object-contain"
              onError={() => setImgError(true)}
            />
          )}
        </div>
        <div className="text-center">
          <p className="text-white font-medium">{photo.caption}</p>
          {photo.section && <p className="text-white/50 text-sm mt-1">{photo.section}</p>}
          <p className="text-white/30 text-xs mt-2">{index + 1} / {photos.length}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function PhotoGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState<string>("All");

  const sectionTitles = ["All", ...sections.map((s) => s.title)];

  const filteredPhotos =
    activeSection === "All"
      ? allPhotos
      : allPhotos.filter((p) => p.section === activeSection);

  const openLightbox = (src: string) => {
    const idx = filteredPhotos.findIndex((p) => p.src === src);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const closeLightbox = () => setLightboxIndex(null);
  const prevPhoto = () =>
    setLightboxIndex((i) => (i !== null ? (i - 1 + filteredPhotos.length) % filteredPhotos.length : null));
  const nextPhoto = () =>
    setLightboxIndex((i) => (i !== null ? (i + 1) % filteredPhotos.length : null));

  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-primary text-white pt-20 pb-16 px-6">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Photo Gallery</h1>
            <p className="text-white/70 text-lg max-w-xl">
              Moments from the STEP Lab — research, conferences, fieldwork, and team events.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="sticky top-20 z-30 bg-white border-b border-gray-100 shadow-sm">
        <div className="container mx-auto max-w-5xl px-6">
          <div className="flex gap-1 overflow-x-auto py-3 scrollbar-hide">
            {sectionTitles.map((title) => (
              <button
                key={title}
                onClick={() => setActiveSection(title)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeSection === title
                    ? "bg-accent text-white"
                    : "text-gray-500 hover:text-primary hover:bg-gray-100"
                }`}
              >
                {title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery Content */}
      <div className="container mx-auto max-w-5xl px-6 py-12">
        {activeSection === "All" ? (
          <div className="space-y-16">
            {sections.map((section, si) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: si * 0.1 }}
              >
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-primary">{section.title}</h2>
                  <p className="text-gray-500 mt-1 text-sm">{section.description}</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {section.photos.map((photo) => (
                    <PhotoCard
                      key={photo.src}
                      photo={photo}
                      onClick={() => openLightbox(photo.src)}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            key={activeSection}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {sections.filter((s) => s.title === activeSection).map((section) => (
              <div key={section.title}>
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-primary">{section.title}</h2>
                  <p className="text-gray-500 mt-1">{section.description}</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {section.photos.map((photo) => (
                    <PhotoCard
                      key={photo.src}
                      photo={photo}
                      onClick={() => openLightbox(photo.src)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Upload note */}
        <div className="mt-16 rounded-2xl border border-dashed border-gray-200 bg-gray-50 p-10 text-center">
          <p className="text-gray-400 text-sm">
            Photos can be added by placing images in the <code className="bg-gray-100 px-1 rounded text-xs">public/gallery/</code> folder.
          </p>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            photos={filteredPhotos}
            index={lightboxIndex}
            onClose={closeLightbox}
            onPrev={prevPhoto}
            onNext={nextPhoto}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
