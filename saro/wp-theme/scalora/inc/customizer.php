<?php
/**
 * WordPress Customizer CMS Controls for Scalora
 */

if (!defined('ABSPATH')) {
    exit;
}

add_action('customize_register', function ($wp_customize) {
    $wp_customize->add_panel('scalora_cms_panel', [
        'title'       => __('Scalora CMS & Content', 'scalora'),
        'description' => __('Edit homepage sections, contact details, and global SEO settings.', 'scalora'),
        'priority'    => 30,
    ]);

    // 1. Hero Section
    $wp_customize->add_section('scalora_hero_section', [
        'title' => __('Hero Section', 'scalora'),
        'panel' => 'scalora_cms_panel',
    ]);
    $hero_fields = [
        'scalora_hero_title' => ['Headline', 'Digital presence, scaled.', 'text'],
        'scalora_hero_subtitle' => ['Subtitle', 'Scalora builds your website, runs your social media and designs your brand, so more of the right people find you, follow you and choose you.', 'textarea'],
        'scalora_hero_cta_primary' => ['Primary CTA Text', 'Get a free audit', 'text'],
        'scalora_hero_cta_secondary' => ['Secondary CTA Text', 'See what we do', 'text'],
        'scalora_hero_tags' => ['Platform Tags (comma-separated)', 'Facebook, Instagram, LinkedIn, YouTube, Google', 'text'],
    ];
    foreach ($hero_fields as $id => $cfg) {
        $wp_customize->add_setting($id, [
            'default'           => $cfg[1],
            'sanitize_callback' => $cfg[2] === 'textarea' ? 'sanitize_textarea_field' : 'sanitize_text_field',
        ]);
        $wp_customize->add_control($id, [
            'label'   => __($cfg[0], 'scalora'),
            'section' => 'scalora_hero_section',
            'type'    => $cfg[2],
        ]);
    }

    // 2. Story & Steps Section
    $wp_customize->add_section('scalora_story_section', [
        'title' => __('Story & 4 Steps', 'scalora'),
        'panel' => 'scalora_cms_panel',
    ]);
    $story_fields = [
        'scalora_services_heading' => ['Services Heading', 'Everything your business needs online.', 'text'],
        'scalora_steps_heading'    => ['Steps Heading', 'Four steps. Each one bigger than the last.', 'text'],
        'scalora_score_heading'    => ['Score Heading', 'How present is your business?', 'text'],
        'scalora_insights_heading' => ['Insights Heading', 'What’s new in digital marketing.', 'text'],
    ];
    foreach ($story_fields as $id => $cfg) {
        $wp_customize->add_setting($id, [
            'default'           => $cfg[1],
            'sanitize_callback' => 'sanitize_text_field',
        ]);
        $wp_customize->add_control($id, [
            'label'   => __($cfg[0], 'scalora'),
            'section' => 'scalora_story_section',
            'type'    => 'text',
        ]);
    }

    // 3. Contact & Footer Section
    $wp_customize->add_section('scalora_contact_section', [
        'title' => __('Contact & Footer', 'scalora'),
        'panel' => 'scalora_cms_panel',
    ]);
    $contact_fields = [
        'scalora_contact_heading' => ['Contact Heading', 'Let’s scale your presence.', 'text'],
        'scalora_contact_email'   => ['Audit Recipient Email', 'hello@scalora.com', 'email'],
        'scalora_footer_text'     => ['Footer Tagline', 'Websites, social media and design for growing businesses.', 'text'],
    ];
    foreach ($contact_fields as $id => $cfg) {
        $wp_customize->add_setting($id, [
            'default'           => $cfg[1],
            'sanitize_callback' => $cfg[2] === 'email' ? 'sanitize_email' : 'sanitize_text_field',
        ]);
        $wp_customize->add_control($id, [
            'label'   => __($cfg[0], 'scalora'),
            'section' => 'scalora_contact_section',
            'type'    => $cfg[2],
        ]);
    }

    // 4. Global SEO & Social Profiles
    $wp_customize->add_section('scalora_seo_section', [
        'title' => __('Global SEO & Schema', 'scalora'),
        'panel' => 'scalora_cms_panel',
    ]);
    $wp_customize->add_setting('scalora_schema_org_name', [
        'default'           => 'Scalora',
        'sanitize_callback' => 'sanitize_text_field',
    ]);
    $wp_customize->add_control('scalora_schema_org_name', [
        'label'   => __('Organization Name (Schema.org)', 'scalora'),
        'section' => 'scalora_seo_section',
        'type'    => 'text',
    ]);
    $wp_customize->add_setting('scalora_seo_description', [
        'default'           => 'Scalora builds websites, runs social media and designs brands so your business is seen, followed and chosen.',
        'sanitize_callback' => 'sanitize_textarea_field',
    ]);
    $wp_customize->add_control('scalora_seo_description', [
        'label'   => __('Default Meta Description', 'scalora'),
        'section' => 'scalora_seo_section',
        'type'    => 'textarea',
    ]);
    $wp_customize->add_setting('scalora_og_image', [
        'default'           => get_template_directory_uri() . '/assets/images/og-image.png',
        'sanitize_callback' => 'esc_url_raw',
    ]);
    $wp_customize->add_control(new WP_Customize_Image_Control($wp_customize, 'scalora_og_image', [
        'label'   => __('Default Open Graph Social Image (1200x630)', 'scalora'),
        'section' => 'scalora_seo_section',
    ]));

    foreach (['facebook', 'instagram', 'linkedin', 'youtube'] as $net) {
        $wp_customize->add_setting("scalora_social_{$net}", [
            'default'           => '',
            'sanitize_callback' => 'esc_url_raw',
        ]);
        $wp_customize->add_control("scalora_social_{$net}", [
            'label'   => sprintf(__('%s URL', 'scalora'), ucfirst($net)),
            'section' => 'scalora_seo_section',
            'type'    => 'url',
        ]);
    }
});
