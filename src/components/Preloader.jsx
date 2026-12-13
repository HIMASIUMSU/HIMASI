import React, { useEffect, useState } from "react";
import { CircuitCornerSVG } from "./TechDecor";

const SESSION_KEY = "himasi_preloader_seen";
const CRITICAL_ASSETS = [
  "/Logo.png",
  "/images/bg1.webp",
  "/images/gallery/1.webp",
  "/images/AIDIL DAFFA.webp",
];

const Preloader = () => {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return sessionStorage.getItem(SESSION_KEY) !== "true";
    } catch {
      return true;
    }
  });

  const [targetProgress, setTargetProgress] = useState(10);
  const [displayProgress, setDisplayProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  // Pantau proses loading sebenarnya (DOM readyState, fonts, window load, & aset gambar kritis)
  useEffect(() => {
    if (!visible) return;

    // Tandai sesi sudah melihat loading screen sejak awal tampil agar refresh/navigasi cepat tidak memunculkannya lagi
    try {
      sessionStorage.setItem(SESSION_KEY, "true");
    } catch {
      // Abaikan jika storage dibatasi browser
    }

    let cancelled = false;
    const domImages = Array.from(document.images || []).map((img) => img.src);
    const assetUrls = Array.from(
      new Set([...CRITICAL_ASSETS, ...domImages].filter(Boolean)),
    );

    const hasWindowLoaded = document.readyState === "complete";
    const totalTasks =
      assetUrls.length +
      1 + // document.fonts.ready
      (hasWindowLoaded ? 0 : 1); // window load event

    let completedTasks = 0;

    const advance = () => {
      if (cancelled) return;
      completedTasks += 1;
      const pct = Math.min(
        100,
        Math.max(10, Math.round((completedTasks / Math.max(1, totalTasks)) * 100)),
      );
      setTargetProgress((prev) => Math.max(prev, pct));
    };

    // 1. Track real critical image loading
    assetUrls.forEach((src) => {
      const img = new Image();
      img.onload = advance;
      img.onerror = advance;
      img.src = src;
      if (img.complete) {
        img.onload = null;
        img.onerror = null;
        advance();
      }
    });

    // 2. Track real font readiness
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(advance).catch(advance);
    } else {
      advance();
    }

    // 3. Track real window load event
    const onWindowLoad = () => advance();
    if (!hasWindowLoaded) {
      window.addEventListener("load", onWindowLoad, { once: true });
    }

    // Safety fallback agar navigasi tidak pernah terhambat bila jaringan bermasalah
    const safetyTimer = window.setTimeout(() => {
      if (!cancelled) setTargetProgress(100);
    }, 3500);

    return () => {
      cancelled = true;
      window.removeEventListener("load", onWindowLoad);
      window.clearTimeout(safetyTimer);
    };
  }, [visible]);

  // Interpolasi halus angka progress menuju targetProgress yang sebenarnya
  useEffect(() => {
    if (!visible) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      const id = window.requestAnimationFrame(() =>
        setDisplayProgress(targetProgress),
      );
      return () => window.cancelAnimationFrame(id);
    }

    let rafId = null;
    const step = () => {
      setDisplayProgress((current) => {
        if (current >= targetProgress) return current;
        const delta = Math.max(1, Math.ceil((targetProgress - current) * 0.22));
        return Math.min(targetProgress, current + delta);
      });
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [visible, targetProgress]);

  // Transisi keluar halus saat seluruh aset selesai dimuat (100%)
  useEffect(() => {
    if (!visible || displayProgress < 100 || isExiting) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const exitStartDelay = prefersReducedMotion ? 80 : 180;
    const unmountDelay = prefersReducedMotion ? 160 : 480;

    const startTimer = window.setTimeout(() => {
      setIsExiting(true);
    }, exitStartDelay);

    const endTimer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(SESSION_KEY, "true");
      } catch {
        // Abaikan jika storage dibatasi browser
      }
      setVisible(false);
    }, exitStartDelay + unmountDelay);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(endTimer);
    };
  }, [visible, displayProgress, isExiting]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Memuat halaman HIMASI UMSU ${displayProgress}%`}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 overflow-hidden transition-all duration-500 ease-out ${
        isExiting
          ? "opacity-0 scale-[1.02] pointer-events-none"
          : "opacity-100 scale-100"
      }`}
      style={{
        backgroundColor: "#28258E",
        backgroundImage:
          "radial-gradient(ellipse 70% 55% at 22% 20%, rgba(50, 90, 137, 0.58) 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 80% 78%, rgba(154, 226, 181, 0.18) 0%, transparent 70%), linear-gradient(to right, rgba(154, 226, 181, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(154, 226, 181, 0.045) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 100% 100%, 48px 48px, 48px 48px",
      }}
    >
      {/* Dekorasi IT sudut layar */}
      <CircuitCornerSVG className="absolute top-6 left-0 w-52 sm:w-64 text-[#9AE2B5]/35 pointer-events-none" />
      <CircuitCornerSVG
        flip
        className="absolute bottom-6 right-0 w-52 sm:w-64 text-[#9AE2B5]/35 pointer-events-none"
      />

      {/* Efek cahaya hijau & biru di belakang logo */}
      <div
        aria-hidden="true"
        className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-[110px] opacity-40 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(154, 226, 181, 0.55) 0%, rgba(50, 90, 137, 0.7) 55%, transparent 75%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-sm w-full">
        {/* Logo dengan orbital rings */}
        <div className="relative w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center mb-8">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-[#9AE2B5]/35 border-t-[#9AE2B5] animate-spin-slow"
          />
          <div
            aria-hidden="true"
            className="absolute inset-2.5 rounded-full border border-dashed border-[#325A89] border-b-[#9AE2B5]/70 animate-spin-slow-reverse"
          />
          <div className="relative w-22 h-22 sm:w-24 sm:h-24 rounded-full bg-[#325A89]/55 border border-[#9AE2B5]/35 backdrop-blur-md flex items-center justify-center shadow-[0_0_35px_rgba(154,226,181,0.2)]">
            <img
              src="/Logo.png"
              alt="Logo HIMASI UMSU"
              className="w-14 sm:w-16 h-auto object-contain drop-shadow-lg"
            />
          </div>
        </div>

        {/* Brand & Periode */}
        <p className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.32em] text-[#9AE2B5] mb-2">
          SYSTEM_INITIALIZATION
        </p>

        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-1">
          HIMASI{" "}
          <span className="text-[#9AE2B5] font-mono">2026/2027</span>
        </h1>

        <p className="text-xs text-white/75 tracking-wide mb-7">
          Universitas Muhammadiyah Sumatera Utara
        </p>

        {/* Progress Bar & Real Percentage */}
        <div className="w-full max-w-[260px]">
          <div className="flex items-center justify-between text-[11px] font-mono font-bold mb-2">
            <span className="text-white/70 tracking-wider uppercase">
              Loading Assets
            </span>
            <span className="text-[#9AE2B5] tabular-nums">
              {displayProgress}%
            </span>
          </div>

          <div className="w-full h-1.5 rounded-full bg-[#325A89]/60 overflow-hidden border border-[#9AE2B5]/20">
            <div
              className="h-full rounded-full transition-[width] duration-150 ease-out shadow-[0_0_12px_rgba(154,226,181,0.7)]"
              style={{
                width: `${displayProgress}%`,
                background:
                  "linear-gradient(90deg, #325A89 0%, #9AE2B5 100%)",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
