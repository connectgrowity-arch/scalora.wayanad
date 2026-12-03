<?php
/**
 * Scalora Built-in SEO Engine
 * - Canonical URLs & robots meta
 * - Per-post / per-page SEO meta box (Title, Meta Description, Noindex)
 * - Open Graph & Twitter Card tags
 * - Schema.org JSON-LD (Organization, WebSite, ProfessionalService, Article, BreadcrumbList)
 */

if (!defined('ABSPATH')) {
    exit;
}

/**
 * Resolve current page SEO title, description, canonical, and robots directive.
 */
function scalora_get_seo_context() {
    $site_name = get_bloginfo('name') ?: 'Scalora';
    $default_desc = get_theme_mod(
        'scalora_seo_description',
        'Scalora builds fast mobile-first websites, runs social media and designs brands so your business is seen, followed and chosen.'
    );

    $ctx = [
        'title'       => wp_get_document_title(),
        'description' => $default_desc,
        'canonical'   => home_url('/'),
        'robots'      => 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
        'og_type'     => 'website',
        'image'       => get_theme_mod('scalora_og_image', get_template_directory_uri() . '/assets/images/og-image.png'),
    ];

    if (is_front_page()) {
        $ctx['canonical'] = home_url('/');
    } elseif (is_singular()) {
        $post_id = get_queried_object_id();
        $custom_title = get_post_meta($post_id, '_scalora_seo_title', true);
        $custom_desc  = get_post_meta($post_id, '_scalora_seo_desc', true);
        $noindex      = get_post_meta($post_id, '_scalora_seo_noindex', true);

        if ($custom_title) {
            $ctx['title'] = $custom_title;
        }
        if ($custom_desc) {
            $ctx['description'] = $custom_desc;
        } elseif (has_excerpt($post_id)) {
            $ctx['description'] = wp_strip_all_tags(get_the_excerpt($post_id));
        } else {
            $raw = wp_strip_all_tags(get_post_field('post_content', $post_id));
            if ($raw) {
                $ctx['description'] = wp_trim_words($raw, 26, '...');
            }
        }
        $ctx['canonical'] = get_permalink($post_id);
        if ($noindex === '1') {
            $ctx['robots'] = 'noindex, follow';
        }
        if (is_single()) {
            $ctx['og_type'] = 'article';
        }
        if (has_post_thumbnail($post_id)) {
            $thumb = get_the_post_thumbnail_url($post_id, 'large');
            if ($thumb) {
                $ctx['image'] = $thumb;
            }
        }
    } elseif (is_home()) {
        $blog_page_id = (int) get_option('page_for_posts');
        $ctx['canonical'] = $blog_page_id ? get_permalink($blog_page_id) : home_url('/');
        $ctx['description'] = __('Digital marketing, SEO, short-form video, and web strategy insights from Scalora.', 'scalora');
    } elseif (is_category() || is_tag() || is_tax()) {
        $term = get_queried_object();
        $link = get_term_link($term);
        if (!is_wp_error($link)) {
            $ctx['canonical'] = $link;
        }
        if (!empty($term->description)) {
            $ctx['description'] = wp_strip_all_tags($term->description);
        }
    } elseif (is_search()) {
        $ctx['robots'] = 'noindex, follow';
        $ctx['canonical'] = get_search_link();
    } elseif (is_404()) {
        $ctx['robots'] = 'noindex, nofollow';
    }

    if (is_paged() && get_query_var('paged') > 1) {
        $ctx['canonical'] = get_pagenum_link(get_query_var('paged'));
    }

    $ctx['site_name'] = $site_name;
    return $ctx;
}

/**
 * Filter document title if custom SEO title is set on singular items.
 */
add_filter('pre_get_document_title', function ($title) {
    if (is_singular()) {
        $custom = get_post_meta(get_queried_object_id(), '_scalora_seo_title', true);
        if (!empty($custom)) {
            return $custom;
        }
    }
    return $title;
});

/**
 * Output SEO meta tags, Open Graph, Twitter Cards, and Schema.org JSON-LD in wp_head.
 */
