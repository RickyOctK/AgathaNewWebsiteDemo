<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <?php wp_head(); ?>
</head>
<body <?php body_class('font-body text-brand-charcoal bg-brand-cream antialiased'); ?>>

<?php wp_body_open(); ?>

<a href="#main-content" class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-brand-red focus:text-white focus:rounded-btn">
  Lewati ke konten
</a>

<header
  x-data="{ open: false, scrolled: false }"
  x-init="window.addEventListener('scroll', () => { scrolled = window.scrollY > 50 })"
  :class="scrolled ? 'bg-white shadow-navbar' : 'bg-transparent'"
  class="fixed top-0 left-0 right-0 z-50 transition-all duration-200"
>
  <nav class="container-site mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
    <a href="<?php echo home_url('/'); ?>" class="flex items-center gap-2 z-50">
      <?php if (has_custom_logo()) : ?>
        <?php the_custom_logo(); ?>
      <?php else : ?>
        <span :class="scrolled ? 'text-brand-red' : 'text-white'" class="font-heading text-xl md:text-2xl font-bold transition-colors duration-200">
          Agatha Retnosari
        </span>
      <?php endif; ?>
    </a>

    <div class="hidden md:flex items-center gap-8">
      <?php foreach (agatha_get_menu_items('primary') as $item) : ?>
        <a href="<?php echo esc_url($item->url); ?>"
           :class="scrolled ? 'text-brand-charcoal hover:text-brand-red' : 'text-white/90 hover:text-white'"
           class="font-medium text-sm tracking-wide transition-colors duration-200">
          <?php echo esc_html($item->title); ?>
        </a>
      <?php endforeach; ?>
    </div>

    <button @click="open = !open" :class="scrolled ? 'text-brand-charcoal' : 'text-white'"
            class="md:hidden z-50 p-2 transition-colors" aria-label="Toggle menu">
      <svg x-show="!open" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
      </svg>
      <svg x-show="open" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
      </svg>
    </button>
  </nav>

  <div x-show="open"
       x-transition:enter="transition ease-out duration-300"
       x-transition:enter-start="translate-x-full"
       x-transition:enter-end="translate-x-0"
       x-transition:leave="transition ease-in duration-200"
       x-transition:leave-start="translate-x-0"
       x-transition:leave-end="translate-x-full"
       class="fixed inset-0 z-40 bg-brand-navy flex flex-col items-center justify-center gap-8">
    <?php foreach (agatha_get_menu_items('primary') as $item) : ?>
      <a href="<?php echo esc_url($item->url); ?>" @click="open = false"
         class="text-white text-2xl font-heading font-bold hover:text-brand-gold transition-colors">
        <?php echo esc_html($item->title); ?>
      </a>
    <?php endforeach; ?>
  </div>
</header>

<main id="main-content">
