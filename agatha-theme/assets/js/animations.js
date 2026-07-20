/**
 * GSAP Animations — Hero, Timeline
 * Only loaded on front page.
 * Depends on: GSAP, ScrollTrigger (global)
 */
document.addEventListener('DOMContentLoaded', () => {
  if (window.AGATHA_REDUCED_MOTION) return;

  gsap.registerPlugin(ScrollTrigger);

  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  heroTl
    .from('.hero-photo', { x: -60, opacity: 0, duration: 0.8 })
    .from('.hero-badge', { scale: 0.8, opacity: 0, duration: 0.5 }, '-=0.3')
    .from('.hero-tagline', { y: 30, opacity: 0, duration: 0.6 }, '-=0.2')
    .from('.hero-text p', { y: 20, opacity: 0, duration: 0.5 }, '-=0.3')
    .from('.hero-text .btn-primary, .hero-text .btn-outline', { y: 15, opacity: 0, stagger: 0.1, duration: 0.4 }, '-=0.2');

  document.querySelectorAll('[data-animate="timeline"]').forEach((item, index) => {
    const isLeft = index % 2 === 0;
    gsap.fromTo(item, { x: isLeft ? -40 : 40, opacity: 0 }, {
      x: 0, opacity: 1, duration: 0.6, ease: 'power2.out',
      scrollTrigger: { trigger: item, start: 'top 75%', toggleActions: 'play none none none' },
    });
  });
});
