"use client";
import { useState } from "react";
import Link from "next/link";
import posts from "@/data/posts.json";
import categories from "@/data/categories.json";
import AnimateIn, { AnimateStagger, AnimateItem } from "@/components/AnimateIn";
import { motion, AnimatePresence } from "framer-motion";

const months = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
function fmt(d: string) { const dt = new Date(d); return `${dt.getDate()} ${months[dt.getMonth()]} ${dt.getFullYear()}`; }

export default function Berita() {
  const [activeCat, setActiveCat] = useState<string | null>(null);

  const filtered = activeCat
    ? posts.filter(p => p.categories.some(c => c.name === activeCat))
    : posts;

  return (
    <section className="section-padding bg-white min-h-screen">
      <div className="container-site mx-auto">
        <AnimateIn>
          <h1 className="font-heading text-[clamp(1.75rem,3vw,3rem)] leading-tight font-bold text-brand-charcoal text-center mb-4">Berita & Kegiatan</h1>
          <p className="text-brand-charcoal/60 text-center mb-12 max-w-xl mx-auto">
            {filtered.length} artikel {activeCat ? `dalam kategori "${activeCat}"` : ""}
          </p>
        </AnimateIn>

        {/* Category filters */}
        <AnimateIn delay={0.1}>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <button
              onClick={() => setActiveCat(null)}
              className={`px-6 py-2 rounded-full font-medium text-sm transition-all cursor-pointer ${activeCat === null ? "bg-brand-red text-white" : "bg-brand-cream text-brand-charcoal hover:bg-brand-red/10"}`}
            >
              Semua ({posts.length})
            </button>
            {categories.map(c => (
              <button
                key={c.id}
                onClick={() => setActiveCat(c.name)}
                className={`px-6 py-2 rounded-full font-medium text-sm transition-all cursor-pointer ${activeCat === c.name ? "bg-brand-red text-white" : "bg-brand-cream text-brand-charcoal hover:bg-brand-red/10"}`}
              >
                {c.name} ({c.count})
              </button>
            ))}
          </div>
        </AnimateIn>

        {/* Posts grid with AnimatePresence for smooth filter transitions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCat || "all"}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filtered.map((post, i) => (
                <AnimateIn key={post.id} delay={i * 0.05}>
                  <Link href={`/berita/${post.slug}`} className="card group flex flex-col h-full">
                    <div className="relative overflow-hidden aspect-video bg-brand-cream">
                      {post.featuredImage ? <img src={post.featuredImage} alt={post.title} className="card-image" loading="lazy" /> : <div className="w-full h-full flex items-center justify-center text-brand-charcoal/25 text-sm">No Image</div>}
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      {post.categories?.[0] && <span className="self-start inline-block text-xs font-semibold tracking-wide uppercase text-brand-red bg-brand-red/10 px-3 py-1 rounded-full mb-3">{post.categories[0].name}</span>}
                      <h3 className="font-heading font-bold text-brand-charcoal mb-2 line-clamp-2 group-hover:text-brand-red transition-colors flex-1">{post.title}</h3>
                      <time className="text-sm text-brand-charcoal/40 mt-auto">{fmt(post.date)}</time>
                    </div>
                  </Link>
                </AnimateIn>
              ))}
            </div>
            {filtered.length === 0 && (
              <p className="text-center text-brand-charcoal/40 py-24">Tidak ada artikel dalam kategori ini.</p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
