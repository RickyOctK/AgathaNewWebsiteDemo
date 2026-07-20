<?php
/**
 * Fokus Perjuangan — 3 Pilar Kerja
 */
$pillars = agatha_get_pillars();
$icons_svg = [
  'chart'     => '<svg class="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 21.496 6.996 22 6.375 22h-2.25A1.125 1.125 0 013 20.875v-7.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"/></svg>',
  'heart'     => '<svg class="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"/></svg>',
  'education' => '<svg class="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5"/></svg>',
];
?>

<section class="section-padding bg-brand-cream">
  <div class="container-site mx-auto">
    <h2 class="font-heading text-section text-brand-charcoal text-center mb-4">Fokus Perjuangan</h2>
    <p class="text-brand-charcoal/60 text-center mb-16 max-w-xl mx-auto">Tiga pilar utama yang menjadi fokus perjuangan untuk Surabaya dan Jawa Timur yang lebih sejahtera.</p>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <?php foreach ($pillars as $pillar) : ?>
      <div class="card p-8 text-center group cursor-default">
        <div class="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-brand-red/10 text-brand-red mb-6 group-hover:bg-brand-red group-hover:text-white transition-all duration-300 group-hover:scale-110">
          <?php echo $icons_svg[$pillar['icon']] ?? $icons_svg['chart']; ?>
        </div>
        <h3 class="font-heading text-xl font-bold text-brand-charcoal mb-4"><?php echo esc_html($pillar['title']); ?></h3>
        <p class="text-brand-charcoal/60 leading-relaxed"><?php echo esc_html($pillar['description']); ?></p>
      </div>
      <?php endforeach; ?>
    </div>
  </div>
</section>
