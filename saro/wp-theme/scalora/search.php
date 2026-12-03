<?php
/**
 * Search Results Template
 */
if (!defined('ABSPATH')) {
    exit;
}
get_header();
?>
<main id="main-content">
  <section class="page-hero">
    <div class="w">
      <nav class="breadcrumbs" aria-label="<?php esc_attr_e('Breadcrumb', 'scalora'); ?>">
        <a href="<?php echo esc_url(home_url('/')); ?>"><?php esc_html_e('Home', 'scalora'); ?></a>
        <span aria-hidden="true">/</span>
        <span><?php esc_html_e('Search', 'scalora'); ?></span>
      </nav>
      <h1><?php printf(esc_html__('Search: %s', 'scalora'), esc_html(get_search_query())); ?></h1>
    </div>
  </section>
  <section class="p">
    <div class="w">
      <?php if (have_posts()) : ?>
        <div class="blog-grid">
          <?php while (have_posts()) : the_post(); ?>
            <article <?php post_class('post-card'); ?>>
              <div>
                <span class="badge"><?php echo esc_html(get_post_type()); ?></span>
                <h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
                <p><?php echo esc_html(wp_trim_words(get_the_excerpt(), 24, '...')); ?></p>
              </div>
              <div class="post-card-foot">
                <time datetime="<?php echo esc_attr(get_the_date('c')); ?>"><?php echo esc_html(get_the_date()); ?></time>
                <a href="<?php the_permalink(); ?>"><?php esc_html_e('View →', 'scalora'); ?></a>
              </div>
            </article>
          <?php endwhile; ?>
        </div>
      <?php else : ?>
        <p><?php esc_html_e('No matching results found. Try another keyword.', 'scalora'); ?></p>
      <?php endif; ?>
    </div>
  </section>
</main>
<?php get_footer(); ?>
