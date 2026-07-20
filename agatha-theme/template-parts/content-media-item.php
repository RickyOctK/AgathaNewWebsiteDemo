<?php
/**
 * Single Media Hub item card
 */
$media_type = get_post_meta(get_the_ID(), 'media_type', true);
$media_url  = get_post_meta(get_the_ID(), 'media_url', true);
$duration   = get_post_meta(get_the_ID(), 'media_duration', true);

$type_labels = ['video' => 'Video', 'podcast' => 'Podcast', 'infographic' => 'Infografis', 'coverage' => 'Liputan'];
$type_label = $type_labels[$media_type] ?? 'Media';
?>

<article class="card group cursor-pointer"
         @click="<?php echo $media_url ? "window.open('" . esc_url($media_url) . "', '_blank')" : "location.href='" . get_permalink() . "'"; ?>">
  <div class="relative overflow-hidden">
    <?php if (has_post_thumbnail()) : ?>
      <?php the_post_thumbnail('news-card', ['class' => 'card-image']); ?>
    <?php else : ?>
      <div class="w-full aspect-video bg-brand-cream flex items-center justify-center"><?php echo get_media_icon($media_type); ?></div>
    <?php endif; ?>
    <span class="absolute top-3 left-3 text-xs font-semibold uppercase tracking-wide bg-black/60 text-white px-2 py-1 rounded"><?php echo esc_html($type_label); ?></span>
    <?php if ($media_type === 'video' || $media_type === 'podcast') : ?>
    <div class="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-colors">
      <div class="w-14 h-14 flex items-center justify-center rounded-full bg-brand-red/90 opacity-0 group-hover:opacity-100 transition-opacity">
        <svg class="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
      </div>
    </div>
    <?php endif; ?>
    <?php if ($duration) : ?>
    <span class="absolute bottom-3 right-3 text-xs bg-black/70 text-white px-2 py-1 rounded"><?php echo esc_html($duration); ?></span>
    <?php endif; ?>
  </div>
  <div class="p-5">
    <h3 class="font-heading font-bold text-brand-charcoal mb-2 line-clamp-2 group-hover:text-brand-red transition-colors"><?php the_title(); ?></h3>
    <time class="text-sm text-brand-charcoal/50"><?php echo format_date_id(get_the_date()); ?></time>
  </div>
</article>
