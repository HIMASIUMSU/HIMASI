import React, { useState, useMemo, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  AlertCircle,
  ArrowUpRight,
  Building2,
  Calendar,
  CheckCircle2,
  CircleDashed,
  Clock,
  Cpu,
  Filter,
  Layers,
  Repeat,
  RotateCcw,
  Users,
  X,
} from "lucide-react";
import timelineData from "../data/timeline.json";
import { CircuitCornerSVG } from "../components/TechDecor";

const STATUS_OPTIONS = [
  "Semua Status",
  "Completed",
  "Ongoing",
  "Upcoming",
  "Not Started",
];

const STATUS_CONFIG = {
  Completed: {
    label: "Completed",
    icon: CheckCircle2,
    badgeClass:
      "bg-emerald-500/12 text-emerald-700 border-emerald-500/30 dark:bg-[#9AE2B5]/18 dark:text-[#9AE2B5] dark:border-[#9AE2B5]/45",
    dotClass: "bg-emerald-500 dark:bg-[#9AE2B5]",
  },
  Ongoing: {
    label: "Ongoing",
    icon: Clock,
    badgeClass:
      "bg-sky-500/12 text-sky-700 border-sky-500/30 dark:bg-sky-400/18 dark:text-sky-200 dark:border-sky-300/40",
    dotClass: "bg-sky-500 dark:bg-sky-300 animate-pulse-subtle",
  },
  Upcoming: {
    label: "Upcoming",
    icon: Calendar,
    badgeClass:
      "bg-amber-500/12 text-amber-700 border-amber-500/30 dark:bg-amber-300/15 dark:text-amber-200 dark:border-amber-300/40",
    dotClass: "bg-amber-500 dark:bg-amber-300",
  },
  "Not Started": {
    label: "Not Started",
    icon: CircleDashed,
    badgeClass:
      "bg-slate-500/10 text-slate-600 border-slate-400/30 dark:bg-white/10 dark:text-white/80 dark:border-white/25",
    dotClass: "bg-slate-400 dark:bg-white/60",
  },
};

const DIVISION_COLORS = {
  PSDM: "bg-primary/12 text-primary border-primary/25 dark:bg-[#9AE2B5]/15 dark:text-[#9AE2B5] dark:border-[#9AE2B5]/35",
  Ristek:
    "bg-secondary/12 text-secondary border-secondary/25 dark:bg-sky-400/15 dark:text-sky-200 dark:border-sky-300/35",
  Humas:
    "bg-indigo-500/10 text-indigo-700 border-indigo-500/25 dark:bg-indigo-300/15 dark:text-indigo-200 dark:border-indigo-300/35",
  Medinfo:
    "bg-teal-500/10 text-teal-700 border-teal-500/25 dark:bg-teal-300/15 dark:text-teal-200 dark:border-teal-300/35",
};

