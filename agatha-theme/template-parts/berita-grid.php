<?php
/**
 * Latest News Grid — Homepage
 */
$latest_posts = agatha_get_latest_posts(3);
?>

<section class="section-padding bg-white">
  <div class="container-site mx-auto">
    <div class="flex items-end justify-between mb-12">
      <div>
        <h2 class="font-heading text-section text-brand-charcoal">Berita & Kegiatan Terbaru</h2>
        <p class="text-brand-charcoal/60 mt-2">Ikuti update terkini dari kegiatan Agatha Retnosari.</p>
      </div>
      <a href="/berita-kegiatan" class="hidden sm:inline-flex items-center gap-2 text-brand-red font-semibold hover:text-brand-dark-red transition-colors">
        Lihat Semua
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
      </a>
    </div>

    <?php if ($latest_posts->have_posts()) : ?>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
      <?php $post_index = 0;
      while ($latest_posts->have_posts()) : $latest_posts->the_post(); $is_featured = ($post_index === 0); ?>
      <article class="card <?php echo $is_featured ? 'md:col-span-1 md:row-span-2' : ''; ?> group cursor-pointer"
               onclick="location.href='<?php the_permalink(); ?>'">
        <div class="overflow-hidden">
          <?php if (has_post_thumbnail()) : ?>
            <?php the_post_thumbnail('news-card', ['class' => 'card-image']); ?>
          <?php else : ?>
            <div class="w-full aspect-video bg-brand-cream flex items-center justify-center"><span class="text-brand-charcoal/30 text-sm">No Image</span></div>
          <?php endif; ?>
        </div>
        <div class="p-5">
          <?php $categories = get_the_category();
          if (!empty($categories)) : ?>
            <span class="inline-block text-xs font-semibold tracking-wide uppercase text-brand-red bg-brand-red/10 px-3 py-1 rounded-full mb-3"><?php echo esc_html($categories[0]->name); ?></span>
          <?php endif; ?>
          <h3 class="font-heading text-lg font-bold text-brand-charcoal mb-2 line-clamp-2 group-hover:text-brand-red transition-colors"><?php the_title(); ?></h3>
          <time class="text-sm text-brand-charcoal/50" datetime="<?php echo get_the_date('c'); ?>"><?php echo format_date_id(get_the_date()); ?></time>
          <?php if ($is_featured) : ?>
            <p class="mt-3 text-brand-charcoal/70 text-sm leading-relaxed line-clamp-3"><?php echo get_limited_excerpt(150); ?></p>
          <?php endif; ?>
        </div>
      </article>
      <?php $post_index++; endwhile; wp_reset_postdata(); ?>
    </div>
    <?php else : ?>
      <p class="text-center text-brand-charcoal/40 py-16">Belum ada berita. Konten akan muncul di sini setelah artikel pertama dipublikasikan.</p>
    <?php endif; ?>

    <div class="mt-8 text-center sm:hidden">
      <a href="/berita-kegiatan" class="btn-primary">Lihat Semua Berita</a>
    </div>
  </div>
</section>
