"use client";
import AnimateIn from "@/components/AnimateIn";

export default function Galeri() {
  return (
    <section className="section-padding bg-white">
      <div className="container-site mx-auto">
        <AnimateIn><h1 className="font-heading text-[clamp(1.75rem,3vw,3rem)] leading-tight font-bold text-brand-charcoal text-center mb-4">Galeri Kegiatan</h1><p className="text-brand-charcoal/60 text-center mb-16 max-w-xl mx-auto">Dokumentasi momen dan kegiatan bersama masyarakat Surabaya dan Jawa Timur.</p></AnimateIn>
        <AnimateIn delay={0.2}><p className="text-center text-brand-charcoal/40 py-24">Foto-foto kegiatan akan ditampilkan di sini.</p></AnimateIn>
      </div>
    </section>
  );
}
