<?php
/**
 * Utility Helper Functions
 */
if (!defined('ABSPATH')) exit;

function get_media_icon($type) {
    $icons = [
        'video'       => '<svg class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
        'podcast'     => '<svg class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/><path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/></svg>',
        'infographic' => '<svg class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/></svg>',
        'coverage'    => '<svg class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 1.99 2 1.99L18 22c1.1 0 2-.89 2-2V8l-6-6zm4 18H6V4h7v5h5v11z"/></svg>',
    ];
    return $icons[$type] ?? $icons['coverage'];
}

function format_date_id($date_string) {
    $months = [1 => 'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    $ts = strtotime($date_string);
    return date('j', $ts) . ' ' . $months[(int)date('n', $ts)] . ' ' . date('Y', $ts);
}

function get_limited_excerpt($limit = 120) {
    $excerpt = get_the_excerpt();
    return mb_strlen($excerpt) > $limit ? mb_substr($excerpt, 0, $limit) . '...' : $excerpt;
}

function agatha_get_latest_posts($count = 3) {
    return new WP_Query([
        'posts_per_page'      => $count,
        'post_status'         => 'publish',
        'ignore_sticky_posts' => true,
        'no_found_rows'       => true,
    ]);
}

function agatha_get_timeline() {
    return [
        ['year' => '2024', 'title' => 'Bendahara DPC PDI Perjuangan', 'subtitle' => 'Kota Surabaya', 'icon' => 'party'],
        ['year' => '2019', 'title' => 'Anggota DPRD Provinsi Jawa Timur', 'subtitle' => 'Komisi B — Fraksi PDI Perjuangan', 'icon' => 'government'],
        ['year' => '2022', 'title' => 'Wakil Ketua DPC PDI Perjuangan', 'subtitle' => 'Kota Surabaya', 'icon' => 'party'],
        ['year' => '2014', 'title' => 'Kader PDI Perjuangan', 'subtitle' => 'Aktif dalam pemberdayaan UMKM & perempuan', 'icon' => 'community'],
    ];
}

function agatha_get_pillars() {
    return [
        ['title' => 'UMKM & Ekonomi Kerakyatan', 'description' => 'Mendorong 10.000 UMKM baru dan 10.000 UMKM naik kelas melalui pelatihan, pendampingan, dan akses permodalan di Surabaya dan Jawa Timur.', 'icon' => 'chart'],
        ['title' => 'Kesehatan & Kesejahteraan', 'description' => 'Memperjuangkan akses kesehatan yang merata, pendampingan BPJS, dan pemberdayaan penyandang disabilitas agar hidup sejahtera dan bermartabat.', 'icon' => 'heart'],
        ['title' => 'Pendidikan & Pemberdayaan', 'description' => 'Mengadvokasi pendidikan berkualitas, pelatihan entrepreneurship untuk guru dan murid, serta penguatan wawasan kebangsaan bagi generasi muda.', 'icon' => 'education'],
    ];
}
