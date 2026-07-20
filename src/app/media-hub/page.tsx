"use client";
import { useState } from "react";
import AnimateIn, { AnimateStagger, AnimateItem } from "@/components/AnimateIn";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["Semua", "Video", "Podcast"] as const;
type Category = (typeof categories)[number];

interface MediaItem {
  id: string;
  title: string;
  source: string;
  channel: string;
  start?: number;
}

const videos: MediaItem[] = [
  { id: "dt69C1osiBs", title: "PENELEH: Kampung Cikal Bakal Adanya Indonesia", source: "MBN Channel", channel: "Feature", start: 1204 },
  { id: "DqdQGcJdvaU", title: "Membedah Kinerja Anggota DPRD Provinsi Jatim", source: "MBN Channel", channel: "Wawancara" },
  { id: "6bbMyp7_np0", title: "Kawasan Bromo Terbakar, Anggota DPRD Jatim Undang Presiden Jokowi", source: "Harian Surya", channel: "MATA LOKAL MEMILIH", start: 12 },
  { id: "2UolgXmiA2Q", title: "Caleg PDIP, PKB, PKS & Golkar Bongkar RESEP TAKLUKKAN DAPIL NERAKA Surabaya", source: "TribunJatim Official", channel: "Debat", start: 5043 },
  { id: "8hi0GXedFcc", title: "CALEG PDIP BERTEKAD LAHIRKAN 10 RIBU UMKM BARU ANAK MUDA", source: "TribunnewsSurya", channel: "Program" },
  { id: "1k694u39IFc", title: "PEDULI PENDIDIKAN CALEG PDIP SIAP BANTU SEKOLAH 'MISKIN'", source: "TribunnewsSurya", channel: "Program" },
];

const podcasts: MediaItem[] = [
  { id: "DHe_Yk5hDoY", title: "Perlunya Pendampingan Untuk Kemasan & Pemasaran Produk UMKM", source: "Radio Mercury 96", channel: "Suara Dewan" },
  { id: "stMZOnd_zEQ", title: "Saatnya UMKM Berdaya & Naik Kelas", source: "Radio Mercury 96", channel: "Suara Dewan" },
  { id: "pJ0I0De0ClA", title: "Penanganan Penyakit Mulut & Kuku Dan Ketersediaan Stok Daging", source: "Radio Mercury 96", channel: "Talkshow Suara Dewan" },
];

function VideoEmbed({ item }: { item: MediaItem }) {
  return (
    <div className="card overflow-hidden group">
      <a href={`https://www.youtube.com/watch?v=${item.id}${item.start ? `&t=${item.start}s` : ""}`} target="_blank" rel="noopener noreferrer" className="block">
        <div className="relative aspect-video bg-brand-navy overflow-hidden">
          <img
            src={`https://img.youtube.com/vi/${item.id}/hqdefault.jpg`}
            alt={item.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-brand-red/90 flex items-center justify-center group-hover:bg-brand-red group-hover:scale-110 transition-all shadow-lg">
              <svg className="w-6 h-6 fill-white ml-0.5" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
            </div>
          </div>
        </div>
      </a>
      <div className="p-4">
        <span className="inline-block text-xs font-semibold tracking-wide uppercase text-brand-red bg-brand-red/10 px-2.5 py-1 rounded-full mb-2">{item.channel}</span>
        <h3 className="font-heading font-bold text-brand-charcoal text-sm leading-snug line-clamp-2">{item.title}</h3>
        <p className="text-brand-charcoal/40 text-xs mt-1.5">{item.source}</p>
      </div>
    </div>
  );
}

export default function MediaHub() {
  const [activeCat, setActiveCat] = useState<Category>("Semua");

  return (
    <section className="section-padding bg-white min-h-screen">
      <div className="container-site mx-auto">
        <AnimateIn>
          <h1 className="font-heading text-[clamp(1.75rem,3vw,3rem)] leading-tight font-bold text-brand-charcoal text-center mb-4">Media Hub</h1>
          <p className="text-brand-charcoal/60 text-center mb-16 max-w-xl mx-auto">
            Kumpulan video dan podcast kegiatan Agatha Retnosari.
          </p>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                className={`px-6 py-2 rounded-full font-medium text-sm transition-all cursor-pointer ${
                  activeCat === cat
                    ? "bg-brand-red text-white"
                    : "bg-brand-cream text-brand-charcoal hover:bg-brand-red/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </AnimateIn>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCat}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {/* Video */}
            {(activeCat === "Semua" || activeCat === "Video") && (
              <div className={activeCat === "Semua" ? "mb-16" : ""}>
                {activeCat === "Semua" && (
                  <h2 className="font-heading text-2xl font-bold text-brand-charcoal mb-8 flex items-center gap-3">
                    <span className="w-8 h-0.5 bg-brand-red/30 flex-shrink-0" />Video
                  </h2>
                )}
                <AnimateStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" delay={0.06}>
                  {videos.map(item => (
                    <AnimateItem key={item.id}>
                      <VideoEmbed item={item} />
                    </AnimateItem>
                  ))}
                </AnimateStagger>
              </div>
            )}

            {/* Podcast */}
            {(activeCat === "Semua" || activeCat === "Podcast") && (
              <div>
                {activeCat === "Semua" && (
                  <h2 className="font-heading text-2xl font-bold text-brand-charcoal mb-8 flex items-center gap-3">
                    <span className="w-8 h-0.5 bg-brand-red/30 flex-shrink-0" />Podcast
                  </h2>
                )}
                <AnimateStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" delay={0.06}>
                  {podcasts.map(item => (
                    <AnimateItem key={item.id}>
                      <VideoEmbed item={item} />
                    </AnimateItem>
                  ))}
                </AnimateStagger>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
