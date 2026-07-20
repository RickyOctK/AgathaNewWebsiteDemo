/**
 * Main JavaScript — Navbar, observers, common interactions
 * Depends on: Alpine.js (global)
 */
document.addEventListener('alpine:init', () => {
  Alpine.data('contactForm', () => ({
    form: { nama: '', email: '', subjek: '', pesan: '' },
    loading: false,
    success: false,
    error: '',

    async submit() {
      this.loading = true;
      this.success = false;
      this.error = '';

      try {
        const subject = encodeURIComponent(`[Kontak Web] ${this.form.subjek}`);
        const body = encodeURIComponent(`Nama: ${this.form.nama}\nEmail: ${this.form.email}\n\nPesan:\n${this.form.pesan}`);
        window.location.href = `mailto:agatha@agatharetnosari.com?subject=${subject}&body=${body}`;
        this.success = true;
        this.form = { nama: '', email: '', subjek: '', pesan: '' };
      } catch (e) {
        this.error = 'Gagal mengirim. Silakan coba lagi.';
      } finally {
        this.loading = false;
      }
    },
  }));

  Alpine.data('mediaHub', () => ({
    activeTab: 'all',
    loading: false,
    hasMore: true,
    page: 1,

    filter(type) {
      this.activeTab = type;
      this.page = 1;
      this.hasMore = true;
      document.getElementById('media-grid').innerHTML = '';
      this.loadMore(true);
    },

    async loadMore(reset = false) {
      this.loading = true;
      const grid = document.getElementById('media-grid');

      try {
        const formData = new FormData();
        formData.append('action', 'agatha_media_load_more');
        formData.append('nonce', agathaAjax.nonce);
        formData.append('page', this.page);
        formData.append('media_type', this.activeTab);

        const response = await fetch(agathaAjax.ajaxUrl, { method: 'POST', body: formData });
        const html = await response.text();

        if (reset) { grid.innerHTML = html; }
        else { grid.insertAdjacentHTML('beforeend', html); }

        if (!html.trim() || html.includes('Tidak ada konten')) {
          this.hasMore = false;
        } else {
          this.page++;
        }
      } catch (e) {
        this.hasMore = false;
      } finally {
        this.loading = false;
      }
    },
  }));
});

document.addEventListener('DOMContentLoaded', () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, { root: null, rootMargin: '0px 0px -60px 0px', threshold: 0.15 });

  document.querySelectorAll('[data-animate="timeline"]').forEach(el => observer.observe(el));
  document.querySelectorAll('.columns-1 > div').forEach(el => observer.observe(el));
});

const style = document.createElement('style');
style.textContent = '.scrollbar-hide::-webkit-scrollbar { display: none; }';
document.head.appendChild(style);
