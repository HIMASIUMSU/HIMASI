/**
 * Konfigurasi terpusat tautan media sosial resmi HIMASI UMSU.
 * Hanya tautan dengan URL terverifikasi (tidak kosong) yang akan ditampilkan di UI.
 * Isi properti `href` pada LinkedIn atau YouTube setelah akun resmi terverifikasi.
 */
export const HIMASI_SOCIALS = [
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/himasiumsu/",
  },
  {
    id: "tiktok",
    label: "TikTok",
    href: "https://www.tiktok.com/@himasi.umsu",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "",
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "",
  },
];

export const getVerifiedSocials = () =>
  HIMASI_SOCIALS.filter(
    (item) => typeof item.href === "string" && item.href.trim().length > 0,
  );
