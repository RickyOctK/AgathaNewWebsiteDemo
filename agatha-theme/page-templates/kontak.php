<?php
/**
 * Template Name: Kontak
 */
get_header();
$maps_embed = get_theme_mod('agatha_google_maps_embed', '');
?>

<section class="section-padding bg-white">
  <div class="container-site mx-auto">
    <h1 class="font-heading text-section text-brand-charcoal text-center mb-4">Hubungi & Ikuti</h1>
    <p class="text-brand-charcoal/60 text-center mb-16 max-w-xl mx-auto">Sampaikan aspirasi, pertanyaan, atau ajakan kolaborasi. Agatha dan tim siap mendengarkan.</p>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
      <div>
        <h3 class="font-heading text-2xl font-bold text-brand-charcoal mb-6">Kirim Pesan</h3>
        <form x-data="contactForm()" @submit.prevent="submit" class="space-y-5">
          <div><label class="block text-sm font-medium text-brand-charcoal mb-1">Nama Lengkap</label><input type="text" x-model="form.nama" required class="w-full px-4 py-3 border border-gray-200 rounded-btn focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-colors" placeholder="Nama Anda"></div>
          <div><label class="block text-sm font-medium text-brand-charcoal mb-1">Email</label><input type="email" x-model="form.email" required class="w-full px-4 py-3 border border-gray-200 rounded-btn focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-colors" placeholder="email@anda.com"></div>
          <div><label class="block text-sm font-medium text-brand-charcoal mb-1">Subjek</label><input type="text" x-model="form.subjek" required class="w-full px-4 py-3 border border-gray-200 rounded-btn focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-colors" placeholder="Subjek pesan"></div>
          <div><label class="block text-sm font-medium text-brand-charcoal mb-1">Pesan</label><textarea x-model="form.pesan" rows="5" required class="w-full px-4 py-3 border border-gray-200 rounded-btn focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-colors resize-none" placeholder="Tulis pesan Anda di sini..."></textarea></div>
          <button type="submit" :disabled="loading" class="btn-primary w-full" x-text="loading ? 'Mengirim...' : 'Kirim Pesan'"></button>
          <div x-show="success" x-transition class="p-4 bg-green-50 text-green-700 rounded-btn text-sm">Pesan berhasil dikirim! Kami akan merespons secepatnya.</div>
          <div x-show="error" x-transition class="p-4 bg-red-50 text-red-700 rounded-btn text-sm" x-text="error"></div>
        </form>
      </div>

      <div>
        <h3 class="font-heading text-2xl font-bold text-brand-charcoal mb-6">Media Sosial</h3>
        <div class="grid grid-cols-2 gap-4 mb-12">
          <?php
          $socials = ['instagram' => ['label' => 'Instagram', 'color' => 'bg-pink-500'], 'youtube' => ['label' => 'YouTube', 'color' => 'bg-red-600'], 'tiktok' => ['label' => 'TikTok', 'color' => 'bg-black'], 'facebook' => ['label' => 'Facebook', 'color' => 'bg-blue-600']];
          foreach ($socials as $key => $data) :
            $url = get_theme_mod("agatha_social_{$key}", '');
            if ($url) : ?>
              <a href="<?php echo esc_url($url); ?>" target="_blank" rel="noopener noreferrer" class="flex items-center gap-3 p-4 rounded-card bg-gray-50 hover:bg-gray-100 transition-colors">
                <span class="w-10 h-10 flex items-center justify-center rounded-full text-white text-sm font-bold <?php echo $data['color']; ?>"><?php echo strtoupper($key[0]); ?></span>
                <span class="font-medium text-brand-charcoal text-sm"><?php echo $data['label']; ?></span>
              </a>
            <?php endif;
          endforeach; ?>
        </div>
        <?php if ($maps_embed) : ?>
        <h3 class="font-heading text-2xl font-bold text-brand-charcoal mb-6">Lokasi</h3>
        <div class="rounded-card overflow-hidden shadow-card"><?php echo $maps_embed; ?></div>
        <?php endif; ?>
      </div>
    </div>
  </div>
</section>

<?php get_footer(); ?>
