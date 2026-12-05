
import React from "react";

const Pimpinan = () => {
  const pimpinan = [
    {
      id: 1,
      name: "Aidil Daffa",
      role: "Ketua Umum",
      img: "/images/AIDIL DAFFA.webp",
    },
    {
      id: 2,
      name: "Fajar Abdi Pratama",
      role: "Wakil Ketua Umum",
      img: "/images/FAJAR ABDI PRATAMA.webp",
    },
    {
      id: 3,
      name: "Amanda Panggabean",
      role: "Sekretaris Umum",
      img: "/images/AMANDA PANGGABEAN.webp",
    },
    {
      id: 4,
      name: "Nadia Puspita",
      role: "Bendahara Umum",
      img: "/images/NADIA PUSPITA.webp",
    },
  ];

  return (
    <section className="relative py-12 px-6 bg-background overflow-hidden transition-colors duration-300">
      <div className="container mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="text-center mb-10 space-y-1">
          <h2 className="text-4xl md:text-5xl font-black text-foreground tracking-tight">
            Pimpinan <span className="text-primary text-glow">HIMASI</span>
          </h2>

          <p className="text-foreground/50 font-medium tracking-[0.3em] uppercase text-[10px] md:text-xs">
            Masa Bakti 2026 — 2027
          </p>
        </div>

        {/* GRID PIMPINAN */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8 xl:gap-5 justify-items-center items-stretch">

          {pimpinan.map((person, index) => (
            <div
              key={person.id}
              className="relative group flex flex-col items-center w-full max-w-80 animate-fade-in opacity-0 fill-mode-forwards"
              style={{ animationDelay: `${index * 0.2}s` }}
            >

              {/* CARD CONTAINER */}
              <div className="relative w-full h-[420px] md:h-[460px] flex flex-col items-center justify-end">

                {/* BACKGROUND GLOW */}
                <div className="absolute inset-0 bg-primary/10 blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full"></div>

                {/* GLASSMORPHISM CARD */}
                <div className="absolute bottom-0 w-full h-[70%] bg-card/40 backdrop-blur-xl border border-border rounded-[2.5rem] shadow-2xl overflow-hidden card-hover">
                  <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-transparent to-transparent"></div>
                </div>

                {/* FOTO PIMPINAN */}
                <img
                  src={person.img}
                  alt={person.name}
                  className="absolute bottom-0 w-[115%] h-[105%] object-contain z-10 animate-float drop-shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-transform duration-500 group-hover:scale-105"
                  style={{ animationDelay: `${index * 0.5}s` }}
                />

                {/* NAMA DAN JABATAN */}
                <div className="absolute bottom-6 left-0 w-full px-3 z-20 text-center">
                  <div className="bg-background/60 backdrop-blur-lg border border-white/10 py-3 px-2 rounded-2xl shadow-2xl transform transition-all group-hover:-translate-y-1">

                    <h3 className="text-lg md:text-xl font-bold text-white mb-0.5 tracking-tight">
                      {person.name}
                    </h3>

                    <p className="text-primary text-[10px] font-black uppercase tracking-[0.2em]">
                      {person.role}
                    </p>

                  </div>
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Pimpinan;
