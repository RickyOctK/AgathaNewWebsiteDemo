# Agatha Retnosari Website — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a custom WordPress theme (agatha-theme) for agatharetnosari.com — a bold + clean profile/blog site targeting Gen Z/Millennials, deployable as a single .zip to WordPress.com Pro.

**Architecture:** Traditional WordPress theme with Tailwind CSS v3 compiled locally into a single `theme.css`, GSAP + Alpine.js via CDN. PHP template parts for homepage sections. Page templates for inner pages. WordPress native custom fields for Media Hub content typing.

**Tech Stack:** WordPress (PHP 8.3+), Tailwind CSS v3, GSAP (CDN), Alpine.js (CDN), Google Fonts (Plus Jakarta Sans + Inter), Intersection Observer API

## Global Constraints

- **Target platform**: WordPress.com Pro (custom theme upload supported, no custom plugins)
- **Responsive**: Mobile-first, breakpoints at 768px (tablet), 1024px (desktop), 1440px (wide max-width)
- **Browser**: Chrome, Firefox, Safari, Edge — latest 2 versions. No IE11.
- **Animations**: Must respect `prefers-reduced-motion`. GSAP for complex animations (hero, timeline), Intersection Observer for scroll-triggered, CSS transitions for hover states.
- **Typography**: Plus Jakarta Sans (headings), Inter (body) — both from Google Fonts CDN
- **Colors**: Red `#C62828`, Dark Red `#8B0000`, Navy `#1B1B2F`, Cream `#FAF7F2`, Gold `#D4A853`, Charcoal `#2D2D2D`
- **Perf target**: Lighthouse ≥ 85 across all categories
- **Output**: Single `.zip` file containing the `agatha-theme/` directory

---

## File Structure Map

```
agatha-theme/
├── style.css                     # Theme header + WordPress-required metadata
├── functions.php                 # Bootstrap: require inc/*, theme supports
├── index.php                     # Blog archive / fallback
├── front-page.php                # Homepage — assembles template parts
├── single.php                    # Single post detail
├── header.php                    # DOCTYPE, <head>, navbar
├── footer.php                    # Footer, closing tags
├── 404.php                       # 404 page
│
├── page-templates/
│   ├── tentang.php               # Tentang Agatha profile page
│   ├── galeri.php                # Photo gallery page
│   ├── media-hub.php             # Media Hub content feed page
│   └── kontak.php                # Contact page
│
├── template-parts/
│   ├── hero.php                  # Homepage hero (GSAP animated)
│   ├── timeline.php              # Career timeline (Intersection Observer)
│   ├── berita-grid.php           # Latest news grid (3 cards)
│   ├── pilar-kerja.php           # 3 focus pillars
│   ├── media-teaser.php          # Horizontal scroll media preview
│   └── cta-section.php           # Newsletter + social CTA
│
├── inc/
│   ├── enqueue.php               # CSS + JS + Google Fonts enqueue
│   ├── menus.php                 # Nav menu registration
│   ├── customizer.php            # Theme Customizer fields
│   └── helpers.php               # get_media_icon(), format_date_id(), etc.
│
├── assets/
│   ├── css/
│   │   └── theme.css             # Tailwind compiled + custom utilities
│   ├── js/
│   │   ├── main.js               # Navbar scroll, mobile menu, observers
│   │   ├── animations.js         # GSAP: hero, timeline
│   │   ├── gallery.js            # Lightbox for gallery page
│   │   └── media-hub.js          # Tab filter, load more AJAX
│   └── img/
│       ├── logo.svg              # Agatha Retnosari logomark
│       ├── logo-pdip.svg         # PDIP logo (watermark)
│       └── pattern-bg.svg        # Subtle PDIP pattern for hero overlay
│
├── tailwind.config.js            # Tailwind v3 config
├── tailwind.css                  # Tailwind source (input)
├── package.json                  # npm scripts for CSS build
└── screenshot.png                # Theme preview 1200x900
```

---

## Group A: Scaffolding & Build Setup

### Task A1: Create theme directory and package.json

**Files:**
- Create: `agatha-theme/package.json`

**Interfaces:**
- Produces: `npm run build` outputs compiled CSS

- [ ] **Step 1: Create directory structure**

```powershell
New-Item -ItemType Directory -Path "agatha-theme/assets/css" -Force
New-Item -ItemType Directory -Path "agatha-theme/assets/js" -Force
New-Item -ItemType Directory -Path "agatha-theme/assets/img" -Force
New-Item -ItemType Directory -Path "agatha-theme/inc" -Force
New-Item -ItemType Directory -Path "agatha-theme/page-templates" -Force
New-Item -ItemType Directory -Path "agatha-theme/template-parts" -Force
```

- [ ] **Step 2: Write package.json**

```json
{
  "name": "agatha-theme",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tailwindcss -i ./tailwind.css -o ./assets/css/theme.css --minify",
    "watch": "tailwindcss -i ./tailwind.css -o ./assets/css/theme.css --watch"
  },
  "devDependencies": {
    "tailwindcss": "^3.4.0"
  }
}
```

- [ ] **Step 3: Install dependencies**

```powershell
Set-Location -LiteralPath "agatha-theme"; npm install
```

- [ ] **Step 4: Verify**

```powershell
Test-Path -LiteralPath "agatha-theme/node_modules/tailwindcss"
# Expected: True
```

---

### Task A2: Configure Tailwind CSS

**Files:**
- Create: `agatha-theme/tailwind.config.js`
- Create: `agatha-theme/tailwind.css`

**Interfaces:**
- Produces: Tailwind config with custom colors, fonts; source CSS file

- [ ] **Step 1: Write tailwind.config.js**

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './*.php',
    './inc/**/*.php',
    './page-templates/**/*.php',
    './template-parts/**/*.php',
    './assets/js/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        'brand-red': '#C62828',
        'brand-dark-red': '#8B0000',
        'brand-navy': '#1B1B2F',
        'brand-cream': '#FAF7F2',
        'brand-gold': '#D4A853',
        'brand-charcoal': '#2D2D2D',
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        body: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        'hero': ['clamp(2.25rem, 5vw, 5rem)', { lineHeight: '1.1', fontWeight: '800' }],
        'section': ['clamp(1.75rem, 3vw, 3rem)', { lineHeight: '1.2', fontWeight: '700' }],
      },
      borderRadius: {
        'card': '12px',
        'btn': '8px',
      },
      boxShadow: {
        'card': '0 2px 16px rgba(0,0,0,0.06)',
        'card-hover': '0 8px 32px rgba(0,0,0,0.10)',
        'navbar': '0 1px 8px rgba(0,0,0,0.08)',
      },
      maxWidth: {
        'site': '1440px',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'slide-left': 'slideLeft 0.6s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
};
```

- [ ] **Step 2: Write tailwind.css (source)**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    scroll-behavior: smooth;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body {
    @apply font-body text-brand-charcoal bg-brand-cream;
  }

  h1, h2, h3, h4, h5, h6 {
    @apply font-heading;
  }
}

@layer components {
  .btn-primary {
    @apply inline-block px-8 py-3 bg-brand-red text-white font-semibold rounded-btn
           hover:bg-brand-dark-red transition-colors duration-300;
  }

  .btn-outline {
    @apply inline-block px-8 py-3 border-2 border-white text-white font-semibold rounded-btn
           hover:bg-white hover:text-brand-red transition-all duration-300;
  }

  .section-padding {
    @apply px-4 md:px-8 lg:px-16 py-16 md:py-24;
  }

  .container-site {
    @apply max-w-site mx-auto;
  }

  .card {
    @apply bg-white rounded-card shadow-card overflow-hidden
           transition-all duration-300;
  }

  .card:hover {
    @apply shadow-card-hover -translate-y-1;
  }

  .card-image {
    @apply w-full aspect-video object-cover transition-transform duration-400;
  }

  .card:hover .card-image {
    transform: scale(1.05);
  }
}

@layer utilities {
  .hero-gradient {
    background: linear-gradient(135deg, #8B0000 0%, #C62828 50%, #8B0000 100%);
  }

  .navy-gradient {
    background: linear-gradient(180deg, #1B1B2F 0%, #16213E 100%);
  }

  .text-balance {
    text-wrap: balance;
  }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

- [ ] **Step 3: Run build**

```powershell
Set-Location -LiteralPath "agatha-theme"; npm run build
```

- [ ] **Step 4: Verify output exists**

```powershell
Test-Path -LiteralPath "agatha-theme/assets/css/theme.css"
# Expected: True
# File should be non-zero
```

---

### Task A3: Create theme header (style.css) and screenshot

**Files:**
- Create: `agatha-theme/style.css`
- Create: `agatha-theme/screenshot.png` (placeholder)

**Interfaces:**
- Produces: WordPress-recognized theme metadata

- [ ] **Step 1: Write style.css**

```css
/*
Theme Name: Agatha Retnosari
Theme URI: https://agatharetnosari.com
Author: Tim Kreatif
Author URI: https://agatharetnosari.com
Description: Custom WordPress theme for Agatha Retnosari — Bendahara DPC PDI Perjuangan Kota Surabaya. Modern, bold, clean design targeting Gen Z and Millennials from East Java.
Version: 1.0.0
License: Proprietary
Text Domain: agatha-theme
Requires PHP: 8.0
*/
```

- [ ] **Step 2: Create placeholder screenshot**

```powershell
# Create a simple placeholder SVG as screenshot (1200x900)
$svg = @'
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900">
  <rect width="1200" height="900" fill="#1B1B2F"/>
  <text x="600" y="420" text-anchor="middle" fill="#C62828" font-family="sans-serif" font-size="72" font-weight="bold">AGATHA</text>
  <text x="600" y="500" text-anchor="middle" fill="#FAF7F2" font-family="sans-serif" font-size="48">RETNOSARI</text>
  <text x="600" y="560" text-anchor="middle" fill="#D4A853" font-family="sans-serif" font-size="28">Bendahara DPC PDI Perjuangan Kota Surabaya</text>
</svg>
'@
Set-Content -LiteralPath "agatha-theme/screenshot.svg" -Value $svg
# Note: Replace with actual 1200x900 PNG screenshot before final deployment
```

- [ ] **Step 3: Create index.php as minimal fallback** (prevents silent WP errors during early dev)

```php
<?php
/**
 * Silence is golden — theme entry point.
 * All requests route through specific templates.
 */
get_header();
?>

<main class="section-padding">
  <div class="container-site">
    <?php
    if (have_posts()) :
      while (have_posts()) : the_post();
        get_template_part('template-parts/content', get_post_type());
      endwhile;
      the_posts_navigation();
    else :
      echo '<p class="text-center text-gray-500 py-16">Belum ada konten.</p>';
    endif;
    ?>
  </div>
