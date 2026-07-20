<?php
/**
 * Homepage Hero Section
 */
$tagline  = get_theme_mod('agatha_hero_tagline', 'Melayani dengan Hati, Bekerja untuk Rakyat');
$cta_text = get_theme_mod('agatha_hero_cta_primary', 'Tentang Agatha');
$cta_link = get_theme_mod('agatha_hero_cta_primary_link', '/tentang');
?>

<section class="relative min-h-screen hero-gradient overflow-hidden flex items-center">
  <div class="absolute inset-0 opacity-[0.04] pointer-events-none"
       style="background-image: url('<?php echo get_template_directory_uri(); ?>/assets/img/pattern-bg.svg'); background-size: 200px; background-repeat: repeat;">
  </div>
  <div class="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl pointer-events-none"></div>

  <div class="container-site mx-auto px-4 md:px-8 py-20 w-full">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

      <div class="hero-photo relative order-2 lg:order-1">
        <div class="relative mx-auto w-64 h-80 md:w-80 md:h-[28rem] lg:w-full lg:h-[32rem] rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl">
          <div class="absolute inset-0 bg-gradient-to-t from-brand-dark-red/40 to-transparent z-10"></div>
          <?php
          $about_page = get_page_by_path('tentang');
          if ($about_page && has_post_thumbnail($about_page->ID)) {
            echo get_the_post_thumbnail($about_page->ID, 'hero-portrait', ['class' => 'w-full h-full object-cover']);
          } else {
            echo '<div class="w-full h-full bg-brand-dark-red/30 flex items-center justify-center">';
            echo '<span class="text-white/40 text-sm text-center">Foto Profil<br>Agatha Retnosari</span>';
            echo '</div>';
          }
          ?>
        </div>
      </div>

      <div class="hero-text order-1 lg:order-2 text-center lg:text-left">
        <div class="hero-badge inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2 mb-6 border border-white/20">
          <img src="<?php echo get_template_directory_uri(); ?>/assets/img/logo-pdip.svg" alt="PDI Perjuangan" class="w-6 h-6">
          <span class="text-white/90 text-sm font-medium tracking-wide">PDI PERJUANGAN</span>
        </div>

        <h1 class="hero-tagline font-heading text-hero text-white text-balance mb-6">
          <?php echo esc_html($tagline); ?>
        </h1>

        <p class="text-white/70 text-lg mb-8 max-w-lg mx-auto lg:mx-0">
          Bendahara DPC PDI Perjuangan Kota Surabaya
        </p>

        <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
          <a href="<?php echo esc_url($cta_link); ?>" class="btn-primary text-center"><?php echo esc_html($cta_text); ?></a>
          <a href="/berita-kegiatan" class="btn-outline text-center">Berita Terkini</a>
        </div>
      </div>

    </div>
  </div>

  <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
    <span class="text-xs tracking-widest uppercase">Scroll</span>
    <svg class="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
    </svg>
  </div>
</section>
