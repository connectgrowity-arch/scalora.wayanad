<?php
/**
 * 404 Not Found Template
 */
if (!defined('ABSPATH')) {
    exit;
}
get_header();
?>
<main id="main-content">
  <section class="page-hero">
    <div class="w">
      <span class="badge">404</span>
      <h1 style="margin-top:14px"><?php esc_html_e('Page not found.', 'scalora'); ?></h1>
      <p class="lead"><?php esc_html_e('The page you are looking for may have moved or been renamed.', 'scalora'); ?></p>
      <div style="margin-top:28px">
        <a class="b" href="<?php echo esc_url(home_url('/')); ?>"><?php esc_html_e('Back to Scalora home', 'scalora'); ?></a>
      </div>
    </div>
  </section>
</main>
<?php get_footer(); ?>
