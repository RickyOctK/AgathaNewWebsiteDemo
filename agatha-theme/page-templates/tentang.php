<?php
/**
 * Template Name: Tentang Agatha
 */
get_header();
?>

<section class="relative h-[50vh] min-h-[400px] hero-gradient flex items-center justify-center overflow-hidden">
  <div class="absolute inset-0 bg-brand-navy/30"></div>
  <div class="relative z-10 text-center px-4">
    <h1 class="font-heading text-hero text-white mb-4">Tentang Agatha</h1>
    <p class="text-white/70 text-lg">Bendahara DPC PDI Perjuangan Kota Surabaya</p>
  </div>
</section>

<section class="section-padding bg-white">
  <div class="container-site mx-auto">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div>
        <h2 class="font-heading text-section text-brand-charcoal mb-6">Perjalanan & Pengabdian</h2>
        <div class="prose prose-lg text-brand-charcoal/80 leading-relaxed space-y-4">
          <?php
          $about_page = get_page_by_path('tentang');
          if ($about_page) {
            echo apply_filters('the_content', $about_page->post_content);
          } else { ?>
            <p>Agatha Retnosari, S.T. adalah politisi muda PDI Perjuangan yang mendedikasikan dirinya untuk melayani masyarakat Surabaya dan Jawa Timur.</p>
            <p>Sebagai mantan Anggota Komisi B DPRD Provinsi Jawa Timur, Agatha fokus pada isu UMKM, koperasi, pariwisata, dan ekonomi kerakyatan. Kini, ia menjabat sebagai <strong>Bendahara DPC PDI Perjuangan Kota Surabaya</strong>.</p>
            <p>Dikenal sebagai sosok yang energik dan dekat dengan rakyat, Agatha rutin turun ke lapangan untuk menyerap aspirasi, menggelar pelatihan UMKM, dan memperjuangkan hak-hak perempuan serta penyandang disabilitas.</p>
          <?php } ?>
        </div>
      </div>
      <div class="relative">
        <div class="rounded-2xl overflow-hidden shadow-2xl">
          <?php if ($about_page && has_post_thumbnail($about_page->ID)) {
            echo get_the_post_thumbnail($about_page->ID, 'large', ['class' => 'w-full h-auto']);
          } else {
            echo '<div class="w-full aspect-[4/5] bg-brand-cream flex items-center justify-center"><span class="text-brand-charcoal/30">Foto Agatha Retnosari</span></div>';
          } ?>
        </div>
        <div class="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-red/10 rounded-2xl -z-10"></div>
      </div>
    </div>
  </div>
</section>

<section class="section-padding bg-brand-cream">
  <div class="container-site mx-auto">
    <h2 class="font-heading text-section text-brand-charcoal text-center mb-4">Visi & Misi</h2>
    <p class="text-brand-charcoal/60 text-center mb-16 max-w-xl mx-auto">Prinsip dan komitmen dalam mengabdi untuk masyarakat.</p>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
      <div class="card p-8">
        <div class="w-12 h-12 flex items-center justify-center rounded-xl bg-brand-red/10 text-brand-red mb-6">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
        </div>
        <h3 class="font-heading text-xl font-bold text-brand-charcoal mb-3">Visi</h3>
        <p class="text-brand-charcoal/70 leading-relaxed">Mewujudkan masyarakat Surabaya dan Jawa Timur yang sejahtera, mandiri secara ekonomi, dan berkeadilan melalui kebijakan yang berpihak pada rakyat kecil.</p>
      </div>
      <div class="card p-8">
        <div class="w-12 h-12 flex items-center justify-center rounded-xl bg-brand-red/10 text-brand-red mb-6">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"/></svg>
        </div>
        <h3 class="font-heading text-xl font-bold text-brand-charcoal mb-3">Misi</h3>
        <ul class="text-brand-charcoal/70 space-y-3">
          <li class="flex gap-3"><span class="text-brand-red mt-1 flex-shrink-0">•</span> Mendorong pemberdayaan UMKM dan ekonomi kerakyatan</li>
          <li class="flex gap-3"><span class="text-brand-red mt-1 flex-shrink-0">•</span> Memperjuangkan akses kesehatan merata untuk semua</li>
          <li class="flex gap-3"><span class="text-brand-red mt-1 flex-shrink-0">•</span> Mengadvokasi pendidikan inklusif dan berkualitas</li>
          <li class="flex gap-3"><span class="text-brand-red mt-1 flex-shrink-0">•</span> Membela hak-hak perempuan dan penyandang disabilitas</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<?php get_footer(); ?>
