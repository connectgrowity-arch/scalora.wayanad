<?php
/**
 * Single Post Template
 */
if (!defined('ABSPATH')) {
    exit;
}
get_header();
while (have_posts()) : the_post();
    $cats = get_the_category();
    $cat_label = !empty($cats) ? $cats[0]->name : 'Insight';
    $words = str_word_count(wp_strip_all_tags(get_the_content()));
    $read_min = max(1, (int) ceil($words / 200));
?>
<main id="main-content">
  <article <?php post_class(); ?>>
    <header class="page-hero">
      <div class="w">
        <nav class="breadcrumbs" aria-label="<?php esc_attr_e('Breadcrumb', 'scalora'); ?>">
          <a href="<?php echo esc_url(home_url('/')); ?>"><?php esc_html_e('Home', 'scalora'); ?></a>
          <span aria-hidden="true">/</span>
          <a href="<?php echo esc_url(get_post_type_archive_link('post') ?: home_url('/#new')); ?>"><?php esc_html_e('Insights', 'scalora'); ?></a>
          <span aria-hidden="true">/</span>
          <span><?php the_title(); ?></span>
        </nav>
        <span class="badge"><?php echo esc_html($cat_label); ?></span>
        <h1 style="margin-top:14px"><?php the_title(); ?></h1>
        <div class="post-meta">
          <span><?php esc_html_e('By', 'scalora'); ?> <?php the_author(); ?></span>
          <time datetime="<?php echo esc_attr(get_the_date('c')); ?>"><?php echo esc_html(get_the_date()); ?></time>
          <span><?php echo esc_html(sprintf(__('%d min read', 'scalora'), $read_min)); ?></span>
        </div>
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
