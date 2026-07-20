<?php
/**
 * Asset Enqueue Management
 */
if (!defined('ABSPATH')) exit;

function agatha_enqueue_assets() {
    $ver = wp_get_theme()->get('Version');

    wp_enqueue_style('agatha-theme', get_template_directory_uri() . '/assets/css/theme.css', [], $ver);
    wp_enqueue_style('agatha-fonts', 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap', [], null);

    wp_enqueue_script('gsap', 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js', [], '3.12.5', true);
    wp_enqueue_script('gsap-scrolltrigger', 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js', ['gsap'], '3.12.5', true);
    wp_enqueue_script('alpinejs', 'https://cdn.jsdelivr.net/npm/alpinejs@3.14.1/dist/cdn.min.js', [], '3.14.1', true);
    wp_enqueue_script('agatha-main', get_template_directory_uri() . '/assets/js/main.js', ['alpinejs'], $ver, true);

    if (is_front_page()) {
        wp_enqueue_script('agatha-animations', get_template_directory_uri() . '/assets/js/animations.js', ['gsap', 'gsap-scrolltrigger'], $ver, true);
        wp_add_inline_script('agatha-animations', 'window.AGATHA_REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;', 'before');
    }

    if (is_page_template('page-templates/galeri.php')) {
        wp_enqueue_script('agatha-gallery', get_template_directory_uri() . '/assets/js/gallery.js', [], $ver, true);
    }

    if (is_page_template('page-templates/media-hub.php')) {
        wp_enqueue_script('agatha-media-hub', get_template_directory_uri() . '/assets/js/media-hub.js', ['alpinejs'], $ver, true);
        wp_localize_script('agatha-media-hub', 'agathaAjax', [
            'ajaxUrl' => admin_url('admin-ajax.php'),
            'nonce'   => wp_create_nonce('agatha_media_nonce'),
        ]);
    }
}
add_action('wp_enqueue_scripts', 'agatha_enqueue_assets');

function agatha_media_load_more() {
    check_ajax_referer('agatha_media_nonce', 'nonce');
    $paged = isset($_POST['page']) ? intval($_POST['page']) : 1;
    $media_type = isset($_POST['media_type']) ? sanitize_text_field($_POST['media_type']) : '';
    $args = ['post_type' => 'post', 'posts_per_page' => 6, 'paged' => $paged, 'post_status' => 'publish'];
    if ($media_type && $media_type !== 'all') {
        $args['meta_key'] = 'media_type';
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
