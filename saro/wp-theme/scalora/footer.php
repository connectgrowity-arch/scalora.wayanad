<?php
if (!defined('ABSPATH')) {
    exit;
}
?>
<footer class="site-footer" role="contentinfo">
  <div class="w">
    <div class="footer-top">
      <img src="<?php echo esc_url(get_template_directory_uri() . '/assets/images/logo-footer.jpg'); ?>" alt="<?php esc_attr_e('Scalora. Digital presence, scaled.', 'scalora'); ?>" width="720" height="303" loading="lazy">
      <nav class="footer-links" aria-label="<?php esc_attr_e('Footer navigation', 'scalora'); ?>">
        <?php
        if (has_nav_menu('footer')) {
            wp_nav_menu([
                'theme_location' => 'footer',
                'container'      => false,
                'items_wrap'     => '%3$s',
                'depth'          => 1,
            ]);
        } else {
            scalora_fallback_menu(false);
        }
        ?>
      </nav>
    </div>
    <p class="footer-copy">
      <?php echo esc_html(get_theme_mod('scalora_footer_text', 'Websites, social media and design for growing businesses.')); ?>
      &copy; <?php echo esc_html(date('Y')); ?> <?php echo esc_html(get_bloginfo('name') ?: 'Scalora'); ?>
    </p>
  </div>
</footer>
<?php wp_footer(); ?>
</body>
</html>
