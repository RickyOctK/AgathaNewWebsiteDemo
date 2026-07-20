"use client";
import AnimateIn from "@/components/AnimateIn";

export default function MediaHub() {
  return (
    <section className="section-padding bg-white">
      <div className="container-site mx-auto">
        <AnimateIn><h1 className="font-heading text-[clamp(1.75rem,3vw,3rem)] leading-tight font-bold text-brand-charcoal text-center mb-4">Media Hub</h1><p className="text-brand-charcoal/60 text-center mb-16 max-w-xl mx-auto">Kumpulan video, podcast, infografis, dan liputan kegiatan Agatha Retnosari.</p></AnimateIn>
        <AnimateIn delay={0.1}><div className="flex flex-wrap justify-center gap-3 mb-12">{["Semua","Video","Podcast","Infografis","Liputan"].map(t => (<button key={t} className={`px-6 py-2 rounded-full font-medium text-sm transition-all ${t==="Semua"?"bg-brand-red text-white":"bg-brand-cream text-brand-charcoal hover:bg-brand-red/10"}`}>{t}</button>))}</div></AnimateIn>
        <AnimateIn delay={0.2}><p className="text-center text-brand-charcoal/40 py-16">Konten media akan hadir di sini.</p></AnimateIn>
      </div>
    </section>
  );
}
