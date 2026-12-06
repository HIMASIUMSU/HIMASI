import React, { useState, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight, MoveHorizontal } from "lucide-react";
import pengurusData from "../data/pengurus.json";

const SWIPE_THRESHOLD = 55;
const MAX_DRAG_OFFSET = 220;

const Pimpinan = () => {
  const pimpinan = pengurusData?.pimpinan ?? [];
  const total = pimpinan.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    lastDx: 0,
    lockedAxis: null,
  });

  const goNext = useCallback(() => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handlePointerDown = (e) => {
    if (total <= 1) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;

    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      lastDx: 0,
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
        // User is scrolling vertically; release card drag so page scroll stays smooth
        state.lockedAxis = "y";
        state.active = false;
        return;
      }
      state.lockedAxis = "x";
      setIsDragging(true);
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }

    if (state.lockedAxis === "x") {
      const clamped = Math.max(
        -MAX_DRAG_OFFSET,
        Math.min(MAX_DRAG_OFFSET, dx),
      );
      state.lastDx = clamped;
      setDragOffset(clamped);
    }
  };

  const finishDrag = (e) => {
    const state = dragRef.current;
    if (!state.active && state.lockedAxis !== "x") return;

    if (state.lockedAxis === "x") {
      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      if (state.lastDx <= -SWIPE_THRESHOLD) {
        goNext();
      } else if (state.lastDx >= SWIPE_THRESHOLD) {
        goPrev();
      }
    }

    dragRef.current = {
      active: false,
      startX: 0,
      startY: 0,
      lastDx: 0,
      lockedAxis: null,
    };
    setIsDragging(false);
    setDragOffset(0);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    }
  };

  if (total === 0) return null;

  const formattedIndex = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");
  const dragProgress = Math.min(Math.abs(dragOffset) / 140, 1);

  return (
    <section className="relative py-20 md:py-28 px-6 bg-[hsl(var(--himasi-bg))] text-[hsl(var(--himasi-ink))] overflow-x-clip transition-colors duration-300">
      {/* Smooth top transition from WelcomeSection */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-[hsl(var(--background))] to-transparent pointer-events-none z-0"
      />

      {/* Subtle ambient depth */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-0 w-[380px] h-[380px] rounded-full blur-[120px] opacity-25 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, hsl(var(--himasi-accent-strong) / 0.5) 0%, transparent 70%)",
        }}
      />

      <div className="container relative z-10 mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* KOLOM KIRI: INTERACTIVE SWIPEABLE PROFILE CARD STACK */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Profil Pimpinan HIMASI UMSU"
              tabIndex={0}
              onKeyDown={handleKeyDown}
              className="w-full max-w-[380px] sm:max-w-[400px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--himasi-accent-strong))] rounded-[2rem]"
            >
              {/* Card Stack Stage */}
              <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={finishDrag}
                onPointerCancel={finishDrag}
                className={`relative h-[460px] sm:h-[500px] pr-4 sm:pr-6 pb-5 touch-pan-y select-none ${
                  isDragging ? "cursor-grabbing" : "cursor-grab"
                }`}
              >
                {pimpinan.map((person, index) => {
                  const relativeIndex = (index - activeIndex + total) % total;
                  const isFront = relativeIndex === 0;

                  let cardTransform = "";
                  let zIndexClass = "z-0";
                  let opacityClass = "opacity-0 pointer-events-none";

                  if (relativeIndex === 0) {
                    const rotation = dragOffset * 0.035;
                    cardTransform = `translate3d(${dragOffset}px, 0px, 0) rotate(${rotation}deg) scale(1)`;
                    zIndexClass = "z-30";
                    opacityClass = "opacity-100";
                  } else if (relativeIndex === 1) {
                    const boost = dragProgress * 0.03;
                    const shift = 12 - dragProgress * 6;
                    cardTransform = `translate3d(${shift}px, ${shift}px, 0) scale(${0.95 + boost})`;
                    zIndexClass = "z-20";
                    opacityClass = "opacity-95 pointer-events-none";
                  } else if (relativeIndex === 2) {
                    const boost = dragProgress * 0.02;
                    const shift = 22 - dragProgress * 6;
                    cardTransform = `translate3d(${shift}px, ${shift}px, 0) scale(${0.91 + boost})`;
                    zIndexClass = "z-10";
                    opacityClass = "opacity-80 pointer-events-none";
                  } else {
                    cardTransform =
                      "translate3d(26px, 26px, 0) scale(0.88)";
                    zIndexClass = "z-0";
                    opacityClass = "opacity-0 pointer-events-none";
                  }

                  return (
                    <article
                      key={person.id}
                      aria-hidden={!isFront}
                      style={{
                        transform: cardTransform,
                        transition:
                          isFront && isDragging
                            ? "none"
                            : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 350ms ease",
                      }}
                      className={`absolute inset-y-0 left-0 right-4 sm:right-6 bottom-5 rounded-[2rem] bg-[hsl(var(--himasi-surface))] border border-[hsl(var(--himasi-border))] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col ${zIndexClass} ${opacityClass}`}
                    >
                      {/* Top card bar */}
                      <div className="flex items-center justify-between px-6 pt-5 pb-2 z-20">
                        <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[hsl(var(--himasi-ink)/0.7)]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--himasi-accent-strong))]" />
                          Pimpinan
                        </span>

                        <span className="text-xs font-black tabular-nums tracking-widest text-[hsl(var(--himasi-accent-strong))]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Portrait Stage */}
                      <div className="relative flex-1 overflow-hidden flex items-end justify-center px-4">
                        {/* Minimalist geometric ring behind portrait */}
                        <div
                          aria-hidden="true"
                          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 sm:w-64 sm:h-64 rounded-full border border-[hsl(var(--himasi-accent-strong)/0.28)] bg-[hsl(var(--himasi-accent)/0.12)]"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 sm:w-48 sm:h-48 rounded-full border border-dashed border-[hsl(var(--himasi-border)/0.75)]"
                        />

                        <img
                          src={person.image}
                          alt={`${person.name} - ${person.role}`}
                          draggable={false}
                          className="relative z-10 w-full h-full object-contain object-bottom scale-[1.06] origin-bottom select-none pointer-events-none drop-shadow-[0_14px_24px_rgba(0,0,0,0.28)]"
                        />

                        {/* Subtle bottom blend into info panel */}
                        <div
                          aria-hidden="true"
                          className="absolute bottom-0 inset-x-0 h-8 bg-gradient-to-t from-[hsl(var(--himasi-surface))] to-transparent z-10 pointer-events-none"
                        />
                      </div>

                      {/* Integrated Identity Panel */}
                      <div className="relative z-20 bg-[hsl(var(--himasi-surface))] border-t border-[hsl(var(--himasi-border)/0.85)] px-6 py-5 text-left">
                        <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[hsl(var(--himasi-accent-strong))]">
                          {person.role}
                        </p>
                        <h3 className="text-xl sm:text-2xl font-black tracking-tight text-[hsl(var(--himasi-ink))] mt-1">
                          {person.name}
                        </h3>
                        {person.desc && (
                          <p className="text-xs sm:text-sm text-[hsl(var(--himasi-ink)/0.75)] mt-1.5 line-clamp-2 leading-relaxed">
                            {person.desc}
                          </p>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Navigation & Indicator Bar */}
              <div className="mt-5 flex items-center justify-between gap-4 pr-4 sm:pr-6">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Pimpinan sebelumnya"
                    className="w-11 h-11 rounded-full border border-[hsl(var(--himasi-border))] bg-[hsl(var(--himasi-surface))] text-[hsl(var(--himasi-ink))] flex items-center justify-center hover:border-[hsl(var(--himasi-accent-strong))] hover:text-[hsl(var(--himasi-accent-strong))] active:scale-95 transition-all duration-200 cursor-pointer shadow-xs"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Pimpinan berikutnya"
                    className="w-11 h-11 rounded-full border border-[hsl(var(--himasi-border))] bg-[hsl(var(--himasi-surface))] text-[hsl(var(--himasi-ink))] flex items-center justify-center hover:border-[hsl(var(--himasi-accent-strong))] hover:text-[hsl(var(--himasi-accent-strong))] active:scale-95 transition-all duration-200 cursor-pointer shadow-xs"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>

                {/* Pagination Dots */}
                <div
                  className="flex items-center gap-2"
                  role="tablist"
                  aria-label="Pilih pimpinan"
                >
                  {pimpinan.map((person, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={person.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Tampilkan ${person.name} (${person.role})`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                          isActive
                            ? "w-7 bg-[hsl(var(--himasi-accent-strong))]"
                            : "w-2 bg-[hsl(var(--himasi-ink)/0.25)] hover:bg-[hsl(var(--himasi-ink)/0.5)]"
                        }`}
                      />
                    );
                  })}
                </div>

                {/* Counter */}
                <div
                  aria-live="polite"
                  className="text-sm font-black tabular-nums tracking-widest text-[hsl(var(--himasi-ink)/0.85)]"
                >
                  <span>{formattedIndex}</span>
                  <span className="mx-1 text-[hsl(var(--himasi-ink)/0.4)]">
                    /
                  </span>
                  <span className="text-[hsl(var(--himasi-ink)/0.5)]">
                    {formattedTotal}
                  </span>
                </div>
              </div>

              {/* Subtle swipe/drag hint */}
              <div className="mt-3 flex items-center justify-center sm:justify-start gap-2 pr-4 sm:pr-6 text-[11px] font-medium tracking-wide text-[hsl(var(--himasi-ink)/0.55)]">
                <MoveHorizontal size={14} />
                <span>Geser atau tarik kartu untuk melihat pimpinan</span>
              </div>
            </div>
          </div>

          {/* KOLOM KANAN: IDENTITAS HIMASI, HEADLINE, DESKRIPSI & STATISTIK */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[hsl(var(--himasi-border))] bg-[hsl(var(--himasi-surface)/0.75)] mb-6">
              <span className="w-2 h-2 rounded-full bg-[hsl(var(--himasi-accent-strong))]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[hsl(var(--himasi-ink)/0.85)]">
                Pimpinan HIMASI • 2026 — 2027
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-[1.12] text-[hsl(var(--himasi-ink))] mb-6">
              Together We Grow,{" "}
              <span className="text-[hsl(var(--himasi-accent-strong))]">
                Together We Create
              </span>
            </h2>

            <p className="text-base sm:text-lg text-[hsl(var(--himasi-ink)/0.8)] leading-relaxed max-w-xl mb-8">
              HIMASI UMSU merupakan wadah bagi mahasiswa Sistem Informasi untuk
              berkembang, berkolaborasi, berinovasi, serta menciptakan
              kontribusi nyata di bidang teknologi dan organisasi.
            </p>

            {/* Minimalist Accent Divider */}
            <div className="w-full max-w-md flex items-center gap-3 mb-8">
              <div className="h-1 w-14 rounded-full bg-[hsl(var(--himasi-accent-strong))]" />
              <div className="h-px flex-1 bg-[hsl(var(--himasi-border))]" />
            </div>

            {/* Statistik Organisasi: 04 DIVISI & 42 ANGGOTA */}
            <div className="grid grid-cols-2 gap-8 sm:gap-12 w-full max-w-md">
              <div className="relative pl-4 border-l-2 border-[hsl(var(--himasi-accent-strong))]">
                <div className="text-5xl sm:text-6xl font-black tracking-tighter tabular-nums leading-none text-[hsl(var(--himasi-ink))]">
                  04
                </div>
                <div className="mt-2.5 text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-[hsl(var(--himasi-accent-strong))]">
                  DIVISI
                </div>
              </div>

              <div className="relative pl-4 border-l-2 border-[hsl(var(--himasi-accent-strong))]">
                <div className="text-5xl sm:text-6xl font-black tracking-tighter tabular-nums leading-none text-[hsl(var(--himasi-ink))]">
                  42
                </div>
                <div className="mt-2.5 text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-[hsl(var(--himasi-accent-strong))]">
                  ANGGOTA
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth bottom transition into MomentSection */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-b from-transparent to-[hsl(var(--background))] pointer-events-none z-0"
      />
    </section>
  );
};

export default Pimpinan;
