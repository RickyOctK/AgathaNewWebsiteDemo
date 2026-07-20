"use client";
import { notFound } from "next/navigation";
import Link from "next/link";
import posts from "@/data/posts.json";
import AnimateIn from "@/components/AnimateIn";
import ReadingProgress from "@/components/ReadingProgress";
import { motion } from "framer-motion";
import { use, useEffect, useRef } from "react";

const months = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
function fmt(d: string) { const dt = new Date(d); return `${dt.getDate()} ${months[dt.getMonth()]} ${dt.getFullYear()}`; }

const REVEAL_SELECTOR = "p, figure, h2, h3, blockquote, .wp-block-image, .wp-block-gallery, .wp-block-quote, .wp-block-heading";

export default function BeritaDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const post = posts.find(p => p.slug === slug);
  if (!post) notFound();

  const articleRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = contentRef.current;
    if (!container) return;
    const els = container.querySelectorAll(REVEAL_SELECTOR);
    els.forEach(el => el.classList.add("scroll-reveal"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [post.slug]);

  return (
    <>
      <ReadingProgress targetRef={articleRef} />
      <motion.article
        ref={articleRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="section-padding bg-white"
      >
        <div className="container-site mx-auto max-w-3xl">
          <AnimateIn>
            <Link href="/berita" className="inline-flex items-center gap-2 text-brand-charcoal/50 hover:text-brand-red text-sm mb-8 transition-colors">
              ← Kembali ke Berita
            </Link>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            {post.categories?.[0] && (
              <span className="inline-block text-sm font-semibold tracking-wide uppercase text-brand-red bg-brand-red/10 px-4 py-1.5 rounded-full mb-6">
                {post.categories[0].name}
              </span>
            )}
            <h1 className="font-heading text-[clamp(1.75rem,3vw,3rem)] leading-tight font-bold text-brand-charcoal mb-6">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-brand-charcoal/50 mb-10">
              <time>{fmt(post.date)}</time>
            </div>
          </AnimateIn>
          <AnimateIn delay={0.2}>
            <div
              ref={contentRef}
              className="article-content prose prose-lg max-w-none text-brand-charcoal/80 leading-relaxed prose-headings:font-heading prose-a:text-brand-red"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </AnimateIn>
          <AnimateIn delay={0.3}>
            <div className="mt-12 pt-8 border-t border-gray-100">
              <Link href="/berita" className="btn-primary">← Kembali ke Semua Berita</Link>
            </div>
          </AnimateIn>
        </div>
      </motion.article>
    </>
  );
}
