import React from "react";

/**
 * Elemen dekoratif bertema IT (circuit traces, network nodes, dot pattern, dan global tech canvas).
 * Dirancang ringan dan tidak mengganggu interaksi maupun keterbacaan konten.
 */
export const CircuitCornerSVG = ({ className = "", flip = false }) => (
  <svg
    viewBox="0 0 260 160"
    fill="none"
    aria-hidden="true"
    className={`${className} ${flip ? "-scale-x-100 -scale-y-100" : ""}`}
  >
    <path
      d="M8 24H78L108 54H190L218 26H248"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeOpacity="0.45"
    />
    <path
      d="M24 84H96L124 112H208"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeOpacity="0.3"
    />
    <path
      d="M150 54V92L174 116H244"
      stroke="currentColor"
      strokeWidth="1"
      strokeDasharray="4 4"
      strokeOpacity="0.35"
    />
    <circle cx="78" cy="24" r="3" fill="currentColor" fillOpacity="0.7" />
    <circle
      cx="190"
      cy="54"
      r="4"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="none"
    />
    <circle cx="248" cy="26" r="3.5" fill="currentColor" />
    <circle cx="96" cy="84" r="2.5" fill="currentColor" fillOpacity="0.65" />
    <circle cx="208" cy="112" r="3.5" fill="currentColor" fillOpacity="0.85" />
    <circle
      cx="244"
      cy="116"
      r="3"
      stroke="currentColor"
      strokeWidth="1.25"
      fill="none"
    />
  </svg>
);

export const GlobalTechBackdrop = () => (
  <div
    aria-hidden="true"
    className="hidden dark:block fixed inset-0 pointer-events-none z-0 overflow-hidden"
  >
    {/* Continuous unified IT coordinate grid across entire viewport */}
    <div
      className="absolute inset-0 opacity-100"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(154, 226, 181, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(154, 226, 181, 0.04) 1px, transparent 1px)",
        backgroundSize: "52px 52px",
      }}
    />

    {/* Subtle dispersed dot matrix */}
    <div
      className="absolute inset-0 opacity-35"
      style={{
        backgroundImage:
          "radial-gradient(rgba(154, 226, 181, 0.14) 1px, transparent 1px)",
        backgroundSize: "26px 26px",
        maskImage:
          "radial-gradient(ellipse 85% 75% at 50% 50%, black 35%, transparent 100%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 85% 75% at 50% 50%, black 35%, transparent 100%)",
      }}
    />

    {/* Soft ambient digital glow clouds (Deep Navy / Steel Blue / Mint Green) */}
    <div
      className="absolute -top-24 -left-24 w-[600px] h-[600px] rounded-full blur-[150px] opacity-40"
      style={{
        background:
          "radial-gradient(circle, rgba(50, 90, 137, 0.72) 0%, transparent 72%)",
      }}
    />
    <div
      className="absolute top-[28%] -right-28 w-[520px] h-[520px] rounded-full blur-[160px] opacity-25"
      style={{
        background:
          "radial-gradient(circle, rgba(154, 226, 181, 0.45) 0%, transparent 72%)",
      }}
    />
    <div
      className="absolute bottom-[10%] left-[18%] w-[560px] h-[560px] rounded-full blur-[160px] opacity-35"
      style={{
        background:
          "radial-gradient(circle, rgba(50, 90, 137, 0.65) 0%, transparent 72%)",
      }}
    />
    <div
      className="absolute -bottom-24 right-[15%] w-[440px] h-[440px] rounded-full blur-[150px] opacity-20"
      style={{
        background:
          "radial-gradient(circle, rgba(154, 226, 181, 0.4) 0%, transparent 70%)",
      }}
    />

    {/* Minimalist outer-edge circuit traces & nodes */}
    <CircuitCornerSVG className="absolute top-24 left-0 w-56 text-[#9AE2B5]/30" />
    <CircuitCornerSVG
      flip
      className="absolute bottom-12 right-0 w-60 text-[#9AE2B5]/28"
    />
  </div>
);
