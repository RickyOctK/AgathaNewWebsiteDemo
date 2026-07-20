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

function agatha_get_menu_items($location) {
    $locations = get_nav_menu_locations();
    if (!isset($locations[$location])) return [];
    $menu = wp_get_nav_menu_object($locations[$location]);
    if (!$menu) return [];
    return wp_get_nav_menu_items($menu->term_id) ?: [];
}
