<?php
/**
 * Single Post Template
 */
get_header();
?>

<article class="section-padding bg-white">
  <div class="container-site mx-auto max-w-3xl">
    <a href="/berita-kegiatan" class="inline-flex items-center gap-2 text-brand-charcoal/50 hover:text-brand-red text-sm mb-8 transition-colors">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
      Kembali ke Berita
    </a>

    <?php if (have_posts()) : while (have_posts()) : the_post(); ?>
      <?php $categories = get_the_category();
      if (!empty($categories)) : ?>
        <span class="inline-block text-sm font-semibold tracking-wide uppercase text-brand-red bg-brand-red/10 px-4 py-1.5 rounded-full mb-6"><?php echo esc_html($categories[0]->name); ?></span>
      <?php endif; ?>

      <h1 class="font-heading text-section text-brand-charcoal mb-6"><?php the_title(); ?></h1>

      <div class="flex items-center gap-4 text-sm text-brand-charcoal/50 mb-10">
        <time datetime="<?php echo get_the_date('c'); ?>"><?php echo format_date_id(get_the_date()); ?></time>
        <span>•</span>
        <span><?php echo get_the_author(); ?></span>
      </div>

      <?php if (has_post_thumbnail()) : ?>
        <div class="rounded-card overflow-hidden mb-10"><?php the_post_thumbnail('large', ['class' => 'w-full h-auto']); ?></div>
      <?php endif; ?>

      <div class="prose prose-lg max-w-none text-brand-charcoal/80 leading-relaxed prose-headings:font-heading prose-headings:text-brand-charcoal prose-a:text-brand-red prose-a:no-underline hover:prose-a:underline prose-img:rounded-card prose-img:shadow-card">
        <?php the_content(); ?>
      </div>

      <?php $tags = get_the_tags();
      if ($tags) : ?>
        <div class="mt-12 pt-8 border-t border-gray-100">
          <h4 class="font-heading font-semibold text-sm text-brand-charcoal/40 uppercase tracking-wider mb-3">Tags</h4>
          <div class="flex flex-wrap gap-2">
            <?php foreach ($tags as $tag) : ?>
              <a href="<?php echo get_tag_link($tag->term_id); ?>" class="text-sm bg-brand-cream hover:bg-brand-red/10 text-brand-charcoal/70 px-3 py-1.5 rounded-full transition-colors">#<?php echo esc_html($tag->name); ?></a>
            <?php endforeach; ?>
          </div>
        </div>
      <?php endif; ?>

      <div class="mt-12 pt-8 border-t border-gray-100 grid grid-cols-2 gap-4">
        <div><?php previous_post_link('<span class="text-sm text-brand-charcoal/40">← Sebelumnya</span><br>%link', '%title', false, '', 'category'); ?></div>
        <div class="text-right"><?php next_post_link('<span class="text-sm text-brand-charcoal/40">Selanjutnya →</span><br>%link', '%title', false, '', 'category'); ?></div>
      </div>
    <?php endwhile; endif; ?>
  </div>
</article>

<?php get_footer(); ?>
