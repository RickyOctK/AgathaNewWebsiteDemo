<?php
/**
 * 404 — Not Found
 */
get_header();
?>

<section class="section-padding bg-white min-h-[60vh] flex items-center">
  <div class="container-site mx-auto text-center">
    <h1 class="font-heading text-[8rem] md:text-[12rem] font-black text-brand-red/10 leading-none mb-4">404</h1>
    <h2 class="font-heading text-section text-brand-charcoal mb-4">Halaman Tidak Ditemukan</h2>
    <p class="text-brand-charcoal/60 max-w-md mx-auto mb-8">Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.</p>
    <a href="<?php echo home_url('/'); ?>" class="btn-primary">Kembali ke Beranda</a>
  </div>
</section>

<?php get_footer(); ?>
