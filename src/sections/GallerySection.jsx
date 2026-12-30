import React, { useState } from "react";
import { DEFAULT_PERIOD_ID, GALLERY_PERIODS } from "../data/galleryPeriods";

const HEIGHT_CLASSES = [
  "aspect-[3/4]",
  "aspect-square",
  "aspect-[2/3]",
  "aspect-[4/5]",
  "aspect-[3/2]",
  "aspect-[4/3]",
  "aspect-[3/5]",
];

const GallerySection = () => {
  const [activePeriodId, setActivePeriodId] = useState(DEFAULT_PERIOD_ID);

  const activePeriod =
    GALLERY_PERIODS.find((p) => p.id === activePeriodId) || GALLERY_PERIODS[0];

  const images = Array.from({ length: activePeriod.count }, (_, index) => {
    const num = index + 1;
    const file = activePeriod.fileName(num);
    return {
      key: `${activePeriod.id}-${file}`,
      src: `${activePeriod.folder}/${file}`,
      alt: `HIMASI Gallery Periode ${activePeriod.label} - ${num}`,
    };
  });

  return (
    <section className="py-16 md:py-24 bg-[hsl(var(--background))]">
      <div className="container mx-auto px-6">
        {/* Period Selector */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10 md:mb-12">
          <div
            role="tablist"
            aria-label="Pilih periode galeri HIMASI"
            className="grid grid-cols-2 w-full sm:w-auto sm:inline-grid p-1.5 rounded-2xl bg-[hsl(var(--card))] border border-[hsl(var(--border))] shadow-sm gap-1.5"
          >
            {GALLERY_PERIODS.map((period) => {
              const isActive = period.id === activePeriod.id;
              return (
                <button
                  key={period.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActivePeriodId(period.id)}
                  className={`min-h-[44px] px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black uppercase tracking-[0.18em] whitespace-nowrap transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--primary))] ${
                    isActive
                      ? "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] shadow-sm"
                      : "bg-transparent text-[hsl(var(--foreground)/0.7)] hover:text-[hsl(var(--foreground))]"
                  }`}
                >
                  {period.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[hsl(var(--foreground)/0.6)] text-center sm:text-right">
            {activePeriod.count} Foto &bull; Periode {activePeriod.label}
          </p>
        </div>

        {/* Masonry Layout: Tanpa tombol, tanpa teks hover */}
        <div
          key={activePeriod.id}
          className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6"
        >
          {images.map((item, index) => (
            <div
              key={item.key}
              className="relative group overflow-hidden rounded-[2.5rem] bg-[hsl(var(--muted))] break-inside-avoid border border-[hsl(var(--border))] transition-[border-color,box-shadow] duration-700 hover:border-[hsl(var(--primary)/0.3)] hover:shadow-2xl"
            >
              {/* Image with subtle zoom on hover */}
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className={`w-full ${HEIGHT_CLASSES[index % HEIGHT_CLASSES.length]} object-cover transition-transform duration-1000 ease-out group-hover:scale-105`}
              />

              {/* Sangat Minimal Overlay: Hanya merubah sedikit warna saat di-hover agar terasa interaktif */}
              <div className="absolute inset-0 bg-[hsl(var(--primary)/0.05)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
