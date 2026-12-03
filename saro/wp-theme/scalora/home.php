<?php
/**
 * Blog / Insights Index Template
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
        <span><?php esc_html_e('Insights', 'scalora'); ?></span>
      </nav>
      <h1><?php esc_html_e('Insights & Growth Playbooks', 'scalora'); ?></h1>
      <p class="lead"><?php esc_html_e('Practical guides on technical SEO, short-form video, social commerce, and high-converting websites.', 'scalora'); ?></p>
    </div>
  </section>

  <section class="p">
    <div class="w">
      <?php
      $cats = get_categories(['hide_empty' => true]);
      if (!empty($cats)) : ?>
        <div class="cat-pills" aria-label="<?php esc_attr_e('Categories', 'scalora'); ?>">
          <a class="<?php echo is_home() ? 'active' : ''; ?>" href="<?php echo esc_url(get_post_type_archive_link('post') ?: home_url('/')); ?>"><?php esc_html_e('All', 'scalora'); ?></a>
          <?php foreach ($cats as $cat) : ?>
            <a href="<?php echo esc_url(get_category_link($cat->term_id)); ?>"><?php echo esc_html($cat->name); ?></a>
          <?php endforeach; ?>
        </div>
      <?php endif; ?>

      <?php if (have_posts()) : ?>
        <div class="blog-grid">
          <?php while (have_posts()) : the_post();
            $post_cats = get_the_category();
            $cat_label = !empty($post_cats) ? $post_cats[0]->name : 'Insight';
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

        <div class="pagination">
          <?php echo wp_kses_post(paginate_links(['type' => 'plain'])); ?>
        </div>
      <?php else : ?>
        <p><?php esc_html_e('No articles published yet.', 'scalora'); ?></p>
      <?php endif; ?>
    </div>
  </section>
</main>
<?php get_footer(); ?>
