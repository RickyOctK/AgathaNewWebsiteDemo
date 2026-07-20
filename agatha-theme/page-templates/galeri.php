<?php
/**
 * Template Name: Galeri
 */
get_header();

$gallery_page = get_page_by_path('galeri');
$gallery_images = [];

if ($gallery_page) {
    preg_match_all('/<img[^>]+src=["\']([^"\']+)["\'][^>]*>/i', $gallery_page->post_content, $matches);
    $gallery_images = $matches[1] ?? [];
}

if (empty($gallery_images)) {
    $media_query = new WP_Query(['post_type' => 'attachment', 'post_status' => 'inherit', 'post_mime_type' => 'image', 'posts_per_page' => 20]);
    foreach ($media_query->posts as $img) { $gallery_images[] = wp_get_attachment_url($img->ID); }
}

$images_json = htmlspecialchars(json_encode($gallery_images), ENT_QUOTES, 'UTF-8');
$count = count($gallery_images);
?>

<section class="section-padding bg-white">
  <div class="container-site mx-auto">
    <h1 class="font-heading text-section text-brand-charcoal text-center mb-4">Galeri Kegiatan</h1>
    <p class="text-brand-charcoal/60 text-center mb-16 max-w-xl mx-auto">Dokumentasi momen dan kegiatan bersama masyarakat Surabaya dan Jawa Timur.</p>

    <?php if (!empty($gallery_images)) : ?>
    <div class="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4" x-data="{ selected: null }">
      <?php foreach ($gallery_images as $index => $image_url) : ?>
      <div class="break-inside-avoid cursor-pointer group" @click="selected = <?php echo $index; ?>">
        <div class="overflow-hidden rounded-card relative">
          <img src="<?php echo esc_url($image_url); ?>" alt="Galeri foto <?php echo $index + 1; ?>" class="w-full h-auto group-hover:scale-105 transition-transform duration-400" loading="lazy">
          <div class="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
            <div class="w-12 h-12 flex items-center justify-center rounded-full bg-white/90 opacity-0 group-hover:opacity-100 transition-opacity">
              <svg class="w-5 h-5 text-brand-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6"/></svg>
            </div>
          </div>
        </div>
      </div>
      <?php endforeach; ?>

      <div x-show="selected !== null" x-transition:enter="transition ease-out duration-300" x-transition:enter-start="opacity-0" x-transition:enter-end="opacity-100"
           class="fixed inset-0 z-[100] bg-brand-navy/95 flex items-center justify-center p-4" @click.self="selected = null" @keydown.escape.window="selected = null">
        <button @click="selected = null" class="absolute top-6 right-6 text-white/60 hover:text-white transition-colors z-10">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
        <button class="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors"
                @click.stop="selected = selected > 0 ? selected - 1 : <?php echo $count - 1; ?>">
          <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
        </button>
        <template x-for="(img, idx) in <?php echo $images_json; ?>" :key="idx">
          <img :src="img" x-show="selected === idx" class="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl">
        </template>
        <button class="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors"
                @click.stop="selected = selected < <?php echo $count - 1; ?> ? selected + 1 : 0">
          <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
        </button>
        <div class="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-sm" x-text="(selected + 1) + ' / <?php echo $count; ?>'"></div>
      </div>
    </div>
    <?php else : ?>
      <p class="text-center text-brand-charcoal/40 py-24">Belum ada foto di galeri.</p>
    <?php endif; ?>
  </div>
</section>

<?php get_footer(); ?>
