import React from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { newsData } from "../data/news";

const News = () => {
  return (
    <>
      <PageHeader
        title="BERITA"
        description="Ikuti perkembangan terkini seputar kegiatan, prestasi, dan informasi penting dari HIMASI."
        parentPage="Home"
      />

      <section className="py-20 bg-[hsl(var(--background))] transition-colors duration-300">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsData.map((item) => (
              <Link
                key={item.id}
                to={`/news/${item.id}`}
                className="bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col group text-left"
              >
                {/* Gambar Berita */}
                <div className="h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Konten Berita */}
                <div className="p-6 flex flex-col grow">
                  <div className="flex items-center justify-between mb-3 text-sm">
                    <span className="bg-primary/10 text-primary px-3 py-1 rounded-full font-medium">
                      {item.category}
                    </span>
                    <span className="text-foreground/60">{item.date}</span>
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-3 leading-tight group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-foreground/70 mb-4 grow line-clamp-3">
                    {item.excerpt}
                  </p>

                  <span className="text-primary font-semibold self-start mt-auto">
                    Baca Selengkapnya →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default News;
