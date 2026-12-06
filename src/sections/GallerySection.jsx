import React from "react";

const GallerySection = () => {
  // Data foto dengan perbandingan tinggi yang variatif (Pinterest Style)
  const images = Array.from({ length: 29 }, (_, index) => `${index + 1}.webp`);

  return (
    <section className="py-24 bg-[hsl(var(--background))]">
      <div className="container mx-auto px-6">
        {/* Masonry Layout: Tanpa tombol, tanpa teks hover */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {images.map((fileName, index) => {
            const heightClasses = [
              "aspect-[3/4]",
              "aspect-square",
              "aspect-[2/3]",
              "aspect-[4/5]",
              "aspect-[3/2]",
              "aspect-[4/3]",
              "aspect-[3/5]",
            ];
            return (
              <div
                key={fileName}
                className="relative group overflow-hidden rounded-[2.5rem] bg-[hsl(var(--muted))] break-inside-avoid border border-[hsl(var(--border))] transition-all duration-700 hover:border-[hsl(var(--primary)/0.3)] hover:shadow-2xl"
              >
                {/* Image with subtle zoom on hover */}
                <img
                  src={`/images/gallery/${fileName}`}
                  alt={`HIMASI Gallery ${index + 1}`}
                  loading="lazy"
                  decoding="async"
                  className={`w-full ${heightClasses[index % heightClasses.length]} object-cover transition-transform duration-1000 ease-out group-hover:scale-105`}
                />

                {/* Sangat Minimal Overlay: Hanya merubah sedikit warna saat di-hover agar terasa interaktif */}
                <div className="absolute inset-0 bg-[hsl(var(--primary)/0.05)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
