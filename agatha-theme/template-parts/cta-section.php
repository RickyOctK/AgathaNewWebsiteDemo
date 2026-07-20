<?php
/**
 * CTA Section — Newsletter + Social
 */
?>

<section class="section-padding hero-gradient relative overflow-hidden">
  <div class="absolute inset-0 opacity-[0.03] pointer-events-none"
       style="background-image: url('<?php echo get_template_directory_uri(); ?>/assets/img/pattern-bg.svg'); background-size: 200px;">
  </div>

  <div class="container-site mx-auto relative z-10 text-center">
    <h2 class="font-heading text-section text-white mb-4">Ikuti Perjalanan Agatha Membangun Surabaya</h2>
    <p class="text-white/70 mb-12 max-w-lg mx-auto">Dapatkan update terbaru seputar kegiatan, program, dan perjuangan untuk masyarakat Surabaya dan Jawa Timur.</p>

    <div class="flex justify-center gap-6 mb-12">
      <?php foreach (['instagram', 'youtube', 'tiktok', 'facebook'] as $platform) :
        $url = get_theme_mod("agatha_social_{$platform}", '');
        if ($url) : ?>
        <a href="<?php echo esc_url($url); ?>" target="_blank" rel="noopener noreferrer"
           class="w-14 h-14 flex items-center justify-center rounded-xl bg-white/10 hover:bg-white hover:text-brand-red text-white transition-all duration-300 hover:scale-110"
           aria-label="<?php echo ucfirst($platform); ?>">
          <span class="font-bold text-lg"><?php echo strtoupper($platform[0]); ?></span>
        </a>
        <?php endif;
      endforeach; ?>
    </div>

    <form class="max-w-md mx-auto flex flex-col sm:flex-row gap-3" action="#" method="post">
      <input type="email" name="email" placeholder="Alamat email Anda..." required
             class="flex-1 px-5 py-3 rounded-btn bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-white/50 transition-colors">
      <button type="submit" class="btn-primary whitespace-nowrap">Berlangganan</button>
    </form>
    <p class="text-white/40 text-xs mt-4">Tidak spam. Hanya update kegiatan penting.</p>
  </div>
</section>
