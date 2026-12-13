import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  GraduationCap,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";
import { getVerifiedSocials } from "../config/socials";

const logo = "/Logo.png";
const groupPhoto = "/images/bg1.webp";

const TikTokIcon = ({ size = 18, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M19 14v1a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4h2v2" />
    <path d="M11 11.5a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0Z" />
    <path d="M16 11.5V1a1.5 1.5 0 0 1 1.5 1.5h.5A2.5 2.5 0 0 0 20.5 5v0a2.5 2.5 0 0 0 1 1" />
  </svg>
);

const SOCIAL_ICONS = {
  instagram: Instagram,
  tiktok: TikTokIcon,
  linkedin: Linkedin,
  youtube: Youtube,
};

const FlowerOrnament = ({ className = "", petals = 8 }) => {
  const angles = Array.from({ length: petals }, (_, i) => (360 / petals) * i);
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {angles.map((angle) => (
        <ellipse
          key={angle}
          cx="60"
          cy="28"
          rx="11"
          ry="22"
          transform={`rotate(${angle} 60 60)`}
          stroke="currentColor"
          strokeWidth="2"
          fill="currentColor"
          fillOpacity="0.1"
        />
      ))}
      <circle
        cx="60"
        cy="60"
        r="12"
        stroke="currentColor"
        strokeWidth="2"
        fill="currentColor"
        fillOpacity="0.22"
      />
      <circle cx="60" cy="60" r="4.5" fill="currentColor" />
    </svg>
  );
};