add_action('wp_head', function () {
    $seo = scalora_get_seo_context();
    $desc = wp_trim_words(wp_strip_all_tags($seo['description']), 30, '...');
    ?>
    <meta name="description" content="<?php echo esc_attr($desc); ?>">
    <meta name="robots" content="<?php echo esc_attr($seo['robots']); ?>">
    <link rel="canonical" href="<?php echo esc_url($seo['canonical']); ?>">

    <!-- Open Graph -->
    <meta property="og:locale" content="<?php echo esc_attr(get_locale()); ?>">
    <meta property="og:type" content="<?php echo esc_attr($seo['og_type']); ?>">
    <meta property="og:title" content="<?php echo esc_attr($seo['title']); ?>">
    <meta property="og:description" content="<?php echo esc_attr($desc); ?>">
    <meta property="og:url" content="<?php echo esc_url($seo['canonical']); ?>">
    <meta property="og:site_name" content="<?php echo esc_attr($seo['site_name']); ?>">
    <?php if (!empty($seo['image'])) : ?>
    <meta property="og:image" content="<?php echo esc_url($seo['image']); ?>">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <?php endif; ?>

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="<?php echo esc_attr($seo['title']); ?>">
    <meta name="twitter:description" content="<?php echo esc_attr($desc); ?>">
    <?php if (!empty($seo['image'])) : ?>
    <meta name="twitter:image" content="<?php echo esc_url($seo['image']); ?>">
    <?php endif; ?>
    <?php
    scalora_output_schema_json_ld($seo);
}, 2);

/**
 * Build and output Schema.org JSON-LD graph.
 */
