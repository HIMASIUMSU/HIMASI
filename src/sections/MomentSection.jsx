import React, { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Maximize2,
  Pause,
  Play,
  X,
} from "lucide-react";
import { CircuitCornerSVG } from "../components/TechDecor";

const MOMENTS = [
  {
    src: "/images/gallery/1.webp",
    code: "LOG_01",
    title: "Learning Map Himasi",
  },
  {
    src: "/images/gallery/2.webp",
    code: "LOG_02",
    title: "Momen Kebersamaan Pengurus",
  },
  {
    src: "/images/gallery/3.webp",
    code: "LOG_03",
    title: "HIMASI Di PT. Pelindo",
  },
  {
    src: "/images/gallery/4.webp",
    code: "LOG_04",
    title: "Dokumentasi Bersama Pihak Pelindo",
  },
  {
    src: "/images/gallery/5.webp",
    code: "LOG_05",
    title: "Semangat Solid Mahasiswa Sistem Informasi",
  },
  {
    src: "/images/gallery/6.webp",
    code: "LOG_06",
    title: "Keseruan Bersama HIMASI",
  },
  {
    src: "/images/gallery/7.webp",
    code: "LOG_07",
    title: "Jejak Langkah Kabinet HIMASI",
  },
  {
    src: "/images/gallery/8.webp",
    code: "LOG_08",
    title: "Harmoni Teknologi & Organisasi",
  },
];

// Susunan kolom asimetris / masonry-inspired dari 8 foto unik (tanpa duplikasi foto di dalam track)
const MASONRY_COLUMNS = [
  {
    type: "single",
    items: [
      {
        index: 0,
        sizeClass:
          "w-[235px] sm:w-[295px] md:w-[355px] h-[320px] sm:h-[375px] md:h-[420px]",
      },
    ],
  },
  {
    type: "stack",
    items: [
      {
        index: 1,
        sizeClass:
          "w-[220px] sm:w-[270px] md:w-[320px] h-[170px] sm:h-[198px] md:h-[222px]",
      },
      {
        index: 2,
        sizeClass:
          "w-[220px] sm:w-[270px] md:w-[320px] h-[136px] sm:h-[162px] md:h-[182px]",
      },
    ],
  },
  {
    type: "single",
    offsetClass: "-translate-y-2 md:-translate-y-3",
    items: [
      {
        index: 3,
        sizeClass:
          "w-[205px] sm:w-[245px] md:w-[285px] h-[290px] sm:h-[340px] md:h-[385px]",
      },
    ],
  },
  {
    type: "stack",
    items: [
      {
        index: 4,
        sizeClass:
          "w-[230px] sm:w-[280px] md:w-[330px] h-[140px] sm:h-[164px] md:h-[188px]",
      },
      {
        index: 5,
        sizeClass:
          "w-[230px] sm:w-[280px] md:w-[330px] h-[166px] sm:h-[196px] md:h-[216px]",
      },
    ],
  },
  {
    type: "single",
    offsetClass: "translate-y-2 md:translate-y-3",
    items: [
      {
        index: 6,
        sizeClass:
          "w-[220px] sm:w-[270px] md:w-[310px] h-[285px] sm:h-[335px] md:h-[375px]",
      },
    ],
  },
  {
    type: "single",
    items: [
      {
        index: 7,
        sizeClass:
          "w-[250px] sm:w-[315px] md:w-[380px] h-[310px] sm:h-[365px] md:h-[410px]",
      },
    ],
  },
];

