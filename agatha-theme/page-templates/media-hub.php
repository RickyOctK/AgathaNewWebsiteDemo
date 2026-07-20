<?php
/**
 * Template Name: Media Hub
 */
get_header();
?>

<section class="section-padding bg-white" x-data="mediaHub()">
  <div class="container-site mx-auto">
    <div class="text-center mb-16">
      <h1 class="font-heading text-section text-brand-charcoal mb-4">Media Hub</h1>
      <p class="text-brand-charcoal/60 max-w-xl mx-auto">Kumpulan video, podcast, infografis, dan liputan kegiatan Agatha Retnosari.</p>
    </div>

    <div class="flex flex-wrap justify-center gap-3 mb-12">
      <?php $tabs = ['all' => 'Semua', 'video' => 'Video', 'podcast' => 'Podcast', 'infographic' => 'Infografis', 'coverage' => 'Liputan']; ?>
      <?php foreach ($tabs as $key => $label) : ?>
      <button @click="filter('<?php echo $key; ?>')"
              :class="activeTab === '<?php echo $key; ?>' ? 'bg-brand-red text-white' : 'bg-brand-cream text-brand-charcoal hover:bg-brand-red/10'"
              class="px-6 py-2 rounded-full font-medium text-sm transition-all duration-300"><?php echo $label; ?></button>
      <?php endforeach; ?>
    </div>

    <div id="media-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <?php
      $media_query = new WP_Query(['posts_per_page' => 6, 'meta_key' => 'media_type', 'meta_compare' => 'EXISTS', 'post_status' => 'publish']);
      if ($media_query->have_posts()) :
        while ($media_query->have_posts()) : $media_query->the_post();
          get_template_part('template-parts/content', 'media-item');
        endwhile;
        wp_reset_postdata();
      else : ?>
        <p class="col-span-full text-center text-brand-charcoal/40 py-16">Belum ada konten media. Buat postingan dengan custom field <code>media_type</code> untuk mulai mengisi halaman ini.</p>
      <?php endif; ?>
    </div>

    <div class="text-center mt-12" x-show="hasMore">
      <button @click="loadMore()" :disabled="loading" class="btn-primary" x-text="loading ? 'Memuat...' : 'Muat Lebih Banyak'"></button>
    </div>
  </div>
</section>

<?php get_footer(); ?>