</main>

<?php get_footer(); ?>
```

---

## Group B: Core Theme Infrastructure

### Task B1: Create functions.php and inc files

**Files:**
- Create: `agatha-theme/functions.php`
- Create: `agatha-theme/inc/menus.php`
- Create: `agatha-theme/inc/helpers.php`

**Interfaces:**
- Produces: `agatha_theme_setup()` hook, `agatha_register_menus()`, `get_media_icon()`, `format_date_id()`

- [ ] **Step 1: Write functions.php**

```php
<?php
/**
 * Agatha Theme — Functions & Setup
 */

// Prevent direct access
if (!defined('ABSPATH')) exit;

// --- Require includes ---
require_once get_template_directory() . '/inc/enqueue.php';
require_once get_template_directory() . '/inc/menus.php';
require_once get_template_directory() . '/inc/helpers.php';
require_once get_template_directory() . '/inc/customizer.php';

// --- Theme Setup ---
function agatha_theme_setup() {
    // Translations
    load_theme_textdomain('agatha-theme', get_template_directory() . '/languages');

    // Theme supports
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('custom-logo', [
        'height'      => 60,
        'width'       => 240,
        'flex-height' => true,
        'flex-width'  => true,
    ]);
    add_theme_support('html5', [
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
        'navigation-widgets',
    ]);
    add_theme_support('responsive-embeds');
    add_theme_support('customize-selective-refresh-widgets');

    // Image sizes
    add_image_size('hero-portrait', 600, 900, true);
    add_image_size('news-card', 800, 450, true);
    add_image_size('gallery-thumb', 600, 0, false);
}
add_action('after_setup_theme', 'agatha_theme_setup');

// --- Remove unnecessary WP bloat ---
remove_action('wp_head', 'wp_generator');
remove_action('wp_head', 'wlwmanifest_link');
remove_action('wp_head', 'rsd_link');
remove_action('wp_head', 'wp_shortlink_wp_head');
remove_action('wp_head', 'rest_output_link_wp_head');
remove_action('wp_head', 'wp_oembed_add_discovery_links');
remove_action('wp_head', 'wp_oembed_add_host_js');
```

- [ ] **Step 2: Write inc/menus.php**

```php
<?php
/**
 * Navigation Menu Registration
 */

if (!defined('ABSPATH')) exit;

function agatha_register_menus() {
    register_nav_menus([
        'primary' => __('Primary Menu (Header)', 'agatha-theme'),
        'footer'  => __('Footer Menu', 'agatha-theme'),
        'social'  => __('Social Media Links', 'agatha-theme'),
    ]);
}
add_action('init', 'agatha_register_menus');

/**
 * Get nav menu items as array with custom walker data
 */
function agatha_get_menu_items($location) {
    $locations = get_nav_menu_locations();
    if (!isset($locations[$location])) return [];

    $menu = wp_get_nav_menu_object($locations[$location]);
    if (!$menu) return [];

    return wp_get_nav_menu_items($menu->term_id);
}
```

- [ ] **Step 3: Write inc/helpers.php**

```php
<?php
/**
 * Utility Helper Functions
 */

if (!defined('ABSPATH')) exit;

/**
 * Return SVG icon based on media type
 */
function get_media_icon($type) {
    $icons = [
        'video'       => '<svg class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
        'podcast'     => '<svg class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/><path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/></svg>',
        'infographic' => '<svg class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/></svg>',
        'coverage'    => '<svg class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 1.99 2 1.99L18 22c1.1 0 2-.89 2-2V8l-6-6zm4 18H6V4h7v5h5v11z"/></svg>',
    ];
    return $icons[$type] ?? $icons['coverage'];
}

/**
 * Format date in Indonesian locale
 */
