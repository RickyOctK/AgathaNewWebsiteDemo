"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Beranda" },
  { href: "/tentang", label: "Tentang" },
  { href: "/berita", label: "Berita" },
  { href: "/galeri", label: "Galeri" },
  { href: "/media-hub", label: "Media Hub" },
  { href: "/kontak", label: "Kontak" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(!isHome);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (isHome) setScrolled(window.scrollY > 50);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  const isTransparent = isHome && !scrolled;

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${isTransparent ? "bg-transparent" : "bg-white shadow-[0_1px_8px_rgba(0,0,0,0.08)]"}`}>
      <nav className="container-site mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
        <Link href="/" className="z-50">
          <span className={`font-heading text-lg md:text-2xl font-bold transition-colors duration-200 ${isTransparent ? "text-white" : "text-brand-red"}`}>
            Agatha Retnosari
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <Link key={l.href} href={l.href}
              className={`font-medium text-sm tracking-wide transition-colors duration-200 ${isTransparent ? "text-white/90 hover:text-white" : "text-brand-charcoal hover:text-brand-red"}`}>
              {l.label}
            </Link>
          ))}
        </div>

        <button onClick={() => setOpen(!open)} className={`md:hidden z-50 p-2 ${isTransparent ? "text-white" : "text-brand-charcoal"}`} aria-label="Menu">
          {open ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/></svg>
          )}
        </button>
      </nav>

      {open && (
        <div className="fixed inset-0 z-40 bg-brand-navy flex flex-col items-center justify-center gap-8">
          {links.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="text-white text-2xl font-heading font-bold hover:text-brand-gold transition-colors">
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
