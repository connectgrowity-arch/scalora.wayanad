<?php
if (!defined('ABSPATH')) {
    exit;
}
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="color-scheme" content="dark">
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="skip-link" href="#main-content"><?php esc_html_e('Skip to content', 'scalora'); ?></a>

<header class="site-header" role="banner">
  <div class="w">
    <a class="brand-link" href="<?php echo esc_url(home_url('/')); ?>" aria-label="<?php esc_attr_e('Scalora home', 'scalora'); ?>">
      <?php
      if (has_custom_logo()) {
          $logo_id = get_theme_mod('custom_logo');
          $logo_url = wp_get_attachment_image_url($logo_id, 'full');
          echo '<img src="' . esc_url($logo_url) . '" alt="' . esc_attr(get_bloginfo('name')) . '" width="500" height="120">';
      } else {
          echo '<img src="' . esc_url(get_template_directory_uri() . '/assets/images/logo-header.jpg') . '" alt="' . esc_attr(get_bloginfo('name') ?: 'Scalora') . '" width="500" height="120">';
      }
      ?>
    </a>

    <nav class="desktop-nav" aria-label="<?php esc_attr_e('Primary navigation', 'scalora'); ?>">
      <?php
      if (has_nav_menu('primary')) {
          wp_nav_menu([
              'theme_location' => 'primary',
              'container'      => false,
              'items_wrap'     => '%3$s',
              'depth'          => 1,
          ]);
      } else {
          scalora_fallback_menu(false);
      }
      ?>
    </nav>

    <div class="header-actions">
      <a class="b sm header-cta" href="<?php echo esc_url(home_url('/#contact')); ?>">
        <?php echo esc_html(get_theme_mod('scalora_hero_cta_primary', 'Get a free audit')); ?>
      </a>
      <button id="menu-open" class="menu-toggle" type="button" aria-label="<?php esc_attr_e('Open menu', 'scalora'); ?>" aria-expanded="false" aria-controls="mobile-drawer">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
          <line x1="4" y1="7" x2="20" y2="7"></line>
          <line x1="4" y1="12" x2="20" y2="12"></line>
          <line x1="4" y1="17" x2="20" y2="17"></line>
        </svg>
      </button>
    </div>
  </div>
</header>

<div id="mobile-drawer" class="mobile-drawer" aria-hidden="true" role="dialog" aria-label="<?php esc_attr_e('Mobile navigation', 'scalora'); ?>">
  <div class="mobile-drawer-top">
    <a class="brand-link" href="<?php echo esc_url(home_url('/')); ?>">
      <img src="<?php echo esc_url(get_template_directory_uri() . '/assets/images/logo-header.jpg'); ?>" alt="<?php echo esc_attr(get_bloginfo('name') ?: 'Scalora'); ?>" width="500" height="120">
    </a>
    <button id="menu-close" class="menu-toggle" type="button" aria-label="<?php esc_attr_e('Close menu', 'scalora'); ?>">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
        <line x1="6" y1="6" x2="18" y2="18"></line>
        <line x1="18" y1="6" x2="6" y2="18"></line>
      </svg>
    </button>
  </div>
  <nav class="mobile-drawer-nav" aria-label="<?php esc_attr_e('Mobile menu', 'scalora'); ?>">
    <?php
    if (has_nav_menu('primary')) {
        wp_nav_menu([
            'theme_location' => 'primary',
            'container'      => false,
            'items_wrap'     => '%3$s',
            'depth'          => 1,
        ]);
    } else {
        scalora_fallback_menu(true);
    }
    ?>
  </nav>
  <a class="b" href="<?php echo esc_url(home_url('/#contact')); ?>">
    <?php echo esc_html(get_theme_mod('scalora_hero_cta_primary', 'Get a free audit')); ?>
  </a>
</div>
