</main>

<footer class="bg-brand-navy text-white">
  <div class="container-site mx-auto px-4 md:px-8 py-16">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
      <div>
        <h3 class="font-heading text-xl font-bold mb-4 text-white">Agatha Retnosari</h3>
        <p class="text-white/60 text-sm leading-relaxed">
          <?php echo esc_html(get_theme_mod('agatha_footer_text', 'Agatha Retnosari — Bendahara DPC PDI Perjuangan Kota Surabaya. Melayani dengan hati, bekerja untuk rakyat.')); ?>
        </p>
      </div>
      <div>
        <h4 class="font-heading font-semibold mb-4 text-white">Tautan Cepat</h4>
        <ul class="space-y-2">
          <?php $footer_items = agatha_get_menu_items('footer'); ?>
          <?php if (empty($footer_items)) : ?>
            <li><a href="/tentang" class="text-white/60 hover:text-brand-gold text-sm transition-colors">Tentang</a></li>
            <li><a href="/berita-kegiatan" class="text-white/60 hover:text-brand-gold text-sm transition-colors">Berita</a></li>
            <li><a href="/galeri" class="text-white/60 hover:text-brand-gold text-sm transition-colors">Galeri</a></li>
            <li><a href="/media-hub" class="text-white/60 hover:text-brand-gold text-sm transition-colors">Media Hub</a></li>
            <li><a href="/kontak" class="text-white/60 hover:text-brand-gold text-sm transition-colors">Kontak</a></li>
          <?php else : ?>
            <?php foreach ($footer_items as $item) : ?>
              <li><a href="<?php echo esc_url($item->url); ?>" class="text-white/60 hover:text-brand-gold text-sm transition-colors"><?php echo esc_html($item->title); ?></a></li>
            <?php endforeach; ?>
          <?php endif; ?>
        </ul>
      </div>
      <div>
        <h4 class="font-heading font-semibold mb-4 text-white">Ikuti Media Sosial</h4>
        <div class="flex gap-4">
          <?php foreach (['instagram', 'youtube', 'tiktok', 'facebook'] as $platform) :
            $url = get_theme_mod("agatha_social_{$platform}", '');
            if ($url) : ?>
              <a href="<?php echo esc_url($url); ?>" target="_blank" rel="noopener noreferrer"
                 class="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-brand-red transition-colors duration-200"
                 aria-label="<?php echo ucfirst($platform); ?>">
                <span class="text-lg"><?php echo strtoupper($platform[0]); ?></span>
              </a>
            <?php endif;
          endforeach; ?>
        </div>
      </div>
    </div>
    <div class="mt-12 pt-8 border-t border-white/10 text-center text-white/40 text-sm">
      &copy; <?php echo date('Y'); ?> Agatha Retnosari. All rights reserved.
    </div>
  </div>
</footer>

<button x-data="{ visible: false }"
        x-init="window.addEventListener('scroll', () => { visible = window.scrollY > 300 })"
        @click="window.scrollTo({ top: 0, behavior: 'smooth' })"
        x-show="visible"
        x-transition:enter="transition ease-out duration-200"
        x-transition:enter-start="opacity-0 scale-75"
        x-transition:enter-end="opacity-100 scale-100"
        x-transition:leave="transition ease-in duration-150"
        x-transition:leave-start="opacity-100 scale-100"
        x-transition:leave-end="opacity-0 scale-75"
        class="fixed bottom-6 right-6 z-40 w-12 h-12 flex items-center justify-center bg-brand-red text-white rounded-full shadow-lg hover:bg-brand-dark-red transition-colors"
        aria-label="Scroll to top">
  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/>
  </svg>
</button>

<?php wp_footer(); ?>
</body>
</html>
