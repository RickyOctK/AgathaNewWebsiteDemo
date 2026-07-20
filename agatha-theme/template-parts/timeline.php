<?php
/**
 * Career Timeline Section
 */
$timeline_items = agatha_get_timeline();
?>

<section class="section-padding bg-brand-cream">
  <div class="container-site mx-auto">
    <h2 class="font-heading text-section text-brand-charcoal text-center mb-4">Perjalanan Karir</h2>
    <p class="text-brand-charcoal/60 text-center mb-16 max-w-xl mx-auto">Mengabdi untuk Surabaya dan Jawa Timur bersama PDI Perjuangan.</p>

    <div class="relative max-w-3xl mx-auto">
      <div class="absolute left-1/2 top-0 bottom-0 w-0.5 bg-brand-red/20 hidden md:block"></div>
      <div class="space-y-12">
        <?php foreach ($timeline_items as $index => $item) : $is_left = $index % 2 === 0; ?>
        <div class="timeline-item flex flex-col md:flex-row items-center gap-6 <?php echo $is_left ? 'md:flex-row' : 'md:flex-row-reverse'; ?>"
             data-animate="timeline">
          <div class="flex-1 <?php echo $is_left ? 'md:text-right' : 'md:text-left'; ?>">
            <span class="inline-block text-brand-red font-heading font-bold text-sm tracking-widest uppercase mb-2"><?php echo esc_html($item['year']); ?></span>
            <h3 class="font-heading text-xl font-bold text-brand-charcoal mb-1"><?php echo esc_html($item['title']); ?></h3>
            <p class="text-brand-charcoal/60 text-sm"><?php echo esc_html($item['subtitle']); ?></p>
          </div>
          <div class="relative z-10 w-10 h-10 rounded-full bg-brand-red flex items-center justify-center shadow-lg flex-shrink-0">
            <div class="w-2 h-2 bg-white rounded-full"></div>
          </div>
          <div class="flex-1 hidden md:block"></div>
        </div>
        <?php endforeach; ?>
      </div>
    </div>
  </div>
</section>