const StarOrnament = ({ className = "" }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M32 4L38.2 25.8L60 32L38.2 38.2L32 60L25.8 38.2L4 32L25.8 25.8L32 4Z"
      fill="currentColor"
      fillOpacity="0.2"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

const SparkleOrnament = ({ className = "" }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M16 2C16.8 10.6 21.4 15.2 30 16C21.4 16.8 16.8 21.4 16 30C15.2 21.4 10.6 16.8 2 16C10.6 15.2 15.2 10.6 16 2Z"
      fill="currentColor"
    />
  </svg>
);

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPref = () => setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener?.("change", updateMotionPref);

    if (mediaQuery.matches) {
      return () => mediaQuery.removeEventListener?.("change", updateMotionPref);
    }

    let rafId = null;
    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, 640));
        rafId = null;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      mediaQuery.removeEventListener?.("change", updateMotionPref);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const socials = getVerifiedSocials();
  const parallaxBg = prefersReducedMotion ? 0 : scrollY * 0.16;
  const parallaxText = prefersReducedMotion ? 0 : scrollY * -0.05;
  const textOpacity = prefersReducedMotion
    ? 1
    : Math.max(0.28, 1 - scrollY / 700);
  const ornamentDriftDown = prefersReducedMotion ? 0 : scrollY * 0.09;
  const ornamentDriftUp = prefersReducedMotion ? 0 : scrollY * -0.07;

  return (
    <section className="hero-photo-section relative min-h-screen flex items-center pt-24 pb-28 sm:pb-36 lg:pt-28 lg:pb-40 overflow-hidden bg-background transition-colors duration-300">
      {/* 1. Background Layer: Dokumentasi HIMASI (/images/bg1.webp) + Parallax */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          role="img"
          aria-label="Dokumentasi Kegiatan HIMASI UMSU"
          className="absolute inset-0 w-full h-full will-change-transform"
          style={{
            backgroundImage: `url("${groupPhoto}")`,
            backgroundSize: "cover",
            backgroundPosition: "center center",
            transform: `translate3d(0, ${parallaxBg}px, 0) scale(1.08)`,
          }}
        />

        {/* Overlay adaptif Light Mode & Dark Mode agar teks terbaca tanpa menghilangkan foto */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#f8fafc]/92 via-[#f8fafc]/68 to-[#f8fafc]/22 dark:from-[#28258E]/92 dark:via-[#28258E]/68 dark:to-[#325A89]/35 transition-colors duration-500" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#f8fafc]/50 via-transparent to-[#f8fafc]/55 dark:from-[#28258E]/50 dark:via-transparent dark:to-[#28258E]/65 transition-colors duration-500" />
      </div>

      {/* 2. Ornamen Bunga, Bintang, Sparkle & Lingkaran Dekoratif (di luar area teks & tombol) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 pointer-events-none overflow-hidden"
      >
        {/* Bunga besar kanan atas — berputar perlahan */}
        <div
          className="absolute top-20 right-4 sm:top-24 sm:right-10 md:right-16 will-change-transform"
          style={{ transform: `translate3d(0, ${ornamentDriftDown}px, 0)` }}
        >
          <FlowerOrnament
            petals={8}
            className="w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 text-primary/75 dark:text-[#9AE2B5]/70 animate-spin-slow"
          />
        </div>

        {/* Lingkaran orbit dekoratif kanan atas */}
        <div
          className="hidden sm:block absolute top-16 right-2 md:right-10 w-36 h-36 md:w-48 md:h-48 rounded-full border border-dashed border-foreground/20 dark:border-[#9AE2B5]/30 animate-spin-slow-reverse"
        />

        {/* Bunga kedua kanan bawah (di atas wave) */}
        <div
          className="hidden md:block absolute bottom-32 right-12 lg:right-24 will-change-transform"
          style={{ transform: `translate3d(0, ${ornamentDriftUp}px, 0)` }}
        >
          <FlowerOrnament
            petals={6}
            className="w-20 h-20 lg:w-24 lg:h-24 text-secondary/70 dark:text-[#9AE2B5]/60 animate-spin-slow-reverse"
          />
        </div>

        {/* Bintang mengapung kanan tengah */}
        <div
          className="hidden sm:block absolute top-[44%] right-8 md:right-20 will-change-transform"
          style={{ transform: `translate3d(0, ${ornamentDriftUp}px, 0)` }}
        >
          <StarOrnament className="w-10 h-10 md:w-12 md:h-12 text-primary dark:text-[#9AE2B5] animate-float" />
        </div>

        {/* Bintang & sparkle atas kiri (di atas area header badge) */}
        <div
          className="hidden md:block absolute top-24 left-[36%] will-change-transform"
          style={{ transform: `translate3d(0, ${ornamentDriftDown}px, 0)` }}
        >
          <StarOrnament
            className="w-7 h-7 text-secondary/80 dark:text-[#9AE2B5]/75 animate-twinkle"
          />
        </div>

        {/* Sparkles kecil dengan durasi berbeda */}
        <SparkleOrnament
          className="absolute top-32 right-28 sm:right-44 w-4 h-4 sm:w-5 sm:h-5 text-primary dark:text-[#9AE2B5] animate-twinkle"
        />
        <div
          className="hidden sm:block absolute bottom-40 right-[34%]"
          style={{ animationDelay: "1.3s" }}
        >
          <SparkleOrnament className="w-5 h-5 text-secondary dark:text-[#9AE2B5]/85 animate-float" />
        </div>
        <div
          className="hidden lg:block absolute bottom-36 left-24"
          style={{ animationDelay: "0.7s" }}
        >
          <SparkleOrnament className="w-4 h-4 text-primary/80 dark:text-[#9AE2B5]/75 animate-twinkle" />
        </div>

        {/* Lingkaran kecil & garis aksen */}
        <div className="hidden lg:block absolute top-36 right-[28%] w-3 h-3 rounded-full border-2 border-primary dark:border-[#9AE2B5] animate-pulse-subtle" />
        <div className="hidden md:block absolute bottom-44 right-8 w-16 h-px bg-gradient-to-r from-transparent via-primary/60 dark:via-[#9AE2B5]/60 to-transparent" />
      </div>

      {/* 3. Social Media Floating Sidebar (Desktop Left Edge) */}
      {socials.length > 0 && (
        <aside
          aria-label="Media sosial resmi HIMASI UMSU"
          className="hidden lg:flex flex-col items-center gap-3 absolute left-5 xl:left-9 top-1/2 -translate-y-1/2 z-30"
        >
          <span
            aria-hidden="true"
            className="w-px h-10 bg-foreground/25 dark:bg-[#9AE2B5]/40"
          />
          {socials.map((social) => {
            const Icon = SOCIAL_ICONS[social.id];
            if (!Icon) return null;
            return (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} HIMASI UMSU`}
                className="group relative w-11 h-11 rounded-full border border-foreground/20 dark:border-[#9AE2B5]/45 bg-card/85 dark:bg-[#325A89]/85 backdrop-blur-sm text-foreground dark:text-white flex items-center justify-center shadow-md hover:border-primary dark:hover:border-[#9AE2B5] hover:bg-primary dark:hover:bg-[#9AE2B5] hover:text-primary-foreground dark:hover:text-[#28258E] hover:scale-110 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Icon size={18} />
                <span className="pointer-events-none absolute left-14 px-3 py-1 rounded-full text-xs font-bold tracking-wide whitespace-nowrap bg-foreground text-background dark:bg-[#9AE2B5] dark:text-[#28258E] shadow-lg opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200">
                  {social.label}
                </span>
              </a>
            );
          })}
          <span
            aria-hidden="true"
            className="w-px h-10 bg-foreground/25 dark:bg-[#9AE2B5]/40"
          />
        </aside>
      )}

      {/* 4. Main Content Layer */}
      <div
        className="container relative z-20 mx-auto px-6 lg:pl-20 xl:pl-24 will-change-transform"
        style={{
          transform: `translate3d(0, ${parallaxText}px, 0)`,
          opacity: textOpacity,
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Kolom Kiri: Editorial Typography & CTA */}
          <div className="lg:col-span-8 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Universitas Identity Pill */}
            <div className="animate-fade-in opacity-0 fill-mode-forwards inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-card/85 dark:bg-[#325A89]/85 backdrop-blur-md border border-border dark:border-[#9AE2B5]/35 shadow-sm mb-6">
              <GraduationCap
                size={18}
                className="text-primary dark:text-[#9AE2B5] shrink-0"
              />
              <span className="text-xs sm:text-sm font-bold tracking-wide text-foreground/90 dark:text-white">
                Universitas Muhammadiyah Sumatera Utara
              </span>
            </div>

            {/* Editorial Headline Bertingkat */}
            <h1 className="animate-fade-in-delay-1 opacity-0 fill-mode-forwards text-4xl sm:text-6xl md:text-7xl lg:text-[4.5rem] font-black leading-[1.08] tracking-tight text-foreground dark:text-white mb-5">
              <span className="block">
                Tumbuh Bersama
              </span>
              <span className="block mt-1 sm:mt-2">
                <span className="italic hero-outline-text">
                  Berkarya &
                </span>{" "}
                <span className="italic text-primary dark:text-[#9AE2B5] text-glow">
                  Berinovasi.
                </span>
              </span>
            </h1>


            {/* Nama Organisasi */}
            <p className="animate-fade-in-delay-1 opacity-0 fill-mode-forwards text-xs sm:text-sm font-extrabold uppercase tracking-[0.26em] text-secondary dark:text-[#9AE2B5] mb-4">
              Kolaborasi Dalam Setiap Inovasi • HIMASI UMSU
            </p>

            {/* Deskripsi Singkat */}
            <p className="animate-fade-in-delay-2 opacity-0 fill-mode-forwards text-sm sm:text-base md:text-lg text-foreground/85 dark:text-white/90 max-w-xl leading-relaxed mb-8 font-medium">
              Wadah kolaborasi, inovasi teknologi, dan pengembangan potensi
              akademik maupun organisasi mahasiswa Sistem Informasi Universitas
              Muhammadiyah Sumatera Utara.
            </p>

            {/* Tombol CTA */}
            <div className="animate-fade-in-delay-3 opacity-0 fill-mode-forwards flex flex-wrap gap-3.5 sm:gap-4 justify-center lg:justify-start">
              <Link
                to="/about"
                className="cosmic-button group inline-flex items-center gap-3 px-7 sm:px-9 py-3.5 text-sm sm:text-base font-bold"
              >
                Tentang Kami
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>

              <Link
                to="/kegiatan"
                className="inline-flex items-center gap-2 px-7 sm:px-9 py-3.5 text-sm sm:text-base rounded-full border-2 border-foreground/25 dark:border-[#9AE2B5]/55 font-bold text-foreground dark:text-white bg-card/75 dark:bg-[#325A89]/65 backdrop-blur-sm hover:border-primary dark:hover:border-[#9AE2B5] hover:text-primary dark:hover:text-[#9AE2B5] transition-all duration-300"
              >
                Lihat Kegiatan
              </Link>
            </div>

            {/* Social Media Row (Mobile & Tablet only) */}
            {socials.length > 0 && (
              <div
                aria-label="Media sosial resmi HIMASI UMSU"
                className="animate-fade-in-delay-4 opacity-0 fill-mode-forwards flex lg:hidden items-center justify-center gap-3 mt-7"
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-foreground/65 dark:text-white/75 mr-1">
                  Ikuti Kami
                </span>
                {socials.map((social) => {
                  const Icon = SOCIAL_ICONS[social.id];
                  if (!Icon) return null;
                  return (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} HIMASI UMSU`}
                      className="w-10 h-10 rounded-full border border-foreground/20 dark:border-[#9AE2B5]/45 bg-card/85 dark:bg-[#325A89]/85 backdrop-blur-sm text-foreground dark:text-white flex items-center justify-center hover:bg-primary dark:hover:bg-[#9AE2B5] hover:text-primary-foreground dark:hover:text-[#28258E] transition-all duration-300 shadow-sm"
                    >
                      <Icon size={17} />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Kolom Kanan: Logo Badge Ringkas agar Foto Dokumentasi Tetap Dominan */}
          <div className="hidden lg:flex lg:col-span-4 justify-end items-center animate-fade-in-delay-2 opacity-0 fill-mode-forwards">
            <div className="relative animate-float">
              <div className="absolute -inset-3 rounded-[2.5rem] border border-primary/30 dark:border-[#9AE2B5]/35 pointer-events-none" />
              <div className="relative p-7 rounded-[2rem] bg-card/75 dark:bg-[#325A89]/75 backdrop-blur-md border border-border dark:border-[#9AE2B5]/35 shadow-2xl flex flex-col items-center gap-3">
                <img
                  src={logo}
                  alt="Logo HIMASI UMSU"
                  className="w-32 xl:w-36 h-auto drop-shadow-xl"
                />
                <span className="text-[10px] font-black uppercase tracking-[0.28em] text-foreground/75 dark:text-[#9AE2B5]">
                  Periode 2026 / 2027
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. Multi-Layer SVG Wave Transition */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="relative block w-full h-16 sm:h-24 md:h-28 lg:h-32"
        >
          {/* Layer 1: Gelombang belakang halus */}
          <path
            d="M0,72 C240,136 480,16 720,76 C960,136 1200,32 1440,80 L1440,160 L0,160 Z"
            className="fill-primary/25 dark:fill-[#9AE2B5]/20"
          />
          {/* Layer 2: Gelombang tengah */}
          <path
            d="M0,104 C280,44 520,148 820,92 C1080,44 1280,120 1440,96 L1440,160 L0,160 Z"
            className="fill-card/65 dark:fill-[#325A89]/55"
          />
          {/* Layer 3: Gelombang depan menyatu dengan background section berikutnya */}
          <path
            d="M0,118 C220,74 440,152 720,122 C1000,92 1220,144 1440,108 L1440,160 L0,160 Z"
            className="fill-background"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