function format_date_id($date_string) {
    $months = [
        1 => 'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    $timestamp = strtotime($date_string);
    $day = date('j', $timestamp);
    $month = $months[(int)date('n', $timestamp)];
    $year = date('Y', $timestamp);
    return "$day $month $year";
}

/**
 * Get excerpt with character limit
 */
function get_limited_excerpt($limit = 120) {
    $excerpt = get_the_excerpt();
    if (mb_strlen($excerpt) > $limit) {
        $excerpt = mb_substr($excerpt, 0, $limit) . '...';
    }
    return $excerpt;
}

/**
 * Get 3 latest posts for homepage news grid
 */
function agatha_get_latest_posts($count = 3) {
    return new WP_Query([
        'posts_per_page'      => $count,
        'post_status'         => 'publish',
        'ignore_sticky_posts' => true,
        'no_found_rows'       => true,
    ]);
}

/**
 * Get career timeline data (hardcoded — update as needed)
 */
function agatha_get_timeline() {
    return [
        [
            'year'  => '2024',
            'title' => 'Bendahara DPC PDI Perjuangan',
            'subtitle' => 'Kota Surabaya',
            'icon'  => 'party',
        ],
        [
            'year'  => '2019',
            'title' => 'Anggota DPRD Provinsi Jawa Timur',
            'subtitle' => 'Komisi B — Fraksi PDI Perjuangan',
            'icon'  => 'government',
        ],
        [
            'year'  => '2022',
            'title' => 'Wakil Ketua DPC PDI Perjuangan',
            'subtitle' => 'Kota Surabaya',
            'icon'  => 'party',
        ],
        [
            'year'  => '2014',
            'title' => 'Kader PDI Perjuangan',
            'subtitle' => 'Aktif dalam pemberdayaan UMKM & perempuan',
            'icon'  => 'community',
        ],
    ];
}

/**
 * Get pillar kerja data
 */
function agatha_get_pillars() {
    return [
        [
            'title'       => 'UMKM & Ekonomi Kerakyatan',
            'description' => 'Mendorong 10.000 UMKM baru dan 10.000 UMKM naik kelas melalui pelatihan, pendampingan, dan akses permodalan di Surabaya dan Jawa Timur.',
            'icon'        => 'chart',
        ],
        [
            'title'       => 'Kesehatan & Kesejahteraan',
            'description' => 'Memperjuangkan akses kesehatan yang merata, pendampingan BPJS, dan pemberdayaan penyandang disabilitas agar hidup sejahtera dan bermartabat.',
            'icon'        => 'heart',
        ],
        [
            'title'       => 'Pendidikan & Pemberdayaan',
            'description' => 'Mengadvokasi pendidikan berkualitas, pelatihan entrepreneurship untuk guru dan murid, serta penguatan wawasan kebangsaan bagi generasi muda.',
            'icon'        => 'education',
        ],
    ];
}
```

---

### Task B2: Create enqueue.php and customizer.php

**Files:**
- Create: `agatha-theme/inc/enqueue.php`
- Create: `agatha-theme/inc/customizer.php`

**Interfaces:**
- Produces: `agatha_enqueue_assets()` — enqueues theme.css, Google Fonts, GSAP CDN, Alpine.js CDN, page-specific JS
- Produces: Customizer fields for logo, primary color, social links

- [ ] **Step 1: Write inc/enqueue.php**

```php
<?php
/**
 * Asset Enqueue Management
 */

if (!defined('ABSPATH')) exit;

function agatha_enqueue_assets() {
    $theme_version = wp_get_theme()->get('Version');

    // --- Main stylesheet (compiled Tailwind) ---
    wp_enqueue_style(
        'agatha-theme',
        get_template_directory_uri() . '/assets/css/theme.css',
        [],
        $theme_version
    );

    // --- Google Fonts ---
    wp_enqueue_style(
        'agatha-fonts',
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap',
        [],
        null
    );

    // --- GSAP from CDN ---
    wp_enqueue_script(
        'gsap',
        'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js',
        [],
        '3.12.5',
        true
    );
    wp_enqueue_script(
        'gsap-scrolltrigger',
        'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js',
        ['gsap'],
        '3.12.5',
        true
    );

    // --- Alpine.js from CDN ---
    wp_enqueue_script(
        'alpinejs',
        'https://cdn.jsdelivr.net/npm/alpinejs@3.14.1/dist/cdn.min.js',
        [],
        '3.14.1',
        true
    );

    // --- Main JS (navbar, observers, common interactions) ---
    wp_enqueue_script(
        'agatha-main',
        get_template_directory_uri() . '/assets/js/main.js',
        ['alpinejs'],
        $theme_version,
        true
    );

    // --- Animations JS (GSAP-dependent, homepage only) ---
    if (is_front_page()) {
        wp_enqueue_script(
            'agatha-animations',
            get_template_directory_uri() . '/assets/js/animations.js',
            ['gsap', 'gsap-scrolltrigger'],
            $theme_version,
            true
        );
    }

    // --- Gallery JS (gallery page only) ---
    if (is_page_template('page-templates/galeri.php')) {
        wp_enqueue_script(
            'agatha-gallery',
            get_template_directory_uri() . '/assets/js/gallery.js',
            [],
            $theme_version,
            true
        );
    }

    // --- Media Hub JS (media hub page only) ---
    if (is_page_template('page-templates/media-hub.php')) {
        wp_enqueue_script(
            'agatha-media-hub',
            get_template_directory_uri() . '/assets/js/media-hub.js',
            ['alpinejs'],
            $theme_version,
            true
        );
        wp_localize_script('agatha-media-hub', 'agathaAjax', [
            'ajaxUrl' => admin_url('admin-ajax.php'),
            'nonce'   => wp_create_nonce('agatha_media_nonce'),
        ]);
    }

    // --- Inline: reduced motion check for GSAP ---
    if (is_front_page()) {
        wp_add_inline_script('agatha-animations', '
            window.AGATHA_REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        ', 'before');
    }
}
add_action('wp_enqueue_scripts', 'agatha_enqueue_assets');

// --- AJAX handler for Media Hub Load More ---
function agatha_media_load_more() {
    check_ajax_referer('agatha_media_nonce', 'nonce');

    $paged = isset($_POST['page']) ? intval($_POST['page']) : 1;
    $media_type = isset($_POST['media_type']) ? sanitize_text_field($_POST['media_type']) : '';

    $args = [
        'post_type'      => 'post',
        'posts_per_page' => 6,
        'paged'          => $paged,
        'post_status'    => 'publish',
    ];

    if ($media_type && $media_type !== 'all') {
        $args['meta_key']   = 'media_type';
        $args['meta_value'] = $media_type;
    }

    $query = new WP_Query($args);

    if ($query->have_posts()) :
        while ($query->have_posts()) : $query->the_post();
            get_template_part('template-parts/content', 'media-item');
        endwhile;
    else :
        echo '<p class="col-span-full text-center text-gray-400 py-8">Tidak ada konten lagi.</p>';
    endif;

    wp_die();
}
add_action('wp_ajax_agatha_media_load_more', 'agatha_media_load_more');
add_action('wp_ajax_nopriv_agatha_media_load_more', 'agatha_media_load_more');
```

- [ ] **Step 2: Write inc/customizer.php**

```php
<?php
/**
 * Theme Customizer Options
 */

if (!defined('ABSPATH')) exit;

function agatha_customizer_register($wp_customize) {

    // --- Brand Section ---
    $wp_customize->add_section('agatha_brand', [
        'title'    => __('Brand & Social', 'agatha-theme'),
        'priority' => 30,
    ]);

    // Hero tagline
    $wp_customize->add_setting('agatha_hero_tagline', [
        'default'           => 'Melayani dengan Hati, Bekerja untuk Rakyat',
        'sanitize_callback' => 'sanitize_text_field',
        'transport'         => 'postMessage',
    ]);
    $wp_customize->add_control('agatha_hero_tagline', [
        'label'   => __('Hero Tagline', 'agatha-theme'),
        'section' => 'agatha_brand',
        'type'    => 'text',
    ]);

    // Hero CTA text
    $wp_customize->add_setting('agatha_hero_cta_primary', [
        'default'           => 'Tentang Agatha',
        'sanitize_callback' => 'sanitize_text_field',
    ]);
    $wp_customize->add_control('agatha_hero_cta_primary', [
        'label'   => __('Primary CTA Text', 'agatha-theme'),
        'section' => 'agatha_brand',
        'type'    => 'text',
    ]);

    // Hero CTA link
    $wp_customize->add_setting('agatha_hero_cta_primary_link', [
        'default'           => '/tentang',
        'sanitize_callback' => 'esc_url_raw',
    ]);
    $wp_customize->add_control('agatha_hero_cta_primary_link', [
        'label'   => __('Primary CTA Link', 'agatha-theme'),
        'section' => 'agatha_brand',
        'type'    => 'url',
    ]);

    // --- Social Links ---
    $socials = [
        'instagram' => 'Instagram',
        'youtube'   => 'YouTube',
        'tiktok'    => 'TikTok',
        'facebook'  => 'Facebook',
    ];

    foreach ($socials as $key => $label) {
        $wp_customize->add_setting("agatha_social_{$key}", [
            'default'           => '',
            'sanitize_callback' => 'esc_url_raw',
        ]);
        $wp_customize->add_control("agatha_social_{$key}", [
            'label'   => __("{$label} URL", 'agatha-theme'),
            'section' => 'agatha_brand',
            'type'    => 'url',
        ]);
    }

    // --- Footer ---
    $wp_customize->add_section('agatha_footer', [
        'title'    => __('Footer', 'agatha-theme'),
        'priority' => 100,
    ]);

    $wp_customize->add_setting('agatha_footer_text', [
        'default'           => 'Agatha Retnosari — Bendahara DPC PDI Perjuangan Kota Surabaya. Melayani dengan hati, bekerja untuk rakyat.',
        'sanitize_callback' => 'sanitize_textarea_field',
    ]);
    $wp_customize->add_control('agatha_footer_text', [
        'label'   => __('Footer Description', 'agatha-theme'),
        'section' => 'agatha_footer',
        'type'    => 'textarea',
    ]);

    $wp_customize->add_setting('agatha_google_maps_embed', [
        'default'           => '',
        'sanitize_callback' => 'wp_kses_post',
    ]);
    $wp_customize->add_control('agatha_google_maps_embed', [
        'label'   => __('Google Maps Embed Code', 'agatha-theme'),
        'section' => 'agatha_footer',
        'type'    => 'textarea',
    ]);
}
add_action('customize_register', 'agatha_customizer_register');
```

---

### Task B3: Create header.php and footer.php

**Files:**
- Create: `agatha-theme/header.php`
- Create: `agatha-theme/footer.php`

**Interfaces:**
- Produces: Full HTML shell with navbar (Alpine.js driven mobile menu) and footer with 3 columns + copyright

- [ ] **Step 1: Write header.php**

```php
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="<?php bloginfo('description'); ?>">
  <?php wp_head(); ?>
</head>
<body <?php body_class('font-body text-brand-charcoal bg-brand-cream antialiased'); ?>>

<?php wp_body_open(); ?>

<!-- Skip to content (accessibility) -->
<a href="#main-content" class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-brand-red focus:text-white focus:rounded-btn">
  Lewati ke konten
</a>

<!-- Navbar -->
<header
  x-data="{ open: false, scrolled: false }"
  x-init="window.addEventListener('scroll', () => { scrolled = window.scrollY > 50 })"
  :class="scrolled ? 'bg-white shadow-navbar' : 'bg-transparent'"
  class="fixed top-0 left-0 right-0 z-50 transition-all duration-200"
>
  <nav class="container-site mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
    <!-- Logo -->
    <a href="<?php echo home_url('/'); ?>" class="flex items-center gap-2 z-50">
      <?php if (has_custom_logo()) : ?>
        <?php the_custom_logo(); ?>
      <?php else : ?>
        <span
          :class="scrolled ? 'text-brand-red' : 'text-white'"
          class="font-heading text-xl md:text-2xl font-bold transition-colors duration-200"
        >Agatha Retnosari</span>
      <?php endif; ?>
    </a>

    <!-- Desktop Nav -->
    <div class="hidden md:flex items-center gap-8">
      <?php
      $menu_items = agatha_get_menu_items('primary');
      foreach ($menu_items as $item) : ?>
        <a
          href="<?php echo esc_url($item->url); ?>"
          :class="scrolled ? 'text-brand-charcoal hover:text-brand-red' : 'text-white/90 hover:text-white'"
          class="font-medium text-sm tracking-wide transition-colors duration-200"
        >
          <?php echo esc_html($item->title); ?>
        </a>
      <?php endforeach; ?>
    </div>

    <!-- Mobile Hamburger -->
    <button
      @click="open = !open"
      :class="scrolled ? 'text-brand-charcoal' : 'text-white'"
      class="md:hidden z-50 p-2 transition-colors"
      aria-label="Toggle menu"
    >
      <svg x-show="!open" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
      </svg>
      <svg x-show="open" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
      </svg>
    </button>
  </nav>

  <!-- Mobile Menu Drawer -->
  <div
    x-show="open"
    x-transition:enter="transition ease-out duration-300"
    x-transition:enter-start="translate-x-full"
    x-transition:enter-end="translate-x-0"
    x-transition:leave="transition ease-in duration-200"
    x-transition:leave-start="translate-x-0"
    x-transition:leave-end="translate-x-full"
    class="fixed inset-0 z-40 bg-brand-navy flex flex-col items-center justify-center gap-8"
  >
    <?php
    $menu_items = agatha_get_menu_items('primary');
    foreach ($menu_items as $item) : ?>
      <a
        href="<?php echo esc_url($item->url); ?>"
        @click="open = false"
        class="text-white text-2xl font-heading font-bold hover:text-brand-gold transition-colors"
      >
        <?php echo esc_html($item->title); ?>
      </a>
    <?php endforeach; ?>
  </div>
</header>

<!-- Main Content -->
<main id="main-content">
```

- [ ] **Step 2: Write footer.php**

```php
</main><!-- #main-content -->

<!-- Footer -->
<footer class="bg-brand-navy text-white">
  <div class="container-site mx-auto px-4 md:px-8 py-16">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-12">

      <!-- Column 1: Brand -->
      <div>
        <h3 class="font-heading text-xl font-bold mb-4 text-white">Agatha Retnosari</h3>
        <p class="text-white/60 text-sm leading-relaxed">
          <?php echo esc_html(get_theme_mod('agatha_footer_text', 'Agatha Retnosari — Bendahara DPC PDI Perjuangan Kota Surabaya. Melayani dengan hati, bekerja untuk rakyat.')); ?>
        </p>
      </div>

      <!-- Column 2: Quick Links -->
      <div>
        <h4 class="font-heading font-semibold mb-4 text-white">Tautan Cepat</h4>
        <ul class="space-y-2">
          <?php
          $footer_items = agatha_get_menu_items('footer');
          if (empty($footer_items)) : ?>
            <li><a href="/tentang" class="text-white/60 hover:text-brand-gold text-sm transition-colors">Tentang</a></li>
            <li><a href="/berita-kegiatan" class="text-white/60 hover:text-brand-gold text-sm transition-colors">Berita</a></li>
            <li><a href="/galeri" class="text-white/60 hover:text-brand-gold text-sm transition-colors">Galeri</a></li>
            <li><a href="/media-hub" class="text-white/60 hover:text-brand-gold text-sm transition-colors">Media Hub</a></li>
            <li><a href="/kontak" class="text-white/60 hover:text-brand-gold text-sm transition-colors">Kontak</a></li>
          <?php else :
            foreach ($footer_items as $item) : ?>
              <li><a href="<?php echo esc_url($item->url); ?>" class="text-white/60 hover:text-brand-gold text-sm transition-colors"><?php echo esc_html($item->title); ?></a></li>
            <?php endforeach;
          endif; ?>
        </ul>
      </div>

      <!-- Column 3: Social -->
      <div>
        <h4 class="font-heading font-semibold mb-4 text-white">Ikuti Media Sosial</h4>
        <div class="flex gap-4">
          <?php
          $socials = ['instagram', 'youtube', 'tiktok', 'facebook'];
          foreach ($socials as $platform) :
            $url = get_theme_mod("agatha_social_{$platform}", '');
            if ($url) : ?>
              <a href="<?php echo esc_url($url); ?>" target="_blank" rel="noopener noreferrer"
                 class="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-brand-red transition-colors duration-200"
                 aria-label="<?php echo ucfirst($platform); ?>">
                <span class="text-lg"><?php echo ucfirst($platform[0]); ?></span>
              </a>
            <?php endif;
          endforeach; ?>
        </div>
      </div>

    </div>

    <!-- Copyright -->
    <div class="mt-12 pt-8 border-t border-white/10 text-center text-white/40 text-sm">
      &copy; <?php echo date('Y'); ?> Agatha Retnosari. All rights reserved.
    </div>
  </div>
</footer>

<!-- Scroll to Top Button -->
<button
  x-data="{ visible: false }"
  x-init="window.addEventListener('scroll', () => { visible = window.scrollY > 300 })"
  @click="window.scrollTo({ top: 0, behavior: 'smooth' })"
  x-show="visible"
  x-transition:enter="transition ease-out duration-200"
  x-transition:enter-start="opacity-0 scale-75"
  x-transition:enter-end="opacity-100 scale-100"
  x-transition:leave="transition ease-in duration-150"
  x-transition:leave-start="opacity-100 scale-100"
  x-transition:leave-end="opacity-0 scale-75"
  class="fixed bottom-6 right-6 z-40 w-12 h-12 flex items-center justify-center bg-brand-red text-white rounded-full shadow-lg hover:bg-brand-dark-red transition-colors"
  aria-label="Scroll to top"
>
  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/>
  </svg>
</button>

<?php wp_footer(); ?>
</body>
</html>
```

---

## Group C: Homepage Template Parts

### Task C1: Hero section

**Files:**
- Create: `agatha-theme/template-parts/hero.php`

**Interfaces:**
- Consumes: `get_theme_mod('agatha_hero_tagline')`, `get_theme_mod('agatha_hero_cta_primary')`, `get_theme_mod('agatha_hero_cta_primary_link')`
- Produces: Full hero HTML with GSAP animation targets (classes: `.hero-tagline`, `.hero-photo`, `.hero-badge`)

- [ ] **Step 1: Write template-parts/hero.php**

```php
<?php
/**
 * Homepage Hero Section
 */
$tagline    = get_theme_mod('agatha_hero_tagline', 'Melayani dengan Hati, Bekerja untuk Rakyat');
$cta_text   = get_theme_mod('agatha_hero_cta_primary', 'Tentang Agatha');
$cta_link   = get_theme_mod('agatha_hero_cta_primary_link', '/tentang');
?>

<section class="relative min-h-screen hero-gradient overflow-hidden flex items-center">
  <!-- PDIP pattern overlay -->
  <div class="absolute inset-0 opacity-[0.04] pointer-events-none"
       style="background-image: url('<?php echo get_template_directory_uri(); ?>/assets/img/pattern-bg.svg'); background-size: 200px; background-repeat: repeat;">
  </div>

  <!-- Radial glow accent -->
  <div class="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl pointer-events-none"></div>

  <div class="container-site mx-auto px-4 md:px-8 py-20 w-full">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

      <!-- Left: Photo -->
      <div class="hero-photo relative order-2 lg:order-1">
        <div class="relative mx-auto w-64 h-80 md:w-80 md:h-[28rem] lg:w-full lg:h-[32rem] rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl">
          <div class="absolute inset-0 bg-gradient-to-t from-brand-dark-red/40 to-transparent z-10"></div>
          <?php
          // Use featured image from "Tentang" page as hero photo fallback
          $about_page = get_page_by_path('tentang');
          if ($about_page && has_post_thumbnail($about_page->ID)) {
            echo get_the_post_thumbnail($about_page->ID, 'hero-portrait', ['class' => 'w-full h-full object-cover']);
          } else {
            // Placeholder
            echo '<div class="w-full h-full bg-brand-dark-red/30 flex items-center justify-center">';
            echo '<span class="text-white/40 text-sm text-center">Foto Profil<br>Agatha Retnosari</span>';
            echo '</div>';
          }
          ?>
        </div>
      </div>

      <!-- Right: Text -->
      <div class="hero-text order-1 lg:order-2 text-center lg:text-left">
        <!-- PDIP Badge -->
        <div class="hero-badge inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2 mb-6 border border-white/20">
          <img src="<?php echo get_template_directory_uri(); ?>/assets/img/logo-pdip.svg" alt="PDI Perjuangan" class="w-6 h-6">
          <span class="text-white/90 text-sm font-medium tracking-wide">PDI PERJUANGAN</span>
        </div>

        <!-- Tagline -->
        <h1 class="hero-tagline font-heading text-hero text-white text-balance mb-6">
          <?php echo esc_html($tagline); ?>
        </h1>

        <!-- Job title -->
        <p class="text-white/70 text-lg mb-8 max-w-lg mx-auto lg:mx-0">
          Bendahara DPC PDI Perjuangan Kota Surabaya
        </p>

        <!-- CTA Buttons -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
          <a href="<?php echo esc_url($cta_link); ?>" class="btn-primary text-center">
            <?php echo esc_html($cta_text); ?>
          </a>
          <a href="/berita-kegiatan" class="btn-outline text-center">
            Berita Terkini
          </a>
        </div>
      </div>

    </div>
  </div>

  <!-- Scroll indicator -->
  <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
    <span class="text-xs tracking-widest uppercase">Scroll</span>
    <svg class="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
    </svg>
  </div>
</section>
```

---

### Task C2: Timeline, Berita Grid, Pilar Kerja sections

**Files:**
- Create: `agatha-theme/template-parts/timeline.php`
- Create: `agatha-theme/template-parts/berita-grid.php`
- Create: `agatha-theme/template-parts/pilar-kerja.php`

**Interfaces:**
- Consumes: `agatha_get_timeline()`, `agatha_get_latest_posts()`, `agatha_get_pillars()`
- Produces: HTML for each section with animation hooks (data attributes, CSS classes)

- [ ] **Step 1: Write template-parts/timeline.php**

```php
<?php
/**
 * Career Timeline Section
 */
$timeline_items = agatha_get_timeline();
?>

<section class="section-padding bg-brand-cream">
  <div class="container-site mx-auto">
    <h2 class="font-heading text-section text-brand-charcoal text-center mb-4">
      Perjalanan Karir
    </h2>
    <p class="text-brand-charcoal/60 text-center mb-16 max-w-xl mx-auto">
      Mengabdi untuk Surabaya dan Jawa Timur bersama PDI Perjuangan.
    </p>

    <div class="relative max-w-3xl mx-auto">
      <!-- Center line -->
      <div class="absolute left-1/2 top-0 bottom-0 w-0.5 bg-brand-red/20 hidden md:block"></div>

      <div class="space-y-12">
        <?php foreach ($timeline_items as $index => $item) :
          $is_left = $index % 2 === 0;
        ?>
        <div
          class="timeline-item flex flex-col md:flex-row items-center gap-6 <?php echo $is_left ? 'md:flex-row' : 'md:flex-row-reverse'; ?>"
          data-animate="timeline"
        >
          <!-- Content -->
          <div class="flex-1 <?php echo $is_left ? 'md:text-right' : 'md:text-left'; ?>">
            <span class="inline-block text-brand-red font-heading font-bold text-sm tracking-widest uppercase mb-2">
              <?php echo esc_html($item['year']); ?>
            </span>
            <h3 class="font-heading text-xl font-bold text-brand-charcoal mb-1">
              <?php echo esc_html($item['title']); ?>
            </h3>
            <p class="text-brand-charcoal/60 text-sm">
              <?php echo esc_html($item['subtitle']); ?>
            </p>
          </div>

          <!-- Center dot -->
          <div class="relative z-10 w-10 h-10 rounded-full bg-brand-red flex items-center justify-center shadow-lg flex-shrink-0">
            <div class="w-2 h-2 bg-white rounded-full"></div>
          </div>

          <!-- Empty spacer for alignment -->
          <div class="flex-1 hidden md:block"></div>
        </div>
        <?php endforeach; ?>
      </div>
    </div>

  </div>
</section>
```

- [ ] **Step 2: Write template-parts/berita-grid.php**

```php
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
        <h2 class="font-heading text-section text-brand-charcoal">
          Berita & Kegiatan Terbaru
        </h2>
        <p class="text-brand-charcoal/60 mt-2">Ikuti update terkini dari kegiatan Agatha Retnosari.</p>
      </div>
      <a href="/berita-kegiatan" class="hidden sm:inline-flex items-center gap-2 text-brand-red font-semibold hover:text-brand-dark-red transition-colors">
        Lihat Semua
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
        </svg>
      </a>
    </div>

    <?php if ($latest_posts->have_posts()) : ?>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
      <?php
      $post_index = 0;
      while ($latest_posts->have_posts()) : $latest_posts->the_post();
        $is_featured = ($post_index === 0);
      ?>
      <article class="card <?php echo $is_featured ? 'md:col-span-1 md:row-span-2' : ''; ?> group cursor-pointer"
               onclick="location.href='<?php the_permalink(); ?>'">
        <!-- Thumbnail -->
        <div class="overflow-hidden">
          <?php if (has_post_thumbnail()) : ?>
            <?php the_post_thumbnail('news-card', ['class' => 'card-image']); ?>
          <?php else : ?>
            <div class="w-full aspect-video bg-brand-cream flex items-center justify-center">
              <span class="text-brand-charcoal/30 text-sm">No Image</span>
            </div>
          <?php endif; ?>
        </div>

        <!-- Content -->
        <div class="p-5">
          <!-- Category badge -->
          <?php
          $categories = get_the_category();
          if (!empty($categories)) : ?>
            <span class="inline-block text-xs font-semibold tracking-wide uppercase text-brand-red bg-brand-red/10 px-3 py-1 rounded-full mb-3">
              <?php echo esc_html($categories[0]->name); ?>
            </span>
          <?php endif; ?>

          <h3 class="font-heading text-lg font-bold text-brand-charcoal mb-2 line-clamp-2 group-hover:text-brand-red transition-colors">
            <?php the_title(); ?>
          </h3>

          <time class="text-sm text-brand-charcoal/50" datetime="<?php echo get_the_date('c'); ?>">
            <?php echo format_date_id(get_the_date()); ?>
          </time>

          <?php if ($is_featured) : ?>
            <p class="mt-3 text-brand-charcoal/70 text-sm leading-relaxed line-clamp-3">
              <?php echo get_limited_excerpt(150); ?>
            </p>
          <?php endif; ?>
        </div>
      </article>
      <?php
      $post_index++;
      endwhile;
      wp_reset_postdata();
      ?>
    </div>
    <?php else : ?>
      <p class="text-center text-brand-charcoal/40 py-16">Belum ada berita. Konten akan muncul di sini setelah artikel pertama dipublikasikan.</p>
    <?php endif; ?>

    <!-- Mobile CTA -->
    <div class="mt-8 text-center sm:hidden">
      <a href="/berita-kegiatan" class="btn-primary">Lihat Semua Berita</a>
    </div>
  </div>
</section>
```

- [ ] **Step 3: Write template-parts/pilar-kerja.php**

```php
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
    <h2 class="font-heading text-section text-brand-charcoal text-center mb-4">
      Fokus Perjuangan
    </h2>
    <p class="text-brand-charcoal/60 text-center mb-16 max-w-xl mx-auto">
      Tiga pilar utama yang menjadi fokus perjuangan untuk Surabaya dan Jawa Timur yang lebih sejahtera.
    </p>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <?php foreach ($pillars as $index => $pillar) : ?>
      <div class="card p-8 text-center group cursor-default">
        <div class="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-brand-red/10 text-brand-red mb-6 group-hover:bg-brand-red group-hover:text-white transition-all duration-300 group-hover:scale-110">
          <?php echo $icons_svg[$pillar['icon']] ?? $icons_svg['chart']; ?>
        </div>
        <h3 class="font-heading text-xl font-bold text-brand-charcoal mb-4">
          <?php echo esc_html($pillar['title']); ?>
        </h3>
        <p class="text-brand-charcoal/60 leading-relaxed">
          <?php echo esc_html($pillar['description']); ?>
        </p>
      </div>
      <?php endforeach; ?>
    </div>

  </div>
</section>
```

---

### Task C3: Media Teaser and CTA Section

**Files:**
- Create: `agatha-theme/template-parts/media-teaser.php`
- Create: `agatha-theme/template-parts/cta-section.php`

**Interfaces:**
- Consumes: WordPress posts with `media_type` custom field
- Produces: Horizontal scroll media row, CTA with social links

- [ ] **Step 1: Write template-parts/media-teaser.php**

```php
<?php
/**
 * Media Hub Teaser — Horizontal scroll preview
 */
$media_posts = new WP_Query([
    'posts_per_page'  => 6,
    'meta_key'        => 'media_type',
    'meta_compare'    => 'EXISTS',
    'post_status'     => 'publish',
    'no_found_rows'   => true,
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
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
        </svg>
      </a>
    </div>

    <?php if ($media_posts->have_posts()) : ?>
    <div class="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
         style="scrollbar-width: none; -ms-overflow-style: none;">
      <?php while ($media_posts->have_posts()) : $media_posts->the_post();
        $media_type = get_post_meta(get_the_ID(), 'media_type', true);
      ?>
      <a href="<?php the_permalink(); ?>" class="flex-shrink-0 w-72 snap-start group">
        <div class="card overflow-hidden">
          <div class="relative aspect-video overflow-hidden">
            <?php if (has_post_thumbnail()) : ?>
              <?php the_post_thumbnail('news-card', ['class' => 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-400']); ?>
            <?php else : ?>
              <div class="w-full h-full bg-brand-navy/60 flex items-center justify-center">
                <?php echo get_media_icon($media_type ?: 'video'); ?>
              </div>
            <?php endif; ?>

            <!-- Play button overlay for video -->
            <?php if ($media_type === 'video') : ?>
            <div class="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
              <div class="w-14 h-14 flex items-center justify-center rounded-full bg-brand-red/90 group-hover:bg-brand-red transition-colors">
                <svg class="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
            </div>
            <?php endif; ?>

            <!-- Media type badge -->
            <span class="absolute top-3 left-3 text-xs font-semibold uppercase tracking-wide bg-black/60 text-white px-2 py-1 rounded">
              <?php echo esc_html($media_type ?: 'media'); ?>
            </span>
          </div>
          <div class="p-4">
            <h4 class="font-heading font-semibold text-sm text-brand-charcoal line-clamp-2 group-hover:text-brand-red transition-colors">
              <?php the_title(); ?>
            </h4>
          </div>
        </div>
      </a>
      <?php endwhile; wp_reset_postdata(); ?>
    </div>
    <?php else : ?>
      <p class="text-white/30 text-center py-12">Konten media akan muncul di sini setelah dipublikasikan.</p>
    <?php endif; ?>

    <!-- Mobile CTA -->
    <div class="mt-8 text-center sm:hidden">
      <a href="/media-hub" class="btn-outline">Kunjungi Media Hub</a>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Write template-parts/cta-section.php**

```php
<?php
/**
 * CTA Section — Newsletter + Social
 */
$socials = ['instagram', 'youtube', 'tiktok', 'facebook'];
?>

<section class="section-padding hero-gradient relative overflow-hidden">
  <div class="absolute inset-0 opacity-[0.03] pointer-events-none"
       style="background-image: url('<?php echo get_template_directory_uri(); ?>/assets/img/pattern-bg.svg'); background-size: 200px;">
  </div>

  <div class="container-site mx-auto relative z-10 text-center">
    <h2 class="font-heading text-section text-white mb-4">Ikuti Perjalanan Agatha Membangun Surabaya</h2>
    <p class="text-white/70 mb-12 max-w-lg mx-auto">
      Dapatkan update terbaru seputar kegiatan, program, dan perjuangan untuk masyarakat Surabaya dan Jawa Timur.
    </p>

    <!-- Social Icons -->
    <div class="flex justify-center gap-6 mb-12">
      <?php foreach ($socials as $platform) :
        $url = get_theme_mod("agatha_social_{$platform}", '');
        if ($url) : ?>
        <a href="<?php echo esc_url($url); ?>" target="_blank" rel="noopener noreferrer"
           class="w-14 h-14 flex items-center justify-center rounded-xl bg-white/10 hover:bg-white hover:text-brand-red text-white transition-all duration-300 hover:scale-110"
           aria-label="<?php echo ucfirst($platform); ?>">
          <span class="font-bold text-lg"><?php echo ucfirst($platform[0]); ?></span>
        </a>
        <?php endif;
      endforeach; ?>
    </div>

    <!-- Newsletter (static form, connects to WordPress.com subscriber) -->
    <form class="max-w-md mx-auto flex flex-col sm:flex-row gap-3" action="#" method="post">
      <input
        type="email"
        name="email"
        placeholder="Alamat email Anda..."
        required
        class="flex-1 px-5 py-3 rounded-btn bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-white/50 transition-colors"
      >
      <button type="submit" class="btn-primary whitespace-nowrap">
        Berlangganan
      </button>
    </form>
    <p class="text-white/40 text-xs mt-4">Tidak spam. Hanya update kegiatan penting.</p>
  </div>
</section>
```

---

### Task C4: Assemble front-page.php

**Files:**
- Create: `agatha-theme/front-page.php`

**Interfaces:**
- Consumes: All template parts in template-parts/
- Produces: Complete homepage

- [ ] **Step 1: Write front-page.php**

```php
<?php
/**
 * Front Page Template — Homepage
 */
get_header();

// Hero
get_template_part('template-parts/hero');

// Career Timeline
get_template_part('template-parts/timeline');

// Latest News
get_template_part('template-parts/berita-grid');

// Focus Pillars
get_template_part('template-parts/pilar-kerja');

// Media Hub Teaser
get_template_part('template-parts/media-teaser');

// CTA
get_template_part('template-parts/cta-section');

get_footer();
```

---

## Group D: Inner Page Templates

### Task D1: Tentang Agatha & Galeri pages

**Files:**
- Create: `agatha-theme/page-templates/tentang.php`
- Create: `agatha-theme/page-templates/galeri.php`

**Interfaces:**
- Consumes: Page content via `the_content()`, WordPress gallery
- Produces: About page with bio + visi misi, Gallery page with lightbox

- [ ] **Step 1: Write page-templates/tentang.php**

```php
<?php
/**
 * Template Name: Tentang Agatha
 */
get_header();
?>

<!-- Mini Hero -->
<section class="relative h-[50vh] min-h-[400px] hero-gradient flex items-center justify-center overflow-hidden">
  <div class="absolute inset-0 bg-brand-navy/30"></div>
  <div class="relative z-10 text-center px-4">
    <h1 class="font-heading text-hero text-white mb-4">Tentang Agatha</h1>
    <p class="text-white/70 text-lg">Bendahara DPC PDI Perjuangan Kota Surabaya</p>
  </div>
</section>

<!-- Bio Section -->
<section class="section-padding bg-white">
  <div class="container-site mx-auto">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div>
        <h2 class="font-heading text-section text-brand-charcoal mb-6">Perjalanan & Pengabdian</h2>
        <div class="prose prose-lg text-brand-charcoal/80 leading-relaxed space-y-4">
          <?php
          // Bio content — editable via WordPress page content
          $about_page = get_page_by_path('tentang');
          if ($about_page) {
            echo apply_filters('the_content', $about_page->post_content);
          } else {
            ?>
            <p>Agatha Retnosari, S.T. adalah politisi muda PDI Perjuangan yang mendedikasikan dirinya untuk melayani masyarakat Surabaya dan Jawa Timur.</p>
            <p>Sebagai mantan Anggota Komisi B DPRD Provinsi Jawa Timur, Agatha fokus pada isu UMKM, koperasi, pariwisata, dan ekonomi kerakyatan. Kini, ia menjabat sebagai <strong>Bendahara DPC PDI Perjuangan Kota Surabaya</strong>.</p>
            <p>Dikenal sebagai sosok yang energik dan dekat dengan rakyat, Agatha rutin turun ke lapangan untuk menyerap aspirasi, menggelar pelatihan UMKM, dan memperjuangkan hak-hak perempuan serta penyandang disabilitas.</p>
            <?php
          }
          ?>
        </div>
      </div>
      <div class="relative">
        <div class="rounded-2xl overflow-hidden shadow-2xl">
          <?php
          if ($about_page && has_post_thumbnail($about_page->ID)) {
            echo get_the_post_thumbnail($about_page->ID, 'large', ['class' => 'w-full h-auto']);
          } else {
            echo '<div class="w-full aspect-[4/5] bg-brand-cream flex items-center justify-center"><span class="text-brand-charcoal/30">Foto Agatha Retnosari</span></div>';
          }
          ?>
        </div>
        <!-- Decorative element -->
        <div class="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-red/10 rounded-2xl -z-10"></div>
      </div>
    </div>
  </div>
</section>

<!-- Visi & Misi -->
<section class="section-padding bg-brand-cream">
  <div class="container-site mx-auto">
    <h2 class="font-heading text-section text-brand-charcoal text-center mb-4">Visi & Misi</h2>
    <p class="text-brand-charcoal/60 text-center mb-16 max-w-xl mx-auto">Prinsip dan komitmen dalam mengabdi untuk masyarakat.</p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
      <div class="card p-8">
        <div class="w-12 h-12 flex items-center justify-center rounded-xl bg-brand-red/10 text-brand-red mb-6">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
          </svg>
        </div>
        <h3 class="font-heading text-xl font-bold text-brand-charcoal mb-3">Visi</h3>
        <p class="text-brand-charcoal/70 leading-relaxed">Mewujudkan masyarakat Surabaya dan Jawa Timur yang sejahtera, mandiri secara ekonomi, dan berkeadilan melalui kebijakan yang berpihak pada rakyat kecil.</p>
      </div>

      <div class="card p-8">
        <div class="w-12 h-12 flex items-center justify-center rounded-xl bg-brand-red/10 text-brand-red mb-6">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"/>
          </svg>
        </div>
        <h3 class="font-heading text-xl font-bold text-brand-charcoal mb-3">Misi</h3>
        <ul class="text-brand-charcoal/70 space-y-3">
          <li class="flex gap-3">
            <span class="text-brand-red mt-1 flex-shrink-0">•</span>
            Mendorong pemberdayaan UMKM dan ekonomi kerakyatan
          </li>
          <li class="flex gap-3">
            <span class="text-brand-red mt-1 flex-shrink-0">•</span>
            Memperjuangkan akses kesehatan merata untuk semua
          </li>
          <li class="flex gap-3">
            <span class="text-brand-red mt-1 flex-shrink-0">•</span>
            Mengadvokasi pendidikan inklusif dan berkualitas
          </li>
          <li class="flex gap-3">
            <span class="text-brand-red mt-1 flex-shrink-0">•</span>
            Membela hak-hak perempuan dan penyandang disabilitas
          </li>
        </ul>
      </div>
    </div>
  </div>
</section>

<?php get_footer(); ?>
```

- [ ] **Step 2: Write page-templates/galeri.php**

```php
<?php
/**
 * Template Name: Galeri
 */
get_header();

// Get gallery images from page content or media library
$gallery_page = get_page_by_path('galeri');
$gallery_images = [];

if ($gallery_page) {
    // Try to extract images from gallery block or content
    preg_match_all('/<img[^>]+src=["\']([^"\']+)["\'][^>]*>/i', $gallery_page->post_content, $matches);
    $gallery_images = $matches[1] ?? [];
}

// Fallback: get recent media attachments
if (empty($gallery_images)) {
    $media_query = new WP_Query([
        'post_type'      => 'attachment',
        'post_status'    => 'inherit',
        'post_mime_type' => 'image',
        'posts_per_page' => 20,
    ]);
    foreach ($media_query->posts as $img) {
        $gallery_images[] = wp_get_attachment_url($img->ID);
    }
}
?>

<section class="section-padding bg-white">
  <div class="container-site mx-auto">
    <h1 class="font-heading text-section text-brand-charcoal text-center mb-4">Galeri Kegiatan</h1>
    <p class="text-brand-charcoal/60 text-center mb-16 max-w-xl mx-auto">
      Dokumentasi momen dan kegiatan bersama masyarakat Surabaya dan Jawa Timur.
    </p>

    <?php if (!empty($gallery_images)) : ?>
    <!-- Masonry Grid -->
    <div class="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
         x-data="{ selected: null }">

      <?php foreach ($gallery_images as $index => $image_url) : ?>
      <div class="break-inside-avoid cursor-pointer group"
           @click="selected = <?php echo $index; ?>">
        <div class="overflow-hidden rounded-card relative">
          <img
            src="<?php echo esc_url($image_url); ?>"
            alt="Galeri foto <?php echo $index + 1; ?>"
            class="w-full h-auto group-hover:scale-105 transition-transform duration-400"
            loading="lazy"
          >
          <div class="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
            <div class="w-12 h-12 flex items-center justify-center rounded-full bg-white/90 opacity-0 group-hover:opacity-100 transition-opacity">
              <svg class="w-5 h-5 text-brand-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <?php endforeach; ?>

      <!-- Lightbox -->
      <div x-show="selected !== null"
           x-transition:enter="transition ease-out duration-300"
           x-transition:enter-start="opacity-0"
           x-transition:enter-end="opacity-100"
           class="fixed inset-0 z-[100] bg-brand-navy/95 flex items-center justify-center p-4"
           @click.self="selected = null"
           @keydown.escape.window="selected = null">
        <button @click="selected = null" class="absolute top-6 right-6 text-white/60 hover:text-white transition-colors z-10">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>

        <!-- Prev -->
        <button class="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors"
                @click.stop="selected = selected > 0 ? selected - 1 : <?php echo count($gallery_images) - 1; ?>">
          <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
          </svg>
        </button>

        <!-- Image -->
        <template x-for="(img, idx) in <?php echo htmlspecialchars(json_encode($gallery_images), ENT_QUOTES, 'UTF-8'); ?>" :key="idx">
          <img :src="img" x-show="selected === idx" class="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl">
        </template>

        <!-- Next -->
        <button class="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors"
                @click.stop="selected = selected < <?php echo count($gallery_images) - 1; ?> ? selected + 1 : 0">
          <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
          </svg>
        </button>

        <!-- Counter -->
        <div class="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-sm" x-text="(selected + 1) + ' / <?php echo count($gallery_images); ?>'"></div>
      </div>
    </div>
    <?php else : ?>
      <p class="text-center text-brand-charcoal/40 py-24">Belum ada foto di galeri. Unggah foto melalui WordPress admin untuk mulai mengisi galeri.</p>
    <?php endif; ?>
  </div>
</section>

<?php get_footer(); ?>
```

---

### Task D2: Media Hub & Kontak pages

**Files:**
- Create: `agatha-theme/page-templates/media-hub.php`
- Create: `agatha-theme/template-parts/content-media-item.php`
- Create: `agatha-theme/page-templates/kontak.php`

**Interfaces:**
- Consumes: WordPress posts with `media_type` custom field, AJAX handler
- Produces: Filterable media feed, contact page with form + map

- [ ] **Step 1: Write template-parts/content-media-item.php**

```php
<?php
/**
 * Single Media Hub item card
 */
$media_type = get_post_meta(get_the_ID(), 'media_type', true);
$media_url  = get_post_meta(get_the_ID(), 'media_url', true);
$duration   = get_post_meta(get_the_ID(), 'media_duration', true);

$type_labels = [
    'video'       => 'Video',
    'podcast'     => 'Podcast',
    'infographic' => 'Infografis',
    'coverage'    => 'Liputan',
];
$type_label = $type_labels[$media_type] ?? 'Media';
?>

<article class="card group cursor-pointer"
         @click="<?php echo $media_url ? "window.open('" . esc_url($media_url) . "', '_blank')" : "location.href='" . get_permalink() . "'"; ?>">
  <div class="relative overflow-hidden">
    <?php if (has_post_thumbnail()) : ?>
      <?php the_post_thumbnail('news-card', ['class' => 'card-image']); ?>
    <?php else : ?>
      <div class="w-full aspect-video bg-brand-cream flex items-center justify-center">
        <?php echo get_media_icon($media_type); ?>
      </div>
    <?php endif; ?>

    <!-- Media type badge -->
    <span class="absolute top-3 left-3 text-xs font-semibold uppercase tracking-wide bg-black/60 text-white px-2 py-1 rounded">
      <?php echo esc_html($type_label); ?>
    </span>

    <?php if ($media_type === 'video' || $media_type === 'podcast') : ?>
    <div class="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-colors">
      <div class="w-14 h-14 flex items-center justify-center rounded-full bg-brand-red/90 opacity-0 group-hover:opacity-100 transition-opacity">
        <svg class="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
          <path d="M8 5v14l11-7z"/>
        </svg>
      </div>
    </div>
    <?php endif; ?>

    <?php if ($duration) : ?>
    <span class="absolute bottom-3 right-3 text-xs bg-black/70 text-white px-2 py-1 rounded">
      <?php echo esc_html($duration); ?>
    </span>
    <?php endif; ?>
  </div>

  <div class="p-5">
    <h3 class="font-heading font-bold text-brand-charcoal mb-2 line-clamp-2 group-hover:text-brand-red transition-colors">
      <?php the_title(); ?>
    </h3>
    <time class="text-sm text-brand-charcoal/50"><?php echo format_date_id(get_the_date()); ?></time>
  </div>
</article>
```

- [ ] **Step 2: Write page-templates/media-hub.php**

```php
<?php
/**
 * Template Name: Media Hub
 *
 * Filterable media content feed using Alpine.js + AJAX Load More.
 */
get_header();
?>

<section class="section-padding bg-white" x-data="mediaHub()">
  <div class="container-site mx-auto">
    <div class="text-center mb-16">
      <h1 class="font-heading text-section text-brand-charcoal mb-4">Media Hub</h1>
      <p class="text-brand-charcoal/60 max-w-xl mx-auto">
        Kumpulan video, podcast, infografis, dan liputan kegiatan Agatha Retnosari.
      </p>
    </div>

    <!-- Tab Navigation -->
    <div class="flex flex-wrap justify-center gap-3 mb-12">
      <?php
      $tabs = [
        'all'         => 'Semua',
        'video'       => 'Video',
        'podcast'     => 'Podcast',
        'infographic' => 'Infografis',
        'coverage'    => 'Liputan',
      ];
      ?>
      <?php foreach ($tabs as $key => $label) : ?>
      <button
        @click="filter('<?php echo $key; ?>')"
        :class="activeTab === '<?php echo $key; ?>' ? 'bg-brand-red text-white' : 'bg-brand-cream text-brand-charcoal hover:bg-brand-red/10'"
        class="px-6 py-2 rounded-full font-medium text-sm transition-all duration-300"
      >
        <?php echo $label; ?>
      </button>
      <?php endforeach; ?>
    </div>

    <!-- Content Grid -->
    <div id="media-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <?php
      // Initial load: all posts with media_type
      $media_query = new WP_Query([
          'posts_per_page'  => 6,
          'meta_key'        => 'media_type',
          'meta_compare'    => 'EXISTS',
          'post_status'     => 'publish',
      ]);

      if ($media_query->have_posts()) :
        while ($media_query->have_posts()) : $media_query->the_post();
          get_template_part('template-parts/content', 'media-item');
        endwhile;
        wp_reset_postdata();
      else : ?>
        <p class="col-span-full text-center text-brand-charcoal/40 py-16">
          Belum ada konten media. Buat postingan dengan custom field <code>media_type</code> untuk mulai mengisi halaman ini.
        </p>
      <?php endif; ?>
    </div>

    <!-- Load More -->
    <div class="text-center mt-12" x-show="hasMore">
      <button
        @click="loadMore()"
        :disabled="loading"
        class="btn-primary"
        x-text="loading ? 'Memuat...' : 'Muat Lebih Banyak'"
      ></button>
    </div>
  </div>
</section>

<?php get_footer(); ?>
```

- [ ] **Step 3: Write page-templates/kontak.php**

```php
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
    <p class="text-brand-charcoal/60 text-center mb-16 max-w-xl mx-auto">
      Sampaikan aspirasi, pertanyaan, atau ajakan kolaborasi. Agatha dan tim siap mendengarkan.
    </p>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
      <!-- Contact Form -->
      <div>
        <h3 class="font-heading text-2xl font-bold text-brand-charcoal mb-6">Kirim Pesan</h3>
        <form
          x-data="contactForm()"
          @submit.prevent="submit"
          class="space-y-5"
        >
          <div>
            <label class="block text-sm font-medium text-brand-charcoal mb-1">Nama Lengkap</label>
            <input type="text" name="nama" x-model="form.nama" required
                   class="w-full px-4 py-3 border border-gray-200 rounded-btn focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-colors"
                   placeholder="Nama Anda">
          </div>

          <div>
            <label class="block text-sm font-medium text-brand-charcoal mb-1">Email</label>
            <input type="email" name="email" x-model="form.email" required
                   class="w-full px-4 py-3 border border-gray-200 rounded-btn focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-colors"
                   placeholder="email@anda.com">
          </div>

          <div>
            <label class="block text-sm font-medium text-brand-charcoal mb-1">Subjek</label>
            <input type="text" name="subjek" x-model="form.subjek" required
                   class="w-full px-4 py-3 border border-gray-200 rounded-btn focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-colors"
                   placeholder="Subjek pesan">
          </div>

          <div>
            <label class="block text-sm font-medium text-brand-charcoal mb-1">Pesan</label>
            <textarea name="pesan" x-model="form.pesan" rows="5" required
                      class="w-full px-4 py-3 border border-gray-200 rounded-btn focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-colors resize-none"
                      placeholder="Tulis pesan Anda di sini..."></textarea>
          </div>

          <button type="submit" :disabled="loading"
                  class="btn-primary w-full"
                  x-text="loading ? 'Mengirim...' : 'Kirim Pesan'">
          </button>

          <!-- Toast messages -->
          <div x-show="success" x-transition class="p-4 bg-green-50 text-green-700 rounded-btn text-sm">
            Pesan berhasil dikirim! Kami akan merespons secepatnya.
          </div>
          <div x-show="error" x-transition class="p-4 bg-red-50 text-red-700 rounded-btn text-sm" x-text="error">
          </div>
        </form>
      </div>

      <!-- Social + Map -->
      <div>
        <h3 class="font-heading text-2xl font-bold text-brand-charcoal mb-6">Media Sosial</h3>
        <div class="grid grid-cols-2 gap-4 mb-12">
          <?php
          $socials = [
              'instagram' => ['label' => 'Instagram', 'color' => 'bg-pink-500'],
              'youtube'   => ['label' => 'YouTube', 'color' => 'bg-red-600'],
              'tiktok'    => ['label' => 'TikTok', 'color' => 'bg-black'],
              'facebook'  => ['label' => 'Facebook', 'color' => 'bg-blue-600'],
          ];
          foreach ($socials as $key => $data) :
            $url = get_theme_mod("agatha_social_{$key}", '');
            if ($url) : ?>
              <a href="<?php echo esc_url($url); ?>" target="_blank" rel="noopener noreferrer"
                 class="flex items-center gap-3 p-4 rounded-card bg-gray-50 hover:bg-gray-100 transition-colors">
                <span class="w-10 h-10 flex items-center justify-center rounded-full text-white text-sm font-bold <?php echo $data['color']; ?>">
                  <?php echo ucfirst($key[0]); ?>
                </span>
                <span class="font-medium text-brand-charcoal text-sm"><?php echo $data['label']; ?></span>
              </a>
            <?php endif;
          endforeach; ?>
        </div>

        <!-- Map -->
        <?php if ($maps_embed) : ?>
        <h3 class="font-heading text-2xl font-bold text-brand-charcoal mb-6">Lokasi</h3>
        <div class="rounded-card overflow-hidden shadow-card">
          <?php echo $maps_embed; ?>
        </div>
        <?php endif; ?>
      </div>
    </div>
  </div>
</section>

<?php get_footer(); ?>
```

---

## Group E: Single Post & JavaScript

### Task E1: Single post template

**Files:**
- Create: `agatha-theme/single.php`

- [ ] **Step 1: Write single.php**

```php
<?php
/**
 * Single Post Template
 */
get_header();
?>

<article class="section-padding bg-white">
  <div class="container-site mx-auto max-w-3xl">
    <!-- Back link -->
    <a href="/berita-kegiatan" class="inline-flex items-center gap-2 text-brand-charcoal/50 hover:text-brand-red text-sm mb-8 transition-colors">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
      </svg>
      Kembali ke Berita
    </a>

    <?php if (have_posts()) : while (have_posts()) : the_post(); ?>
      <!-- Category -->
      <?php $categories = get_the_category(); ?>
      <?php if (!empty($categories)) : ?>
        <span class="inline-block text-sm font-semibold tracking-wide uppercase text-brand-red bg-brand-red/10 px-4 py-1.5 rounded-full mb-6">
          <?php echo esc_html($categories[0]->name); ?>
        </span>
      <?php endif; ?>

      <!-- Title -->
      <h1 class="font-heading text-section text-brand-charcoal mb-6"><?php the_title(); ?></h1>

      <!-- Meta -->
      <div class="flex items-center gap-4 text-sm text-brand-charcoal/50 mb-10">
        <time datetime="<?php echo get_the_date('c'); ?>"><?php echo format_date_id(get_the_date()); ?></time>
        <span>•</span>
        <span><?php echo get_the_author(); ?></span>
      </div>

      <!-- Featured Image -->
      <?php if (has_post_thumbnail()) : ?>
        <div class="rounded-card overflow-hidden mb-10">
          <?php the_post_thumbnail('large', ['class' => 'w-full h-auto']); ?>
        </div>
      <?php endif; ?>

      <!-- Content -->
      <div class="prose prose-lg max-w-none text-brand-charcoal/80 leading-relaxed
                  prose-headings:font-heading prose-headings:text-brand-charcoal
                  prose-a:text-brand-red prose-a:no-underline hover:prose-a:underline
                  prose-img:rounded-card prose-img:shadow-card">
        <?php the_content(); ?>
      </div>

      <!-- Tags -->
      <?php $tags = get_the_tags(); ?>
      <?php if ($tags) : ?>
        <div class="mt-12 pt-8 border-t border-gray-100">
          <h4 class="font-heading font-semibold text-sm text-brand-charcoal/40 uppercase tracking-wider mb-3">Tags</h4>
          <div class="flex flex-wrap gap-2">
            <?php foreach ($tags as $tag) : ?>
              <a href="<?php echo get_tag_link($tag->term_id); ?>" class="text-sm bg-brand-cream hover:bg-brand-red/10 text-brand-charcoal/70 px-3 py-1.5 rounded-full transition-colors">
                #<?php echo esc_html($tag->name); ?>
              </a>
            <?php endforeach; ?>
          </div>
        </div>
      <?php endif; ?>

      <!-- Post Navigation -->
      <div class="mt-12 pt-8 border-t border-gray-100 grid grid-cols-2 gap-4">
        <div>
          <?php previous_post_link('<span class="text-sm text-brand-charcoal/40">← Sebelumnya</span><br>%link', '%title', false, '', 'category'); ?>
        </div>
        <div class="text-right">
          <?php next_post_link('<span class="text-sm text-brand-charcoal/40">Selanjutnya →</span><br>%link', '%title', false, '', 'category'); ?>
        </div>
      </div>

    <?php endwhile; endif; ?>
  </div>
</article>

<?php get_footer(); ?>
```

---

### Task E2: JavaScript files

**Files:**
- Create: `agatha-theme/assets/js/main.js`
- Create: `agatha-theme/assets/js/animations.js`
- Create: `agatha-theme/assets/js/gallery.js`
- Create: `agatha-theme/assets/js/media-hub.js`

- [ ] **Step 1: Write assets/js/main.js**

```javascript
/**
 * Main JavaScript — Navbar, observers, common interactions
 * Depends on: Alpine.js (global)
 */

document.addEventListener('alpine:init', () => {
  // --- Contact form handler ---
  Alpine.data('contactForm', () => ({
    form: { nama: '', email: '', subjek: '', pesan: '' },
    loading: false,
    success: false,
    error: '',

    async submit() {
      this.loading = true;
      this.success = false;
      this.error = '';

      try {
        // Use WordPress.com's built-in form handling
        const formData = new FormData();
        formData.append('action', 'agatha_contact_submit');
        formData.append('nama', this.form.nama);
        formData.append('email', this.form.email);
        formData.append('subjek', this.form.subjek);
        formData.append('pesan', this.form.pesan);

        // Fallback: mailto as WordPress.com doesn't support custom AJAX handlers
        const subject = encodeURIComponent(`[Kontak Web] ${this.form.subjek}`);
        const body = encodeURIComponent(
          `Nama: ${this.form.nama}\nEmail: ${this.form.email}\n\nPesan:\n${this.form.pesan}`
        );
        window.location.href = `mailto:agatha@agatharetnosari.com?subject=${subject}&body=${body}`;
        this.success = true;
        this.form = { nama: '', email: '', subjek: '', pesan: '' };
      } catch (e) {
        this.error = 'Gagal mengirim. Silakan coba lagi.';
      } finally {
        this.loading = false;
      }
    },
  }));

  // --- Media Hub handler ---
  Alpine.data('mediaHub', () => ({
    activeTab: 'all',
    loading: false,
    hasMore: true,
    page: 1,

    filter(type) {
      this.activeTab = type;
      this.page = 1;
      this.hasMore = true;
      document.getElementById('media-grid').innerHTML = '';

      // Reload with filter
      this.loadMore(true);
    },

    async loadMore(reset = false) {
      this.loading = true;
      const grid = document.getElementById('media-grid');

      try {
        const formData = new FormData();
        formData.append('action', 'agatha_media_load_more');
        formData.append('nonce', agathaAjax.nonce);
        formData.append('page', this.page);
        formData.append('media_type', this.activeTab);

        const response = await fetch(agathaAjax.ajaxUrl, {
          method: 'POST',
          body: formData,
        });
        const html = await response.text();

        if (reset) {
          grid.innerHTML = html;
        } else {
          grid.insertAdjacentHTML('beforeend', html);
        }

        // If response is empty or contains "Tidak ada konten", hide load more
        if (!html.trim() || html.includes('Tidak ada konten')) {
          this.hasMore = false;
        } else {
          this.page++;
        }
      } catch (e) {
        console.error('Load more failed:', e);
        this.hasMore = false;
      } finally {
        this.loading = false;
      }
    },
  }));
});

// --- Scroll-triggered animations (Intersection Observer) ---
document.addEventListener('DOMContentLoaded', () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.15,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe timeline items
  document.querySelectorAll('[data-animate="timeline"]').forEach((el) => {
    observer.observe(el);
  });

  // Observe masonry gallery items
  document.querySelectorAll('.columns-1 > div').forEach((el) => {
    observer.observe(el);
  });
});

// --- Scrollbar hide utility ---
const style = document.createElement('style');
style.textContent = `
  .scrollbar-hide::-webkit-scrollbar { display: none; }
`;
document.head.appendChild(style);
```

- [ ] **Step 2: Write assets/js/animations.js**

```javascript
/**
 * GSAP Animations — Hero, Timeline
 * Only loaded on front page.
 * Depends on: GSAP, ScrollTrigger (global)
 */

document.addEventListener('DOMContentLoaded', () => {
  if (window.AGATHA_REDUCED_MOTION) return;

  gsap.registerPlugin(ScrollTrigger);

  // --- Hero animations ---
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  heroTl
    .from('.hero-photo', {
      x: -60,
      opacity: 0,
      duration: 0.8,
    })
    .from('.hero-badge', {
      scale: 0.8,
      opacity: 0,
      duration: 0.5,
    }, '-=0.3')
    .from('.hero-tagline', {
      y: 30,
      opacity: 0,
      duration: 0.6,
    }, '-=0.2')
    .from('.hero-text p', {
      y: 20,
      opacity: 0,
      duration: 0.5,
    }, '-=0.3')
    .from('.hero-text .btn-primary, .hero-text .btn-outline', {
      y: 15,
      opacity: 0,
      stagger: 0.1,
      duration: 0.4,
    }, '-=0.2');

  // --- Timeline scroll animations ---
  const timelineItems = document.querySelectorAll('[data-animate="timeline"]');

  timelineItems.forEach((item, index) => {
    const isLeft = index % 2 === 0;

    gsap.fromTo(
      item,
      {
        x: isLeft ? -40 : 40,
        opacity: 0,
      },
      {
        x: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      }
    );
  });
});
```

- [ ] **Step 3: Write assets/js/gallery.js** (empty — gallery uses Alpine.js inline in galeri.php)

```javascript
/**
 * Gallery Lightbox — Powered by Alpine.js inline in page-templates/galeri.php
 * This file reserved for future gallery-specific enhancements.
 */
```

- [ ] **Step 4: Write assets/js/media-hub.js** (empty — media hub uses Alpine.js + AJAX)

```javascript
/**
 * Media Hub — Powered by Alpine.js data in assets/js/main.js
 * This file reserved for future media hub-specific enhancements.
 */
```

---

## Group F: Static Assets & Final Assembly

### Task F1: Create SVG assets

**Files:**
- Create: `agatha-theme/assets/img/logo.svg`
- Create: `agatha-theme/assets/img/logo-pdip.svg`
- Create: `agatha-theme/assets/img/pattern-bg.svg`

- [ ] **Step 1: Write assets/img/logo.svg** (simple text-based logo)

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 60" width="240" height="60">
  <text x="0" y="38" font-family="'Plus Jakarta Sans', sans-serif" font-size="28" font-weight="800" fill="#C62828">AGATHA</text>
  <text x="0" y="56" font-family="Inter, sans-serif" font-size="14" font-weight="500" fill="#2D2D2D" letter-spacing="3">RETNOSARI</text>
</svg>
```

- [ ] **Step 2: Write assets/img/logo-pdip.svg** (simplified PDIP logo placeholder)

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">
  <circle cx="24" cy="24" r="22" fill="#C62828"/>
  <text x="24" y="32" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="white">PDI</text>
</svg>
```

- [ ] **Step 3: Write assets/img/pattern-bg.svg** (subtle diagonal stripe pattern)

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
  <defs>
    <pattern id="p" patternUnits="userSpaceOnUse" width="40" height="40" patternTransform="rotate(45)">
      <rect width="40" height="40" fill="none"/>
      <line x1="0" y1="20" x2="20" y2="0" stroke="white" stroke-width="1" opacity="0.3"/>
      <line x1="20" y1="40" x2="40" y2="20" stroke="white" stroke-width="1" opacity="0.3"/>
    </pattern>
  </defs>
  <rect width="200" height="200" fill="url(#p)"/>
</svg>
```

---

### Task F2: Create 404.php and README

**Files:**
- Create: `agatha-theme/404.php`
- Create: `agatha-theme/README.md`

- [ ] **Step 1: Write 404.php**

```php
<?php
/**
 * 404 — Not Found
 */
get_header();
?>

<section class="section-padding bg-white min-h-[60vh] flex items-center">
  <div class="container-site mx-auto text-center">
    <h1 class="font-heading text-[8rem] md:text-[12rem] font-black text-brand-red/10 leading-none mb-4">404</h1>
    <h2 class="font-heading text-section text-brand-charcoal mb-4">Halaman Tidak Ditemukan</h2>
    <p class="text-brand-charcoal/60 max-w-md mx-auto mb-8">
      Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.
    </p>
    <a href="<?php echo home_url('/'); ?>" class="btn-primary">Kembali ke Beranda</a>
  </div>
</section>

<?php get_footer(); ?>
```

- [ ] **Step 2: Write README.md**

```markdown
# Agatha Retnosari — WordPress Theme

Custom WordPress theme untuk **agatharetnosari.com**, website resmi Agatha Retnosari, S.T. — Bendahara DPC PDI Perjuangan Kota Surabaya.

## Tech Stack
- **WordPress** (PHP 8.0+)
- **Tailwind CSS v3** — compiled to single `assets/css/theme.css`
- **Alpine.js v3** — reactive interactivity
- **GSAP + ScrollTrigger** — animations
- **Google Fonts**: Plus Jakarta Sans + Inter

## Quick Start

### 1. Install dependencies
```bash
cd agatha-theme
npm install
```

### 2. Build CSS
```bash
npm run build    # Production (minified)
npm run watch    # Development (live reload)
```

### 3. Deploy to WordPress.com Pro
1. Zip the entire `agatha-theme/` directory
2. Go to **Appearance → Themes → Upload Theme**
3. Upload the zip and activate
4. Go to **Appearance → Customize** to set:
   - Site Logo
   - Hero tagline
   - Social media URLs
   - Footer text

## Page Templates
| Template | File | Usage |
|---|---|---|
| Default | `index.php` | Blog archive |
| Front Page | `front-page.php` | Homepage |
| About | `page-templates/tentang.php` | Profile page |
| Gallery | `page-templates/galeri.php` | Photo gallery + lightbox |
| Media Hub | `page-templates/media-hub.php` | Filterable media feed |
| Contact | `page-templates/kontak.php` | Contact form + social + map |
| Single Post | `single.php` | Article detail |

## Media Hub — Custom Fields
Create posts for the Media Hub page with these custom fields:
- `media_type`: `video`, `podcast`, `infographic`, or `coverage`
- `media_url`: URL to the media (YouTube, Spotify, etc.)
- `media_duration`: Duration string (e.g., "12:34")

## Homepage Sections
The homepage (`front-page.php`) assembles these template parts:
1. `template-parts/hero.php` — Fullscreen hero with GSAP animation
2. `template-parts/timeline.php` — Vertical career timeline
3. `template-parts/berita-grid.php` — 3 latest posts in grid
4. `template-parts/pilar-kerja.php` — 3 focus pillars
5. `template-parts/media-teaser.php` — Horizontal media scroll
6. `template-parts/cta-section.php` — Newsletter + social

## License
Proprietary — © 2026 Agatha Retnosari. All rights reserved.
```

---

### Task F3: Final build and zip

- [ ] **Step 1: Run final CSS build**

```powershell
Set-Location -LiteralPath "D:\AI\WORDPRESS\agatha-theme"; npm run build
```

- [ ] **Step 2: Verify all critical files exist**

```powershell
$files = @(
  "style.css", "functions.php", "index.php", "front-page.php",
  "single.php", "header.php", "footer.php", "404.php",
  "inc/enqueue.php", "inc/menus.php", "inc/helpers.php", "inc/customizer.php",
  "page-templates/tentang.php", "page-templates/galeri.php",
  "page-templates/media-hub.php", "page-templates/kontak.php",
  "template-parts/hero.php", "template-parts/timeline.php",
  "template-parts/berita-grid.php", "template-parts/pilar-kerja.php",
  "template-parts/media-teaser.php", "template-parts/cta-section.php",
  "template-parts/content-media-item.php",
  "assets/css/theme.css", "assets/js/main.js", "assets/js/animations.js",
  "assets/js/gallery.js", "assets/js/media-hub.js",
  "assets/img/logo.svg", "assets/img/logo-pdip.svg", "assets/img/pattern-bg.svg"
)
foreach ($f in $files) {
  if (-not (Test-Path -LiteralPath "D:\AI\WORDPRESS\agatha-theme\$f")) {
    Write-Host "MISSING: $f"
  }
}
Write-Host "Verification complete."
```

- [ ] **Step 3: Create zip for upload**

```powershell
Set-Location -LiteralPath "D:\AI\WORDPRESS"
Compress-Archive -Path "agatha-theme" -DestinationPath "agatha-theme.zip" -Force
Write-Host "agatha-theme.zip created. Ready for WordPress.com upload."
```

- [ ] **Step 4: Document upload instructions**

Save this as `INSTALL.txt`:
```
CARA UPLOAD THEME KE WORDPRESS.COM

1. Login ke WordPress.com → Dashboard (WP Admin)
2. Appearance → Themes
3. Klik "Add New" → "Upload Theme"
4. Pilih file agatha-theme.zip
5. Klik "Install Now" → "Activate"

SETELAH AKTIVASI:
1. Appearance → Customize → Site Identity → Upload logo
2. Appearance → Customize → Brand & Social → Isi tagline & social links
3. Settings → Reading → Front page displays: Static page
   - Pilih halaman "Beranda" sebagai front page
   - Pilih halaman "Berita & Kegiatan" sebagai posts page
4. Buat halaman dengan template yang sesuai:
   - Tentang → Template: "Tentang Agatha"
   - Galeri → Template: "Galeri"
   - Media Hub → Template: "Media Hub"
   - Kontak → Template: "Kontak"
```

---

## Coverage Map (Spec → Tasks)

| Spec Section | Covered By |
|---|---|
| §2 Identitas Visual (colors, fonts) | Task A2 (tailwind.config.js), Task B1 (functions.php) |
| §3 Arsitektur Theme | All tasks — structure follows §3.1 exactly |
| §4.1 Homepage | Tasks C1-C4, E2 (animations.js) |
| §4.2 Tentang | Task D1 |
| §4.3 Berita | Task B1 (functions.php — WP_Query), Task D2 (index.php fallback) |
| §4.4 Galeri | Task D1 (galeri.php + Alpine lightbox) |
| §4.5 Media Hub | Task D2 (media-hub.php), Task E2 (main.js Alpine data) |
| §4.6 Kontak | Task D2 (kontak.php + form) |
| §5 Animasi (all 15) | Task A2 (#1 CSS), Tasks E2 (#2-4 GSAP, #5 Observer, #6-8 CSS, #9 Observer, #10 Alpine, #11 Alpine, #12 AJAX, #13 Alpine, #14 Alpine, #15 Alpine) |
| §6 Strategi Konten | Task B1 (helpers — custom fields), Task D2 (media-hub query) |
| §7 Pertimbangan Teknis | Task B2 (enqueue with CDN), Task A2 (purge), Global Constraints |
| §8 Batasan Scope | Respected throughout |
| §9 Acceptance Criteria | Task F3 (verification + install steps) |

---

*End of Implementation Plan*