const MomentSection = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const trackWrapperRef = useRef(null);
  const dragOffsetRef = useRef(0);
  const dragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    moved: false,
    lockedAxis: null,
  });

  const closeModal = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + MOMENTS.length) % MOMENTS.length,
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % MOMENTS.length,
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, closeModal, showPrev, showNext]);

  const handlePointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
      lockedAxis: null,
    };
  };

  const handlePointerMove = (e) => {
    const state = dragRef.current;
    if (!state.active) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;

    if (state.lockedAxis === null) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        state.lockedAxis = "y";
        state.active = false;
        return;
      }
      state.lockedAxis = "x";
      state.moved = true;
      setIsDragging(true);
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }

    if (state.lockedAxis === "x") {
      const clamped = Math.max(-240, Math.min(240, dx));
      dragOffsetRef.current = clamped;
      if (trackWrapperRef.current) {
        trackWrapperRef.current.style.transition = "none";
        trackWrapperRef.current.style.transform = `translate3d(${clamped}px, 0, 0)`;
      }
    }
  };

  const finishDrag = (e) => {
    const state = dragRef.current;
    if (!state.active && state.lockedAxis !== "x") return;

    if (state.lockedAxis === "x") {
      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }

    state.active = false;
    state.lockedAxis = null;
    dragOffsetRef.current = 0;
    setIsDragging(false);

    if (trackWrapperRef.current) {
      trackWrapperRef.current.style.transition =
        "transform 450ms cubic-bezier(0.22, 1, 0.36, 1)";
      trackWrapperRef.current.style.transform = "translate3d(0px, 0, 0)";
    }

    // Reset `moved` setelah click event selesai agar drag tidak membuka lightbox
    window.setTimeout(() => {
      dragRef.current.moved = false;
    }, 50);
  };

  const handleCardClick = (index) => {
    if (dragRef.current.moved) return;
    setSelectedIndex(index);
  };

  const playState =
    isPaused || isHovered || isDragging ? "paused" : "running";
  const activePhoto = selectedIndex !== null ? MOMENTS[selectedIndex] : null;

  const renderCard = (itemCfg, trackPrefix) => {
    const item = MOMENTS[itemCfg.index];
    return (
      <button
        key={`${trackPrefix}-${item.code}`}
        type="button"
        onClick={() => handleCardClick(itemCfg.index)}
        aria-label={`Buka foto ${item.title}`}
        className={`group relative overflow-hidden rounded-2xl md:rounded-[1.75rem] bg-card dark:bg-[#325A89]/45 border border-border dark:border-[#9AE2B5]/30 shadow-lg hover:shadow-[0_20px_45px_-12px_hsl(var(--primary)/0.38)] dark:hover:shadow-[0_20px_45px_-12px_rgba(154,226,181,0.32)] hover:border-primary/70 dark:hover:border-[#9AE2B5] transition-[transform,box-shadow,border-color] duration-500 hover:z-40 hover:-translate-y-2.5 hover:scale-[1.02] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0 ${itemCfg.sizeClass}`}
      >
        <img
          src={item.src}
          alt={item.title}
          draggable={false}
          decoding="async"
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 select-none pointer-events-none"
        />

        {/* Overlay ringan seperti versi awal yang cerah saat di-hover */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/25 group-hover:bg-transparent transition-colors duration-500"
        />

        {/* Tag kode frame minimalis */}
        <div className="absolute top-3 left-3 sm:top-3.5 sm:left-3.5 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 border border-white/15 text-[10px] font-mono font-bold tracking-widest text-white/90">
          <span className="w-1.5 h-1.5 rounded-full bg-[#9AE2B5]" />
          <span>{item.code}</span>
        </div>

        <div className="absolute top-3 right-3 sm:top-3.5 sm:right-3.5 z-10 w-8 h-8 rounded-full bg-black/60 border border-white/20 text-white flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
          <Maximize2 size={14} />
        </div>

        {/* Caption saat hover */}
        <div className="absolute bottom-0 inset-x-0 p-3.5 sm:p-4 z-10 bg-gradient-to-t from-black/80 via-black/35 to-transparent translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <p className="text-xs sm:text-sm font-bold text-white leading-snug line-clamp-2 drop-shadow">
            {item.title}
          </p>
        </div>
      </button>
    );
  };

  const renderTrack = (trackPrefix, isDuplicate = false) => (
    <div
      aria-hidden={isDuplicate || undefined}
      className={`moment-infinite-track flex items-center shrink-0 ${isDuplicate ? "marquee-duplicate" : ""}`}
      style={{
        animationPlayState: playState,
      }}
    >
      {MASONRY_COLUMNS.map((col, colIdx) => (
        <div
          key={`${trackPrefix}-col-${colIdx}`}
          className={`flex flex-col gap-3.5 md:gap-4 mx-2 sm:mx-2.5 md:mx-3 shrink-0 ${
            col.offsetClass || ""
          }`}
        >
          {col.items.map((itemCfg) => renderCard(itemCfg, trackPrefix))}
        </div>
      ))}
    </div>
  );

  return (
    <section className="relative py-20 md:py-28 bg-[hsl(var(--background))] overflow-x-clip transition-colors duration-300">
      {/* Dekorasi IT Minimalis */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute top-10 right-0 w-64 h-64 tech-dot-pattern opacity-45 dark:opacity-35 pointer-events-none"
      />
      <CircuitCornerSVG
        aria-hidden="true"
        className="hidden lg:block absolute top-6 left-0 w-60 text-primary/30 dark:text-[#9AE2B5]/30 pointer-events-none"
      />

      <div className="container relative z-10 mx-auto px-6 max-w-7xl">
        {/* === HEADER & FUTURISTIC TYPOGRAPHY HIMASI 2026/2027 === */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 md:mb-12 text-left">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-card/85 dark:bg-[#325A89]/65 border border-border dark:border-[#9AE2B5]/35 shadow-xs mb-5">
              <Cpu
                size={14}
                className="text-primary dark:text-[#9AE2B5] shrink-0"
              />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-foreground/80 dark:text-[#9AE2B5]">
                SYS_ARCHIVE // MOMEN KEBERSAMAAN
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary dark:bg-[#9AE2B5] animate-pulse-subtle" />
            </div>

            {/* Typography HIMASI 2026/2027 */}
            <h2 className="flex flex-wrap items-baseline gap-x-4 gap-y-2 leading-none tracking-tighter">
              <span className="text-4xl sm:text-6xl lg:text-7xl font-black text-foreground dark:text-white">
                HIMASI
              </span>
              <span className="inline-flex items-center gap-1.5 sm:gap-2.5 text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight">
                <span className="font-mono text-primary/70 dark:text-[#9AE2B5]/70 text-2xl sm:text-4xl font-bold">
                  [
                </span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--secondary))] dark:from-[#9AE2B5] dark:to-white text-glow">
                  2026
                </span>
                <span className="font-mono text-foreground/40 dark:text-[#9AE2B5]/60 font-light">
                  /
                </span>
                <span className="moment-year-outline">2027</span>
                <span className="font-mono text-primary/70 dark:text-[#9AE2B5]/70 text-2xl sm:text-4xl font-bold">
                  ]
                </span>
              </span>
            </h2>

            {/* Garis aksen IT + Binary watermark */}
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <div className="h-[2px] w-16 rounded-full bg-gradient-to-r from-[hsl(var(--primary))] to-transparent dark:from-[#9AE2B5]" />
              <span className="font-mono text-[10px] sm:text-xs tracking-[0.22em] text-foreground/45 dark:text-[#9AE2B5]/60 select-none">
                01001000 01001001 01001101 01000001 01010011 01001001
              </span>
            </div>

            <p className="mt-4 text-sm sm:text-base text-foreground/75 dark:text-white/80 max-w-2xl leading-relaxed">
              Potret kolaborasi, dedikasi, dan perjalanan mahasiswa Sistem
              Informasi UMSU dalam membangun inovasi serta kebersamaan di setiap
              momen organisasi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 justify-start lg:justify-end">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-pressed={isPaused}
              aria-label={
                isPaused ? "Lanjutkan animasi galeri" : "Jeda animasi galeri"
              }
              className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-card dark:bg-[#325A89]/75 border border-border dark:border-[#9AE2B5]/35 text-xs font-bold uppercase tracking-wider text-foreground dark:text-white hover:border-primary dark:hover:border-[#9AE2B5] hover:text-primary dark:hover:text-[#9AE2B5] shadow-sm transition-all duration-300 cursor-pointer"
            >
              {isPaused ? <Play size={14} /> : <Pause size={14} />}
              <span>{isPaused ? "Putar" : "Jeda"}</span>
            </button>

            <Link
              to="/gallery"
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-card dark:bg-[#325A89]/75 border border-border dark:border-[#9AE2B5]/40 text-sm font-bold text-foreground dark:text-white hover:border-primary dark:hover:border-[#9AE2B5] hover:text-primary dark:hover:text-[#9AE2B5] shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <span>Lihat Semua Galeri</span>
              <ArrowUpRight
                size={17}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* === MOVING ASYMMETRICAL MASONRY-INSPIRED PHOTO STREAM === */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        className={`moment-marquee-container relative z-10 w-full py-6 overflow-hidden moment-marquee-mask touch-pan-y select-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <div
          ref={trackWrapperRef}
          className="flex w-max items-center will-change-transform"
          style={{
            transition: isDragging
              ? "none"
              : "transform 450ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {renderTrack("track1", false)}
          {renderTrack("track2", true)}
        </div>
      </div>

      {/* === LIGHTBOX PREVIEW MODAL (Full Frame Tanpa Terpotong) === */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={closeModal}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-3xl bg-card dark:bg-[#28258E] border border-border dark:border-[#9AE2B5]/35 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-border dark:border-[#9AE2B5]/20">
              <div className="flex items-center gap-2.5 text-left">
                <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-primary/15 text-primary dark:bg-[#9AE2B5]/15 dark:text-[#9AE2B5]">
                  {activePhoto.code}
                </span>
                <span className="text-sm font-bold text-foreground dark:text-white truncate">
                  {activePhoto.title}
                </span>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Tutup pratinjau foto"
                className="w-9 h-9 rounded-full border border-border dark:border-[#9AE2B5]/35 flex items-center justify-center text-foreground dark:text-white hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative bg-black/40 flex items-center justify-center max-h-[75vh] p-3 sm:p-5">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="max-h-[68vh] w-auto max-w-full object-contain rounded-xl"
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label="Foto sebelumnya"
                className="absolute left-3 sm:left-5 w-10 h-10 rounded-full bg-black/60 hover:bg-primary text-white hover:text-primary-foreground border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Foto berikutnya"
                className="absolute right-3 sm:right-5 w-10 h-10 rounded-full bg-black/60 hover:bg-primary text-white hover:text-primary-foreground border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default MomentSection;
