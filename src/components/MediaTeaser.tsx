"use client";
import Link from "next/link";
import AnimateIn from "./AnimateIn";

export default function MediaTeaser() {
  return (
    <section className="section-padding bg-brand-navy">
      <div className="container-site mx-auto">
        <AnimateIn><div className="flex items-end justify-between mb-12"><div><h2 className="font-heading text-[clamp(1.75rem,3vw,3rem)] leading-tight font-bold text-white">Media Hub</h2><p className="text-white/60 mt-2">Video, podcast, infografis, dan liputan terkini.</p></div><Link href="/media-hub" className="hidden sm:inline-flex items-center gap-2 text-brand-gold font-semibold hover:text-white transition-colors">Kunjungi Media Hub <span>→</span></Link></div></AnimateIn>
        <AnimateIn delay={0.2}><p className="text-white/30 text-center py-12">Konten media akan hadir di sini.</p></AnimateIn>
        <AnimateIn delay={0.3}><div className="mt-8 text-center sm:hidden"><Link href="/media-hub" className="btn-outline">Kunjungi Media Hub</Link></div></AnimateIn>
      </div>
    </section>
  );
}
