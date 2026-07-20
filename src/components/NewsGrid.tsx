"use client";
import Link from "next/link";
import postsData from "@/data/posts.json";
import AnimateIn, { AnimateStagger, AnimateItem } from "./AnimateIn";

function formatDate(d: string) {
  const months = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
  const date = new Date(d);
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

export default function NewsGrid() {
  const latest = postsData.slice(0, 3);
  return (
    <section className="section-padding bg-white">
      <div className="container-site mx-auto">
        <AnimateIn>
          <div className="flex items-end justify-between mb-12">
            <div><h2 className="font-heading text-[clamp(1.75rem,3vw,3rem)] leading-tight font-bold text-brand-charcoal">Berita & Kegiatan Terbaru</h2><p className="text-brand-charcoal/60 mt-2">Ikuti update terkini dari kegiatan Agatha Retnosari.</p></div>
            <Link href="/berita" className="hidden sm:inline-flex items-center gap-2 text-brand-red font-semibold hover:text-brand-dark-red transition-colors">Lihat Semua <span>→</span></Link>
          </div>
        </AnimateIn>
        <AnimateStagger className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8" delay={0.12}>
          {latest.map((post, i) => (
            <AnimateItem key={post.id}>
              <Link href={`/berita/${post.slug}`} className="card group block h-full">
                <div className="overflow-hidden">
                  {post.featuredImage ? <img src={post.featuredImage} alt={post.title} className="card-image" loading="lazy" /> : <div className="w-full aspect-video bg-brand-cream flex items-center justify-center"><span className="text-brand-charcoal/30 text-sm">No Image</span></div>}
                </div>
                <div className="p-5">
                  {post.categories?.[0] && <span className="inline-block text-xs font-semibold tracking-wide uppercase text-brand-red bg-brand-red/10 px-3 py-1 rounded-full mb-3">{post.categories[0].name}</span>}
                  <h3 className="font-heading text-lg font-bold text-brand-charcoal mb-2 line-clamp-2 group-hover:text-brand-red transition-colors">{post.title}</h3>
                  <time className="text-sm text-brand-charcoal/50">{formatDate(post.date)}</time>
                  {i === 0 && <p className="mt-3 text-brand-charcoal/70 text-sm leading-relaxed line-clamp-3">{post.excerpt}</p>}
                </div>
              </Link>
            </AnimateItem>
          ))}
        </AnimateStagger>
        <AnimateIn delay={0.3}><div className="mt-8 text-center sm:hidden"><Link href="/berita" className="btn-primary">Lihat Semua Berita</Link></div></AnimateIn>
      </div>
    </section>
  );
}
