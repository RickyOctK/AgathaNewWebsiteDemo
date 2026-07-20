"use client";
import AnimateIn from "./AnimateIn";

const timeline = [
  { year: "2024", title: "Bendahara DPC PDI Perjuangan", subtitle: "Kota Surabaya" },
  { year: "2019", title: "Anggota DPRD Provinsi Jawa Timur", subtitle: "Komisi B — Fraksi PDI Perjuangan" },
  { year: "2022", title: "Wakil Ketua DPC PDI Perjuangan", subtitle: "Kota Surabaya" },
  { year: "2014", title: "Kader PDI Perjuangan", subtitle: "Aktif dalam pemberdayaan UMKM & perempuan" },
];

export default function Timeline() {
  return (
    <section className="section-padding bg-brand-cream">
      <div className="container-site mx-auto">
        <AnimateIn>
          <h2 className="font-heading text-[clamp(1.75rem,3vw,3rem)] leading-tight font-bold text-brand-charcoal text-center mb-4">Perjalanan Karir</h2>
          <p className="text-brand-charcoal/60 text-center mb-16 max-w-xl mx-auto">Mengabdi untuk Surabaya dan Jawa Timur bersama PDI Perjuangan.</p>
        </AnimateIn>
        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-brand-red/20 hidden md:block" />
          <div className="space-y-12">
            {timeline.map((item, i) => {
              const left = i % 2 === 0;
              return (
                <AnimateIn key={i} variant={left ? "fadeLeft" : "fadeRight"} delay={i * 0.15}>
                  <div className={`flex flex-col md:flex-row items-center gap-6 ${left ? "md:flex-row" : "md:flex-row-reverse"}`}>
                    <div className={`flex-1 ${left ? "md:text-right" : "md:text-left"}`}>
                      <span className="inline-block text-brand-red font-heading font-bold text-sm tracking-widest uppercase mb-2">{item.year}</span>
                      <h3 className="font-heading text-xl font-bold text-brand-charcoal mb-1">{item.title}</h3>
                      <p className="text-brand-charcoal/60 text-sm">{item.subtitle}</p>
                    </div>
                    <div className="relative z-10 w-10 h-10 rounded-full bg-brand-red flex items-center justify-center shadow-lg flex-shrink-0"><div className="w-2 h-2 bg-white rounded-full" /></div>
                    <div className="flex-1 hidden md:block" />
                  </div>
                </AnimateIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
