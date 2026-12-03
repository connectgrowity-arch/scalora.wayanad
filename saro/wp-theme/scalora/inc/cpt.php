<?php
/**
 * Custom Post Types for Scalora CMS:
 * - scalora_service: Manage services cards from WP Admin
 * - scalora_lead: Stores Digital Audit requests submitted via the contact form
 */

if (!defined('ABSPATH')) {
    exit;
}

add_action('init', function () {
    register_post_type('scalora_service', [
        'labels' => [
            'name'          => __('Services', 'scalora'),
            'singular_name' => __('Service', 'scalora'),
            'add_new_item'  => __('Add New Service', 'scalora'),
            'edit_item'     => __('Edit Service', 'scalora'),
        ],
        'public'        => true,
        'has_archive'   => false,
        'menu_icon'     => 'dashicons-grid-view',
        'supports'      => ['title', 'editor', 'excerpt', 'page-attributes'],
        'show_in_rest'  => true,
        'rewrite'       => ['slug' => 'services'],
    ]);

    register_post_type('scalora_lead', [
        'labels' => [
            'name'          => __('Audit Leads', 'scalora'),
            'singular_name' => __('Audit Lead', 'scalora'),
        ],
        'public'       => false,
        'show_ui'      => true,
        'menu_icon'    => 'dashicons-email-alt',
        'supports'     => ['title', 'editor'],
        'capabilities' => [
            'create_posts' => 'do_not_allow',
        ],
        'map_meta_cap' => true,
    ]);
});

/**
 * Meta box for Service Eyebrow & Platforms.
 */
add_action('add_meta_boxes', function () {
    add_meta_box(
        'scalora_service_meta',
        __('Service Card Details', 'scalora'),
        function ($post) {
            wp_nonce_field('scalora_service_save', 'scalora_service_nonce');
            $eyebrow   = get_post_meta($post->ID, '_scalora_eyebrow', true);
            $platforms = get_post_meta($post->ID, '_scalora_platforms', true);
            $wide      = get_post_meta($post->ID, '_scalora_wide', true);
            ?>
            <p>
                <label for="scalora_eyebrow"><strong><?php esc_html_e('Eyebrow Label (e.g. Start here, Build, Scale)', 'scalora'); ?></strong></label><br>
                <input type="text" id="scalora_eyebrow" name="scalora_eyebrow" value="<?php echo esc_attr($eyebrow); ?>" class="widefat">
            </p>
            <p>
                <label for="scalora_platforms"><strong><?php esc_html_e('Platform Tags (comma-separated, optional)', 'scalora'); ?></strong></label><br>
                <input type="text" id="scalora_platforms" name="scalora_platforms" value="<?php echo esc_attr($platforms); ?>" class="widefat" placeholder="Facebook, Instagram, LinkedIn, YouTube">
            </p>
            <p>
                <label>
                    <input type="checkbox" name="scalora_wide" value="1" <?php checked($wide, '1'); ?>>
                    <?php esc_html_e('Span 2 columns on desktop grid', 'scalora'); ?>
                </label>
            </p>
            <?php
        },
        'scalora_service',
        'side'
    );
});

add_action('save_post_scalora_service', function ($post_id) {
    if (!isset($_POST['scalora_service_nonce']) || !wp_verify_nonce($_POST['scalora_service_nonce'], 'scalora_service_save')) {
        return;
    }
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
        return;
    }
    if (!current_user_can('edit_post', $post_id)) {
        return;
    }
    if (isset($_POST['scalora_eyebrow'])) {
        update_post_meta($post_id, '_scalora_eyebrow', sanitize_text_field(wp_unslash($_POST['scalora_eyebrow'])));
    }
    if (isset($_POST['scalora_platforms'])) {
        update_post_meta($post_id, '_scalora_platforms', sanitize_text_field(wp_unslash($_POST['scalora_platforms'])));
    }
    update_post_meta($post_id, '_scalora_wide', isset($_POST['scalora_wide']) ? '1' : '0');
});

/**
 * Seed default Scalora services & starter blog posts on theme activation if none exist.
 */
add_action('after_switch_theme', function () {
    $existing = get_posts([
        'post_type'      => 'scalora_service',
        'posts_per_page' => 1,
        'post_status'    => 'any',
    ]);
    if (empty($existing)) {
        $defaults = [
            ['Start here', 'Digital audit', 'We review your website, search, profiles and competitors, then tell you what to fix first.', '', 1],
            ['Build', 'Websites', 'Fast, mobile-first sites that make it easy to call, book or buy.', '', 2],
            ['Platforms', 'Social media', 'Profiles set up and branded so you look like one company everywhere.', 'Facebook, Instagram, LinkedIn, YouTube', 3],
            ['Look', 'Design and branding', 'Logo, colours, templates, posts and ads people recognise at a glance.', '', 4],
            ['Every day', 'Social media management', 'Posts and short videos made and published for you, with replies and a monthly report.', '', 5],
            ['Scale', 'Ads and growth', 'Paid campaigns on Meta, Google and YouTube, tracked to enquiries and sales.', '', 6],
        ];
        foreach ($defaults as $item) {
            $id = wp_insert_post([
                'post_type'    => 'scalora_service',
                'post_title'   => $item[1],
                'post_excerpt' => $item[2],
                'post_content' => '<p>' . esc_html($item[2]) . '</p>',
                'post_status'  => 'publish',
                'menu_order'   => $item[4],
            ]);
            if ($id && !is_wp_error($id)) {
                update_post_meta($id, '_scalora_eyebrow', $item[0]);
                if ($item[3]) {
                    update_post_meta($id, '_scalora_platforms', $item[3]);
                }
            }
        }
    }
});
