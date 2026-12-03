<?php
/**
 * Scalora Theme Functions and Definitions
 */

if (!defined('ABSPATH')) {
    exit;
}

define('SCALORA_VERSION', '1.0.0');

require_once get_template_directory() . '/inc/seo.php';
require_once get_template_directory() . '/inc/cpt.php';
require_once get_template_directory() . '/inc/customizer.php';

/**
 * Core Theme Setup
 */
add_action('after_setup_theme', function () {
    load_theme_textdomain('scalora', get_template_directory() . '/languages');

    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('automatic-feed-links');
    add_theme_support('customize-selective-refresh-widgets');
    add_theme_support('responsive-embeds');
    add_theme_support('align-wide');
    add_theme_support('html5', [
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
    ]);
    add_theme_support('custom-logo', [
        'height'      => 120,
        'width'       => 500,
        'flex-height' => true,
        'flex-width'  => true,
    ]);

    register_nav_menus([
        'primary' => __('Primary Header Menu', 'scalora'),
        'footer'  => __('Footer Menu', 'scalora'),
    ]);
});

/**
 * Enqueue Google Fonts, Stylesheets, and Scripts
 */
add_action('wp_enqueue_scripts', function () {
    wp_enqueue_style(
        'scalora-fonts',
        'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap',
        [],
        null
    );
    wp_enqueue_style(
        'scalora-main',
        get_template_directory_uri() . '/assets/css/main.css',
        ['scalora-fonts'],
        SCALORA_VERSION
    );
    wp_enqueue_script(
        'scalora-main',
        get_template_directory_uri() . '/assets/js/main.js',
        [],
        SCALORA_VERSION,
        true
    );
});

/**
 * Output Favicons automatically (respects WordPress Customizer Site Icon if set,
 * otherwise uses bundled geometric dot-sphere Scalora favicons).
 */
add_action('wp_head', function () {
    if (function_exists('has_site_icon') && has_site_icon()) {
        return;
    }
    $fav = get_template_directory_uri() . '/assets/favicon';
    ?>
    <link rel="icon" type="image/svg+xml" href="<?php echo esc_url($fav . '/favicon.svg'); ?>">
    <link rel="icon" type="image/png" sizes="32x32" href="<?php echo esc_url($fav . '/favicon-32x32.png'); ?>">
    <link rel="icon" type="image/png" sizes="16x16" href="<?php echo esc_url($fav . '/favicon-16x16.png'); ?>">
    <link rel="shortcut icon" href="<?php echo esc_url($fav . '/favicon.ico'); ?>">
    <link rel="apple-touch-icon" sizes="180x180" href="<?php echo esc_url($fav . '/apple-touch-icon.png'); ?>">
    <link rel="manifest" href="<?php echo esc_url($fav . '/site.webmanifest'); ?>">
    <meta name="theme-color" content="#0B0A0F">
    <?php
}, 1);

/**
 * AJAX Handler for Free Digital Audit Form (stores lead in CMS + emails admin).
 */
function scalora_handle_audit_submit() {
    if (!isset($_POST['scalora_nonce']) || !wp_verify_nonce($_POST['scalora_nonce'], 'scalora_audit_action')) {
        wp_send_json_error(['message' => __('Security check failed. Please refresh and try again.', 'scalora')], 403);
    }

    $name     = isset($_POST['name']) ? sanitize_text_field(wp_unslash($_POST['name'])) : '';
    $business = isset($_POST['business']) ? sanitize_text_field(wp_unslash($_POST['business'])) : '';
    $email    = isset($_POST['email']) ? sanitize_email(wp_unslash($_POST['email'])) : '';
    $message  = isset($_POST['message']) ? sanitize_textarea_field(wp_unslash($_POST['message'])) : '';

    if (empty($name)) {
        wp_send_json_error(['message' => __('Please enter your name.', 'scalora')], 400);
    }

    $lead_id = wp_insert_post([
        'post_type'    => 'scalora_lead',
        'post_title'   => $name . ($business ? ' — ' . $business : ''),
        'post_content' => sprintf("Name: %s\nBusiness & City: %s\nEmail: %s\n\nGoals:\n%s", $name, $business, $email, $message),
        'post_status'  => 'publish',
    ]);

    $to = get_theme_mod('scalora_contact_email', get_option('admin_email'));
    if (is_email($to)) {
        $subject = sprintf('[Scalora Audit] New request from %s', $name);
        $body    = "Name: {$name}\nBusiness: {$business}\nEmail: {$email}\n\n{$message}";
        wp_mail($to, $subject, $body);
    }

    wp_send_json_success([
        'lead_id' => $lead_id,
        'message' => __('Audit request received! Our team will review your digital presence and reply shortly.', 'scalora'),
    ]);
}
add_action('wp_ajax_scalora_audit', 'scalora_handle_audit_submit');
add_action('wp_ajax_nopriv_scalora_audit', 'scalora_handle_audit_submit');

/**
 * Helper: render default navigation links when no WP menu is assigned yet.
 */
function scalora_fallback_menu($mobile = false) {
    $home = home_url('/');
    $blog_id = get_option('page_for_posts');
    $blog_url = $blog_id ? get_permalink($blog_id) : home_url('/#new');
    $items = [
        ['Services', $home . '#services'],
        ['How it works', $home . '#how'],
        ['Your score', $home . '#score'],
        ['Insights', $blog_url],
        ['Contact', $home . '#contact'],
    ];
    foreach ($items as $item) {
        if ($mobile) {
            echo '<a href="' . esc_url($item[1]) . '"><span>' . esc_html($item[0]) . '</span><span aria-hidden="true">→</span></a>';
        } else {
            echo '<a href="' . esc_url($item[1]) . '">' . esc_html($item[0]) . '</a>';
        }
    }
}
