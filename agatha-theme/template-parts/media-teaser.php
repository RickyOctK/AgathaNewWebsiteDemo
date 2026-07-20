<?php
/**
 * Media Hub Teaser — Horizontal scroll preview
 */
$media_posts = new WP_Query([
  'posts_per_page' => 6,
  'meta_key'       => 'media_type',
  'meta_compare'   => 'EXISTS',
  'post_status'    => 'publish',
  'no_found_rows'  => true,
]);
?>

<section class="section-padding bg-brand-navy">
  <div class="container-site mx-auto">
    <div class="flex items-end justify-between mb-12">
      <div>
        <h2 class="font-heading text-section text-white">Media Hub</h2>
        <p class="text-white/60 mt-2">Video, podcast, infografis, dan liputan terkini.</p>
      </div>
      <a href="/media-hub" class="hidden sm:inline-flex items-center gap-2 text-brand-gold font-semibold hover:text-white transition-colors">
        Kunjungi Media Hub
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
      </a>
    </div>

    <?php if ($media_posts->have_posts()) : ?>
    <div class="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide" style="scrollbar-width:none;-ms-overflow-style:none;">
      <?php while ($media_posts->have_posts()) : $media_posts->the_post();
        $media_type = get_post_meta(get_the_ID(), 'media_type', true); ?>
      <a href="<?php the_permalink(); ?>" class="flex-shrink-0 w-72 snap-start group">
        <div class="card overflow-hidden">
          <div class="relative aspect-video overflow-hidden">
            <?php if (has_post_thumbnail()) : ?>
              <?php the_post_thumbnail('news-card', ['class' => 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-400']); ?>
            <?php else : ?>
              <div class="w-full h-full bg-brand-navy/60 flex items-center justify-center"><?php echo get_media_icon($media_type ?: 'video'); ?></div>
            <?php endif; ?>
            <?php if ($media_type === 'video') : ?>
            <div class="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
              <div class="w-14 h-14 flex items-center justify-center rounded-full bg-brand-red/90 group-hover:bg-brand-red transition-colors">
                <svg class="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              </div>
            </div>
            <?php endif; ?>
            <span class="absolute top-3 left-3 text-xs font-semibold uppercase tracking-wide bg-black/60 text-white px-2 py-1 rounded"><?php echo esc_html($media_type ?: 'media'); ?></span>
          </div>
          <div class="p-4">
            <h4 class="font-heading font-semibold text-sm text-brand-charcoal line-clamp-2 group-hover:text-brand-red transition-colors"><?php the_title(); ?></h4>
          </div>
        </div>
      </a>
      <?php endwhile; wp_reset_postdata(); ?>
    </div>
    <?php else : ?>
      <p class="text-white/30 text-center py-12">Konten media akan muncul di sini setelah dipublikasikan.</p>
    <?php endif; ?>

    <div class="mt-8 text-center sm:hidden"><a href="/media-hub" class="btn-outline">Kunjungi Media Hub</a></div>
  </div>
</section>
