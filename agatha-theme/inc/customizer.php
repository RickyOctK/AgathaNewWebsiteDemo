<?php
/**
 * Theme Customizer Options
 */
if (!defined('ABSPATH')) exit;

function agatha_customizer_register($wp_customize) {
    $wp_customize->add_section('agatha_brand', ['title' => __('Brand & Social', 'agatha-theme'), 'priority' => 30]);

    $wp_customize->add_setting('agatha_hero_tagline', ['default' => 'Melayani dengan Hati, Bekerja untuk Rakyat', 'sanitize_callback' => 'sanitize_text_field']);
    $wp_customize->add_control('agatha_hero_tagline', ['label' => __('Hero Tagline', 'agatha-theme'), 'section' => 'agatha_brand', 'type' => 'text']);

    $wp_customize->add_setting('agatha_hero_cta_primary', ['default' => 'Tentang Agatha', 'sanitize_callback' => 'sanitize_text_field']);
    $wp_customize->add_control('agatha_hero_cta_primary', ['label' => __('Primary CTA Text', 'agatha-theme'), 'section' => 'agatha_brand', 'type' => 'text']);

    $wp_customize->add_setting('agatha_hero_cta_primary_link', ['default' => '/tentang', 'sanitize_callback' => 'esc_url_raw']);
    $wp_customize->add_control('agatha_hero_cta_primary_link', ['label' => __('Primary CTA Link', 'agatha-theme'), 'section' => 'agatha_brand', 'type' => 'url']);

    foreach (['instagram' => 'Instagram', 'youtube' => 'YouTube', 'tiktok' => 'TikTok', 'facebook' => 'Facebook'] as $key => $label) {
        $wp_customize->add_setting("agatha_social_{$key}", ['default' => '', 'sanitize_callback' => 'esc_url_raw']);
        $wp_customize->add_control("agatha_social_{$key}", ['label' => __("{$label} URL", 'agatha-theme'), 'section' => 'agatha_brand', 'type' => 'url']);
    }

    $wp_customize->add_section('agatha_footer', ['title' => __('Footer', 'agatha-theme'), 'priority' => 100]);
    $wp_customize->add_setting('agatha_footer_text', ['default' => 'Agatha Retnosari — Bendahara DPC PDI Perjuangan Kota Surabaya. Melayani dengan hati, bekerja untuk rakyat.', 'sanitize_callback' => 'sanitize_textarea_field']);
    $wp_customize->add_control('agatha_footer_text', ['label' => __('Footer Description', 'agatha-theme'), 'section' => 'agatha_footer', 'type' => 'textarea']);
    $wp_customize->add_setting('agatha_google_maps_embed', ['default' => '', 'sanitize_callback' => 'wp_kses_post']);
    $wp_customize->add_control('agatha_google_maps_embed', ['label' => __('Google Maps Embed Code', 'agatha-theme'), 'section' => 'agatha_footer', 'type' => 'textarea']);
}
add_action('customize_register', 'agatha_customizer_register');
