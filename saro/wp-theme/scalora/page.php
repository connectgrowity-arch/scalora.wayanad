<?php
/**
 * Standard CMS Page Template
 */
if (!defined('ABSPATH')) {
    exit;
}
get_header();
while (have_posts()) : the_post();
?>
<main id="main-content">
  <article <?php post_class(); ?>>
    <header class="page-hero">
      <div class="w">
        <nav class="breadcrumbs" aria-label="<?php esc_attr_e('Breadcrumb', 'scalora'); ?>">
          <a href="<?php echo esc_url(home_url('/')); ?>"><?php esc_html_e('Home', 'scalora'); ?></a>
          <span aria-hidden="true">/</span>
          <span><?php the_title(); ?></span>
        </nav>
        <h1><?php the_title(); ?></h1>
        <?php if (has_excerpt()) : ?>
          <p class="lead"><?php echo esc_html(get_the_excerpt()); ?></p>
        <?php endif; ?>
      </div>
    </header>
    <div class="w">
      <div class="prose">
        <?php the_content(); ?>
      </div>
    </div>
  </article>
</main>
<?php
endwhile;
get_footer();