function scalora_output_schema_json_ld($seo) {
    $home_url = trailingslashit(home_url('/'));
    $org_name = get_theme_mod('scalora_schema_org_name', get_bloginfo('name') ?: 'Scalora');
    $email    = get_theme_mod('scalora_contact_email', 'hello@scalora.com');
    $same_as  = array_values(array_filter([
        get_theme_mod('scalora_social_facebook', ''),
        get_theme_mod('scalora_social_instagram', ''),
        get_theme_mod('scalora_social_linkedin', ''),
        get_theme_mod('scalora_social_youtube', ''),
    ]));

    $graph = [
        [
            '@type' => 'ProfessionalService',
            '@id'   => $home_url . '#organization',
            'name'  => $org_name,
            'url'   => $home_url,
            'logo'  => [
                '@type' => 'ImageObject',
                'url'   => get_template_directory_uri() . '/assets/images/logo-header.jpg',
            ],
            'image' => $seo['image'],
            'email' => $email,
            'description' => $seo['description'],
            'sameAs' => $same_as,
        ],
        [
            '@type' => 'WebSite',
            '@id'   => $home_url . '#website',
            'url'   => $home_url,
            'name'  => $seo['site_name'],
            'publisher' => ['@id' => $home_url . '#organization'],
            'potentialAction' => [
                '@type' => 'SearchAction',
                'target' => $home_url . '?s={search_term_string}',
                'query-input' => 'required name=search_term_string',
            ],
        ],
    ];

    if (is_singular('post')) {
        $post_id = get_queried_object_id();
        $graph[] = [
            '@type' => 'BlogPosting',
            '@id'   => get_permalink($post_id) . '#article',
            'headline' => get_the_title($post_id),
            'description' => $seo['description'],
            'datePublished' => get_the_date('c', $post_id),
            'dateModified'  => get_the_modified_date('c', $post_id),
            'mainEntityOfPage' => get_permalink($post_id),
            'image' => $seo['image'],
            'author' => [
                '@type' => 'Person',
                'name'  => get_the_author_meta('display_name', get_post_field('post_author', $post_id)),
            ],
            'publisher' => ['@id' => $home_url . '#organization'],
        ];
    }

    if (!is_front_page()) {
        $items = [
            [
                '@type'    => 'ListItem',
                'position' => 1,
                'name'     => __('Home', 'scalora'),
                'item'     => $home_url,
            ],
        ];
        if (is_singular('post')) {
            $blog_url = get_post_type_archive_link('post') ?: $home_url;
            $items[] = [
                '@type'    => 'ListItem',
                'position' => 2,
                'name'     => __('Insights', 'scalora'),
                'item'     => $blog_url,
            ];
            $items[] = [
                '@type'    => 'ListItem',
                'position' => 3,
                'name'     => get_the_title(),
                'item'     => get_permalink(),
            ];
        } else {
            $items[] = [
                '@type'    => 'ListItem',
                'position' => 2,
                'name'     => wp_strip_all_tags($seo['title']),
                'item'     => $seo['canonical'],
            ];
        }
        $graph[] = [
            '@type'           => 'BreadcrumbList',
            'itemListElement' => $items,
        ];
    }

    echo '<script type="application/ld+json">' . wp_json_encode([
        '@context' => 'https://schema.org',
        '@graph'   => $graph,
    ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . "</script>\n";
}

/**
 * Per-Post / Per-Page SEO Meta Box inside WP Admin.
 */
add_action('add_meta_boxes', function () {
    $screens = ['post', 'page', 'scalora_service'];
    foreach ($screens as $screen) {
        add_meta_box(
            'scalora_seo_box',
            __('Scalora SEO Settings', 'scalora'),
            'scalora_render_seo_meta_box',
            $screen,
            'normal',
            'high'
        );
    }
});

function scalora_render_seo_meta_box($post) {
    wp_nonce_field('scalora_seo_save', 'scalora_seo_nonce');
    $title   = get_post_meta($post->ID, '_scalora_seo_title', true);
    $desc    = get_post_meta($post->ID, '_scalora_seo_desc', true);
    $noindex = get_post_meta($post->ID, '_scalora_seo_noindex', true);
    ?>
    <p>
        <label for="scalora_seo_title"><strong><?php esc_html_e('SEO Title (recommended ≤ 60 chars)', 'scalora'); ?></strong></label><br>
        <input type="text" id="scalora_seo_title" name="scalora_seo_title" value="<?php echo esc_attr($title); ?>" class="widefat" placeholder="<?php echo esc_attr(get_the_title($post)); ?>">
    </p>
    <p>
        <label for="scalora_seo_desc"><strong><?php esc_html_e('Meta Description (recommended 120–155 chars)', 'scalora'); ?></strong></label><br>
        <textarea id="scalora_seo_desc" name="scalora_seo_desc" rows="3" class="widefat" placeholder="<?php esc_attr_e('Concise summary for search engines and social previews...', 'scalora'); ?>"><?php echo esc_textarea($desc); ?></textarea>
    </p>
    <p>
        <label>
            <input type="checkbox" name="scalora_seo_noindex" value="1" <?php checked($noindex, '1'); ?>>
            <?php esc_html_e('Discourage search engines from indexing this entry (noindex)', 'scalora'); ?>
        </label>
    </p>
    <?php
}

add_action('save_post', function ($post_id) {
    if (!isset($_POST['scalora_seo_nonce']) || !wp_verify_nonce($_POST['scalora_seo_nonce'], 'scalora_seo_save')) {
        return;
    }
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
        return;
    }
    if (!current_user_can('edit_post', $post_id)) {
        return;
    }
    if (isset($_POST['scalora_seo_title'])) {
        update_post_meta($post_id, '_scalora_seo_title', sanitize_text_field(wp_unslash($_POST['scalora_seo_title'])));
    }
    if (isset($_POST['scalora_seo_desc'])) {
        update_post_meta($post_id, '_scalora_seo_desc', sanitize_textarea_field(wp_unslash($_POST['scalora_seo_desc'])));
    }
    $noindex = isset($_POST['scalora_seo_noindex']) ? '1' : '0';
    update_post_meta($post_id, '_scalora_seo_noindex', $noindex);
});

/**
 * Clean robots.txt with XML sitemap pointer.
 */
add_filter('robots_txt', function ($output, $public) {
    if (!$public) {
        return $output;
    }
    $sitemap = home_url('/wp-sitemap.xml');
    if (strpos($output, 'Sitemap:') === false) {
        $output .= "\nSitemap: " . esc_url_raw($sitemap) . "\n";
    }
    return $output;
}, 10, 2);
