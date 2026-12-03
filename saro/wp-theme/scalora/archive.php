<?php
/**
 * Category / Tag / Date Archive Template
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
        <span><?php the_archive_title(); ?></span>
      </nav>
      <h1><?php the_archive_title(); ?></h1>
      <?php if (get_the_archive_description()) : ?>
        <div class="lead"><?php the_archive_description(); ?></div>
      <?php endif; ?>
    </div>
  </section>

  <section class="p">
    <div class="w">
      <?php if (have_posts()) : ?>
        <div class="blog-grid">
          <?php while (have_posts()) : the_post();
            $cats = get_the_category();
            $cat_label = !empty($cats) ? $cats[0]->name : 'Insight';
          ?>
            <article <?php post_class('post-card'); ?>>
              <div>
                <span class="badge"><?php echo esc_html($cat_label); ?></span>
                <h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
                <p><?php echo esc_html(wp_trim_words(get_the_excerpt(), 24, '...')); ?></p>
              </div>
              <div class="post-card-foot">
                <time datetime="<?php echo esc_attr(get_the_date('c')); ?>"><?php echo esc_html(get_the_date()); ?></time>
                <a href="<?php the_permalink(); ?>"><?php esc_html_e('Read →', 'scalora'); ?></a>
              </div>
            </article>
          <?php endwhile; ?>
        </div>
        <div class="pagination"><?php echo wp_kses_post(paginate_links(['type' => 'plain'])); ?></div>
      <?php else : ?>
        <p><?php esc_html_e('Nothing found in this archive.', 'scalora'); ?></p>
      <?php endif; ?>
    </div>
  </section>
</main>
<?php get_footer(); ?>
