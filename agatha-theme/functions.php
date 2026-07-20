<?php
/**
 * Agatha Theme — Functions & Setup
 */
if (!defined('ABSPATH')) exit;

require_once get_template_directory() . '/inc/enqueue.php';
require_once get_template_directory() . '/inc/menus.php';
require_once get_template_directory() . '/inc/helpers.php';
require_once get_template_directory() . '/inc/customizer.php';

function agatha_theme_setup() {
    load_theme_textdomain('agatha-theme', get_template_directory() . '/languages');

    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('custom-logo', [
        'height'      => 60,
        'width'       => 240,
        'flex-height' => true,
        'flex-width'  => true,
    ]);
    add_theme_support('html5', [
        'search-form', 'comment-form', 'comment-list', 'gallery',
        'caption', 'style', 'script', 'navigation-widgets',
    ]);
    add_theme_support('responsive-embeds');
    add_theme_support('customize-selective-refresh-widgets');

    add_image_size('hero-portrait', 600, 900, true);
    add_image_size('news-card', 800, 450, true);
    add_image_size('gallery-thumb', 600, 0, false);
}
add_action('after_setup_theme', 'agatha_theme_setup');

remove_action('wp_head', 'wp_generator');
remove_action('wp_head', 'wlwmanifest_link');
remove_action('wp_head', 'rsd_link');
remove_action('wp_head', 'wp_shortlink_wp_head');
remove_action('wp_head', 'rest_output_link_wp_head');
