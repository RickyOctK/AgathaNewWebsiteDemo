"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-dvh hero-gradient overflow-hidden flex items-center">
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{ backgroundImage: "url('/images/pattern-bg.svg')", backgroundSize: "200px", backgroundRepeat: "repeat" }} />
      <div className="absolute top-0 right-0 w-[min(600px,80vw)] aspect-square bg-white/5 rounded-full blur-3xl pointer-events-none" />
      <div className="container-site mx-auto px-4 md:px-8 py-20 w-full max-w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center overflow-hidden">
          <motion.div initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }} className="order-2 lg:order-1">
            <div className="relative mx-auto w-64 h-80 md:w-80 md:h-[28rem] lg:w-full lg:h-[32rem] rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark-red/40 to-transparent z-10" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/profile-hero.jpeg" alt="Agatha Retnosari" className="w-full h-full object-cover" />
            </div>
          </motion.div>
          <div className="order-1 lg:order-2 text-center lg:text-left">
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.2 }} className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2 mb-6 border border-white/20">
              <div className="w-6 h-6 rounded-full bg-red-600 flex items-center justify-center text-[10px] font-bold text-white">PDI</div>
              <span className="text-white/90 text-sm font-medium tracking-wide">PDI PERJUANGAN</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="font-heading text-[clamp(2.25rem,5vw,5rem)] leading-[1.1] font-extrabold text-white text-balance mb-6">
              Melayani dengan Hati, Bekerja untuk Rakyat
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.6 }} className="text-white/70 text-lg mb-8 max-w-lg mx-auto lg:mx-0">
              Bendahara DPC PDI Perjuangan Kota Surabaya
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.8 }} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="/tentang" className="btn-primary">Tentang Agatha</Link>
              <Link href="/berita" className="btn-outline">Berita Terkini</Link>
            </motion.div>
          </div>
        </div>
      </div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.svg animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </motion.svg>
      </motion.div>
    </section>
  );
}
