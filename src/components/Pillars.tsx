"use client";
import AnimateIn, { AnimateStagger, AnimateItem } from "./AnimateIn";

const pillars = [
  { title: "UMKM & Ekonomi Kerakyatan", desc: "Mendorong 10.000 UMKM baru dan 10.000 UMKM naik kelas melalui pelatihan, pendampingan, dan akses permodalan.", icon: "chart" },
  { title: "Kesehatan & Kesejahteraan", desc: "Memperjuangkan akses kesehatan yang merata, pendampingan BPJS, dan pemberdayaan penyandang disabilitas.", icon: "heart" },
  { title: "Pendidikan & Pemberdayaan", desc: "Mengadvokasi pendidikan berkualitas, pelatihan entrepreneurship, serta penguatan wawasan kebangsaan.", icon: "edu" },
];

const icons: Record<string, React.ReactNode> = {
  chart: <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 21.496 6.996 22 6.375 22h-2.25A1.125 1.125 0 013 20.875v-7.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" /></svg>,
  heart: <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>,
  edu: <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342" /></svg>,
};

export default function Pillars() {
  return (
    <section className="section-padding bg-brand-cream">
      <div className="container-site mx-auto">
        <AnimateIn><h2 className="font-heading text-[clamp(1.75rem,3vw,3rem)] leading-tight font-bold text-brand-charcoal text-center mb-4">Fokus Perjuangan</h2><p className="text-brand-charcoal/60 text-center mb-16 max-w-xl mx-auto">Tiga pilar utama untuk Surabaya dan Jawa Timur yang lebih sejahtera.</p></AnimateIn>
        <AnimateStagger className="grid grid-cols-1 md:grid-cols-3 gap-8" delay={0.15}>
          {pillars.map((p) => (
            <AnimateItem key={p.title}>
              <div className="card p-8 text-center group cursor-default">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-brand-red/10 text-brand-red mb-6 group-hover:bg-brand-red group-hover:text-white transition-all duration-300 group-hover:scale-110">
                  {icons[p.icon] || icons.chart}
                </div>
                <h3 className="font-heading text-xl font-bold text-brand-charcoal mb-4">{p.title}</h3>
                <p className="text-brand-charcoal/60 leading-relaxed">{p.desc}</p>
              </div>
            </AnimateItem>
          ))}
        </AnimateStagger>
      </div>
    </section>
  );
}