const TimelineSection = () => {
  const [selectedDivision, setSelectedDivision] = useState("Semua Divisi");
  const [selectedStatus, setSelectedStatus] = useState("Semua Status");
  const [selectedProgram, setSelectedProgram] = useState(null);

  const { divisions = [], periods = [], programs = [] } = timelineData || {};

  // Tutup modal detail dengan tombol Escape dan kunci scroll body hanya saat modal terbuka
  useEffect(() => {
    if (!selectedProgram) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProgram(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProgram]);

  // Program terfilter berdasarkan divisi aktif (untuk statistik otomatis & hitungan tab)
  const divisionPrograms = useMemo(() => {
    if (selectedDivision === "Semua Divisi") return programs;
    return programs.filter((p) => p.division === selectedDivision);
  }, [programs, selectedDivision]);

  // Statistik otomatis sesuai divisi yang dipilih
  const stats = useMemo(() => {
    const total = divisionPrograms.length;
    const completed = divisionPrograms.filter(
      (p) => p.status === "Completed",
    ).length;
    const ongoing = divisionPrograms.filter(
      (p) => p.status === "Ongoing",
    ).length;
    const upcomingOrNotStarted = divisionPrograms.filter(
      (p) => p.status === "Upcoming" || p.status === "Not Started",
    ).length;

    return [
      {
        label: "Total Programs",
        value: total,
        icon: Layers,
        accent:
          "text-primary dark:text-[#9AE2B5] border-primary/25 dark:border-[#9AE2B5]/35",
      },
      {
        label: "Completed",
        value: completed,
        icon: CheckCircle2,
        accent:
          "text-emerald-600 dark:text-[#9AE2B5] border-emerald-500/25 dark:border-[#9AE2B5]/35",
      },
      {
        label: "Ongoing",
        value: ongoing,
        icon: Clock,
        accent:
          "text-sky-600 dark:text-sky-300 border-sky-500/25 dark:border-sky-300/35",
      },
      {
        label: "Upcoming / Not Started",
        value: upcomingOrNotStarted,
        icon: CircleDashed,
        accent:
          "text-amber-600 dark:text-amber-200 border-amber-500/25 dark:border-amber-300/35",
      },
    ];
  }, [divisionPrograms]);

  // Program terfilter berdasarkan divisi + status secara bersamaan
  const filteredPrograms = useMemo(() => {
    if (selectedStatus === "Semua Status") return divisionPrograms;
    return divisionPrograms.filter((p) => p.status === selectedStatus);
  }, [divisionPrograms, selectedStatus]);

  // Kelompokkan program kerja berdasarkan periode waktu
  const groupedTimeline = useMemo(() => {
    return periods
      .map((period) => ({
        ...period,
        items: filteredPrograms.filter((p) => p.periodId === period.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [periods, filteredPrograms]);

  const activeDivisionMeta = useMemo(
    () => divisions.find((d) => d.id === selectedDivision) || null,
    [divisions, selectedDivision],
  );

  const resetFilters = () => {
    setSelectedDivision("Semua Divisi");
    setSelectedStatus("Semua Status");
  };

  const divisionTabs = [
    { id: "Semua Divisi", label: "Semua Divisi", count: programs.length },
    ...divisions.map((div) => ({
      id: div.id,
      label: div.name,
      count: programs.filter((p) => p.division === div.id).length,
    })),
  ];

  const detailModal =
    selectedProgram && typeof document !== "undefined"
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="timeline-detail-title"
            onClick={() => setSelectedProgram(null)}
            className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-card dark:bg-[#28258E] border border-border dark:border-[#9AE2B5]/40 shadow-2xl p-6 sm:p-8 text-left"
            >
              {/* Header Modal */}
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
                      DIVISION_COLORS[selectedProgram.division] ||
                      DIVISION_COLORS.PSDM
                    }`}
                  >
                    <Building2 size={13} />
                    Divisi {selectedProgram.division}
                  </span>

                  {(() => {
                    const cfg =
                      STATUS_CONFIG[selectedProgram.status] ||
                      STATUS_CONFIG["Not Started"];
                    const Icon = cfg.icon;
                    return (
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${cfg.badgeClass}`}
                      >
                        <Icon size={13} />
                        {cfg.label}
                      </span>
                    );
                  })()}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProgram(null)}
                  aria-label="Tutup detail program kerja"
                  className="min-w-[44px] min-h-[44px] rounded-full border border-border dark:border-[#9AE2B5]/35 flex items-center justify-center text-foreground dark:text-white hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer shrink-0 touch-manipulation"
                >
                  <X size={18} />
                </button>
              </div>

              <h3
                id="timeline-detail-title"
                className="text-2xl sm:text-3xl font-black text-foreground dark:text-white leading-tight mb-4"
              >
                {selectedProgram.title}
              </h3>

              <p className="text-sm sm:text-base text-foreground/80 dark:text-white/85 leading-relaxed mb-6">
                {selectedProgram.fullDesc}
              </p>

              {/* Grid Info Detail */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
                <div className="p-4 rounded-2xl bg-background/75 dark:bg-[#325A89]/60 border border-border dark:border-[#9AE2B5]/25">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-foreground/55 dark:text-[#9AE2B5] mb-1">
                    Divisi Pelaksana & Penanggung Jawab
                  </p>
                  <p className="text-sm font-bold text-foreground dark:text-white">
                    {selectedProgram.pic}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-background/75 dark:bg-[#325A89]/60 border border-border dark:border-[#9AE2B5]/25">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-foreground/55 dark:text-[#9AE2B5] mb-1">
                    Waktu Pelaksanaan
                  </p>
                  <p className="text-sm font-bold text-foreground dark:text-white">
                    {selectedProgram.scheduleLabel}
                  </p>
                  {selectedProgram.frequency && (
                    <p className="text-xs text-foreground/70 dark:text-white/75 mt-1">
                      Frekuensi: {selectedProgram.frequency}
                    </p>
                  )}
                </div>
              </div>

              {/* Tujuan Kegiatan */}
              {selectedProgram.objectives && (
                <div className="p-4 rounded-2xl bg-primary/8 dark:bg-[#325A89]/45 border border-primary/20 dark:border-[#9AE2B5]/25 mb-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-primary dark:text-[#9AE2B5] mb-1.5">
                    Tujuan Kegiatan
                  </p>
                  <p className="text-sm text-foreground/85 dark:text-white/85 leading-relaxed">
                    {selectedProgram.objectives}
                  </p>
                </div>
              )}

              {/* Catatan Status */}
              {selectedProgram.needsVerification &&
                selectedProgram.status !== "Completed" && (
                  <div className="flex items-start gap-2.5 text-xs text-foreground/70 dark:text-white/75 bg-background/60 dark:bg-white/5 border border-border dark:border-white/15 rounded-xl p-3.5">
                    <AlertCircle
                      size={15}
                      className="text-primary dark:text-[#9AE2B5] shrink-0 mt-0.5"
                    />
                    <span>
                      Status ini merupakan status awal atau terjadwal dan dapat
                      diperbarui secara berkala sesuai perkembangan aktual
                      divisi melalui data timeline.
                    </span>
                  </div>
                )}
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <section className="relative py-16 md:py-24 bg-[hsl(var(--background))] overflow-x-clip transition-colors duration-300">
      {/* Dekorasi IT Minimalis */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute top-8 right-0 w-72 h-72 tech-dot-pattern opacity-45 dark:opacity-35 pointer-events-none"
      />
      <CircuitCornerSVG
        aria-hidden="true"
        className="hidden lg:block absolute top-4 left-0 w-60 text-primary/30 dark:text-[#9AE2B5]/30 pointer-events-none"
      />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 max-w-6xl">
        {/* === 1. RINGKASAN STATISTIK PROGRAM KERJA (4 MINI CARDS) === */}
        <div className="mb-10 text-left">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-primary dark:text-[#9AE2B5]">
              <Cpu size={14} />
              <span>
                MONITORING PROGRES •{" "}
                {selectedDivision === "Semua Divisi"
                  ? "SELURUH DIVISI"
                  : `DIVISI ${selectedDivision.toUpperCase()}`}
              </span>
            </div>
            <span className="text-xs text-foreground/60 dark:text-white/65">
              Periode Kepengurusan 2026/2027
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {stats.map((stat) => {
              const StatIcon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className={`rounded-2xl bg-card/90 dark:bg-[#325A89]/60 border ${stat.accent} p-4 sm:p-5 shadow-sm transition-colors duration-300`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-foreground/65 dark:text-white/75">
                      {stat.label}
                    </span>
                    <StatIcon size={16} className="shrink-0 opacity-85" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-black tabular-nums tracking-tight text-foreground dark:text-white">
                    {String(stat.value).padStart(2, "0")}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* === 2. NAVIGASI DIVISI & FILTER STATUS === */}
        <div className="rounded-3xl bg-card/95 dark:bg-[#325A89]/65 border border-border dark:border-[#9AE2B5]/25 p-4 sm:p-6 shadow-md mb-12 text-left">
          {/* Navigasi Tab Divisi */}
          <div className="mb-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-foreground/65 dark:text-[#9AE2B5] mb-3">
              <Users size={14} />
              <span>Pilih Divisi</span>
            </div>

            <div
              role="tablist"
              aria-label="Navigasi Divisi Program Kerja"
              className="flex flex-wrap gap-2 sm:gap-2.5"
            >
              {divisionTabs.map((tab) => {
                const isActive = selectedDivision === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedDivision(tab.id)}
                    className={`min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider border transition-colors duration-200 cursor-pointer touch-manipulation ${
                      isActive
                        ? "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] border-[hsl(var(--primary))] shadow-md"
                        : "bg-background/70 dark:bg-[#28258E]/55 text-foreground/75 dark:text-white/80 border-border dark:border-[#9AE2B5]/25 hover:border-primary/60 dark:hover:border-[#9AE2B5]/60 hover:text-primary dark:hover:text-[#9AE2B5]"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-md text-[10px] tabular-nums ${
                        isActive
                          ? "bg-black/15 dark:bg-[#28258E]/25"
                          : "bg-foreground/10 dark:bg-white/10"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filter Status */}
          <div className="pt-4 border-t border-border/70 dark:border-[#9AE2B5]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-foreground/65 dark:text-white/75 mr-1">
                <Filter size={13} />
                Status:
              </span>

              {STATUS_OPTIONS.map((statusOption) => {
                const isActive = selectedStatus === statusOption;
                return (
                  <button
                    key={statusOption}
                    type="button"
                    onClick={() => setSelectedStatus(statusOption)}
                    className={`min-h-[44px] sm:min-h-[36px] inline-flex items-center px-3.5 py-2 sm:py-1.5 rounded-full text-xs font-bold border transition-colors duration-200 cursor-pointer touch-manipulation ${
                      isActive
                        ? "bg-foreground text-background dark:bg-[#9AE2B5] dark:text-[#28258E] border-transparent shadow-xs"
                        : "bg-transparent text-foreground/70 dark:text-white/75 border-border dark:border-white/20 hover:border-primary dark:hover:border-[#9AE2B5]"
                    }`}
                  >
                    {statusOption}
                  </button>
                );
              })}
            </div>

            {(selectedDivision !== "Semua Divisi" ||
              selectedStatus !== "Semua Status") && (
              <button
                type="button"
                onClick={resetFilters}
                className="self-start sm:self-auto min-h-[44px] sm:min-h-[36px] inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-primary dark:text-[#9AE2B5] hover:underline cursor-pointer touch-manipulation"
              >
                <RotateCcw size={13} />
                Reset Filter
              </button>
            )}
          </div>

          {/* Info singkat divisi aktif (diletakkan di bawah kontrol agar posisi tombol filter tidak bergeser saat dipilih) */}
          {activeDivisionMeta && (
            <div className="mt-4 px-4 py-3 rounded-2xl bg-background/60 dark:bg-[#28258E]/55 border border-border/80 dark:border-[#9AE2B5]/20">
              <p className="text-xs font-black uppercase tracking-wider text-primary dark:text-[#9AE2B5]">
                Divisi {activeDivisionMeta.name} — {activeDivisionMeta.fullName}
              </p>
              <p className="text-xs sm:text-sm text-foreground/75 dark:text-white/80 mt-1">
                {activeDivisionMeta.description}
              </p>
            </div>
          )}
        </div>

        {/* === 3. TIMELINE PROGRAM KERJA === */}
        {groupedTimeline.length === 0 ? (
          <div className="rounded-3xl bg-card/90 dark:bg-[#325A89]/55 border border-border dark:border-[#9AE2B5]/25 p-10 text-center">
            <p className="text-lg font-bold text-foreground dark:text-white mb-2">
              Tidak ada program kerja untuk kombinasi filter ini
            </p>
            <p className="text-sm text-foreground/65 dark:text-white/70 mb-6">
              Coba pilih status lain atau tampilkan semua divisi untuk melihat
              jadwal lengkap program kerja HIMASI 2026/2027.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-opacity cursor-pointer touch-manipulation"
            >
              <RotateCcw size={15} />
              Tampilkan Semua Program
            </button>
          </div>
        ) : (
          <div className="space-y-12 text-left">
            {groupedTimeline.map((group) => (
              <div
                key={group.id}
                className="relative pl-6 sm:pl-10 border-l-2 border-border dark:border-[#9AE2B5]/30"
              >
                {/* Node penanda periode pada garis timeline */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-primary dark:bg-[#9AE2B5] ring-4 ring-background dark:ring-[#28258E] shadow-sm"
                />

                {/* Header Periode */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-foreground dark:text-white">
                        {group.label}
                      </h2>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest bg-primary/12 text-primary border border-primary/25 dark:bg-[#9AE2B5]/15 dark:text-[#9AE2B5] dark:border-[#9AE2B5]/35">
                        {group.category}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-foreground/65 dark:text-white/70 mt-1">
                      {group.subtitle}
                    </p>
                  </div>

                  <span className="font-mono text-xs font-bold text-foreground/60 dark:text-white/70">
                    {group.items.length} Program
                  </span>
                </div>

                {/* Grid Card Program Kerja */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                  {group.items.map((program) => {
                    const statusCfg =
                      STATUS_CONFIG[program.status] ||
                      STATUS_CONFIG["Not Started"];
                    const StatusIcon = statusCfg.icon;
                    const divBadge =
                      DIVISION_COLORS[program.division] ||
                      DIVISION_COLORS.PSDM;

                    return (
                      <article
                        key={program.id}
                        className="group relative flex flex-col justify-between rounded-2xl sm:rounded-3xl bg-card/95 dark:bg-[#325A89]/65 border border-border dark:border-[#9AE2B5]/25 p-5 sm:p-6 shadow-sm hover:shadow-xl hover:border-primary/45 dark:hover:border-[#9AE2B5]/60 transition-[border-color,box-shadow] duration-300"
                      >
                        <div>
                          {/* Baris atas: Divisi & Status Badge */}
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                            <span
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${divBadge}`}
                            >
                              <Building2 size={12} />
                              Divisi {program.division}
                            </span>

                            <span
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border ${statusCfg.badgeClass}`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${statusCfg.dotClass}`}
                              />
                              <StatusIcon size={12} />
                              {statusCfg.label}
                            </span>
                          </div>

                          {/* Judul Program */}
                          <h3 className="text-lg sm:text-xl font-bold text-foreground dark:text-white leading-snug mb-2 group-hover:text-primary dark:group-hover:text-[#9AE2B5] transition-colors">
                            {program.title}
                          </h3>

                          {/* Deskripsi Singkat */}
                          <p className="text-xs sm:text-sm text-foreground/70 dark:text-white/75 leading-relaxed line-clamp-2 mb-4">
                            {program.shortDesc}
                          </p>
                        </div>

                        {/* Metadata Jadwal, Frekuensi & Tombol Detail */}
                        <div className="pt-4 border-t border-border/70 dark:border-[#9AE2B5]/20 space-y-3">
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-foreground/80 dark:text-white/85">
                            <span className="inline-flex items-center gap-1.5 font-medium">
                              <Calendar
                                size={14}
                                className="text-primary dark:text-[#9AE2B5] shrink-0"
                              />
                              <span>{program.scheduleLabel}</span>
                            </span>

                            {program.frequency && (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-background/80 dark:bg-[#28258E]/65 border border-border dark:border-[#9AE2B5]/25 text-[11px] font-semibold">
                                <Repeat
                                  size={12}
                                  className="text-primary dark:text-[#9AE2B5]"
                                />
                                {program.frequency}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center justify-between gap-3">
                            {program.needsVerification &&
                            program.status !== "Completed" ? (
                              <span className="inline-flex items-center gap-1 text-[11px] text-foreground/55 dark:text-white/60">
                                <AlertCircle size={12} />
                                Status perlu verifikasi progres
                              </span>
                            ) : (
                              <span />
                            )}

                            <button
                              type="button"
                              onClick={() => setSelectedProgram(program)}
                              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-primary/12 text-primary dark:bg-[#9AE2B5]/18 dark:text-[#9AE2B5] hover:bg-primary hover:text-primary-foreground dark:hover:bg-[#9AE2B5] dark:hover:text-[#28258E] text-xs font-bold transition-colors duration-200 cursor-pointer shrink-0 touch-manipulation"
                            >
                              <span>Lihat Detail</span>
                              <ArrowUpRight size={14} />
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {detailModal}
    </section>
  );
};

export default TimelineSection;
