<?php
/**
 * Front Page Template for Scalora CMS
 */
if (!defined('ABSPATH')) {
    exit;
}
get_header();

$hero_title = get_theme_mod('scalora_hero_title', 'Digital presence, scaled.');
$hero_sub   = get_theme_mod('scalora_hero_subtitle', 'Scalora builds your website, runs your social media and designs your brand, so more of the right people find you, follow you and choose you.');
$cta_1      = get_theme_mod('scalora_hero_cta_primary', 'Get a free audit');
$cta_2      = get_theme_mod('scalora_hero_cta_secondary', 'See what we do');
$tags_raw   = get_theme_mod('scalora_hero_tags', 'Facebook, Instagram, LinkedIn, YouTube, Google');
$tags       = array_filter(array_map('trim', explode(',', $tags_raw)));
?>
<main id="main-content">
  <section class="hero">
    <canvas id="c1" aria-hidden="true"></canvas>
    <div class="w">
      <h1><?php echo esc_html($hero_title); ?></h1>
      <p><?php echo esc_html($hero_sub); ?></p>
      <div class="a">
        <a class="b" href="#contact"><?php echo esc_html($cta_1); ?></a>
        <a class="b o" href="#services"><?php echo esc_html($cta_2); ?></a>
      </div>
      <?php if (!empty($tags)) : ?>
      <div class="tag" aria-label="<?php esc_attr_e('Platforms we support', 'scalora'); ?>">
        <?php foreach ($tags as $tag) : ?>
          <span><?php echo esc_html($tag); ?></span>
        <?php endforeach; ?>
      </div>
      <?php endif; ?>
    </div>
  </section>

  <section class="story" id="story" aria-label="<?php esc_attr_e('How presence works', 'scalora'); ?>">
    <div class="s">
      <canvas id="c2" aria-hidden="true"></canvas>
      <h2 class="on d" data-i="0">Seen.</h2>
      <h2 class="d" data-i="1">Followed.</h2>
      <h2 class="d" data-i="2">Chosen.</h2>
      <p id="sp">Your website, search and profiles work together so people can find you.</p>
    </div>
  </section>

  <section class="p" id="services">
    <div class="w">
      <h2 class="t"><?php echo esc_html(get_theme_mod('scalora_services_heading', 'Everything your business needs online.')); ?></h2>
      <div class="g">
        <?php
        $services = new WP_Query([
            'post_type'      => 'scalora_service',
            'posts_per_page' => 12,
            'orderby'        => 'menu_order',
            'order'          => 'ASC',
        ]);
        if ($services->have_posts()) :
            while ($services->have_posts()) :
                $services->the_post();
                $eyebrow   = get_post_meta(get_the_ID(), '_scalora_eyebrow', true) ?: 'Service';
                $platforms = get_post_meta(get_the_ID(), '_scalora_platforms', true);
                $wide      = get_post_meta(get_the_ID(), '_scalora_wide', true) === '1';
                $desc      = has_excerpt() ? get_the_excerpt() : wp_strip_all_tags(get_the_content());
                ?>
                <article class="cd<?php echo $wide ? ' wide' : ''; ?>">
                  <div>
                    <small><?php echo esc_html($eyebrow); ?></small>
                    <h3><?php the_title(); ?></h3>
                    <p><?php echo esc_html($desc); ?></p>
                    <?php if (!empty($platforms)) : ?>
                      <div class="pl">
                        <?php foreach (array_filter(array_map('trim', explode(',', $platforms))) as $p) : ?>
                          <span><?php echo esc_html($p); ?></span>
                        <?php endforeach; ?>
                      </div>
                    <?php endif; ?>
                  </div>
                </article>
                <?php
            endwhile;
            wp_reset_postdata();
        else :
            $fallback_services = [
                ['Start here', 'Digital audit', 'We review your website, search, profiles and competitors, then tell you what to fix first.', []],
                ['Build', 'Websites', 'Fast, mobile-first sites that make it easy to call, book or buy.', []],
                ['Platforms', 'Social media', 'Profiles set up and branded so you look like one company everywhere.', ['Facebook', 'Instagram', 'LinkedIn', 'YouTube']],
                ['Look', 'Design and branding', 'Logo, colours, templates, posts and ads people recognise at a glance.', []],
                ['Every day', 'Social media management', 'Posts and short videos made and published for you, with replies and a monthly report.', []],
                ['Scale', 'Ads and growth', 'Paid campaigns on Meta, Google and YouTube, tracked to enquiries and sales.', []],
            ];
            foreach ($fallback_services as $s) :
                ?>
                <article class="cd">
                  <div>
                    <small><?php echo esc_html($s[0]); ?></small>
                    <h3><?php echo esc_html($s[1]); ?></h3>
                    <p><?php echo esc_html($s[2]); ?></p>
                    <?php if (!empty($s[3])) : ?>
                      <div class="pl">
                        <?php foreach ($s[3] as $p) : ?><span><?php echo esc_html($p); ?></span><?php endforeach; ?>
                      </div>
                    <?php endif; ?>
                  </div>
                </article>
                <?php
            endforeach;
        endif;
        ?>
      </div>
    </div>
  </section>

  <section class="p" id="how" style="padding-top:0">
    <div class="w">
      <h2 class="t"><?php echo esc_html(get_theme_mod('scalora_steps_heading', 'Four steps. Each one bigger than the last.')); ?></h2>
      <div class="sp">
        <?php
        $steps = [
            ['Analyse', 'We audit your digital footprint and your competitors.'],
            ['Plan', 'A simple roadmap with priorities, timing and cost.'],
            ['Build', 'Website, profiles and content, launched together.'],
            ['Grow', 'We manage, measure and improve every month.'],
        ];
        $sizes = [8, 13, 19, 27];
        foreach ($steps as $i => $step) :
        ?>
          <div>
            <div class="dr" aria-hidden="true">
              <?php foreach ($sizes as $j => $sz) : ?>
                <i class="<?php echo $j <= $i ? 'on' : ''; ?>" style="width:<?php echo (int) $sz; ?>px;height:<?php echo (int) $sz; ?>px"></i>
              <?php endforeach; ?>
            </div>
            <h3><?php echo esc_html($step[0]); ?></h3>
            <p><?php echo esc_html($step[1]); ?></p>
          </div>
        <?php endforeach; ?>
      </div>
    </div>
  </section>

  <section class="p" id="score" style="padding-top:0">
    <div class="w sc">
      <div>
        <h2 class="t" style="margin-bottom:22px"><?php echo esc_html(get_theme_mod('scalora_score_heading', 'How present is your business?')); ?></h2>
        <p style="color:var(--mut);margin-bottom:22px"><?php esc_html_e('Tap what you already have. Your sphere lights up dot by dot.', 'scalora'); ?></p>
        <div class="opts" id="o">
          <button type="button" aria-pressed="false">Mobile-friendly website</button>
          <button type="button" aria-pressed="false">Google Business profile</button>
          <button type="button" aria-pressed="false">Weekly Instagram posts</button>
          <button type="button" aria-pressed="false">Active Facebook page</button>
          <button type="button" aria-pressed="false">LinkedIn page</button>
          <button type="button" aria-pressed="false">Video on YouTube or Reels</button>
          <button type="button" aria-pressed="false">Consistent brand look</button>
        </div>
      </div>
      <div class="pz" aria-live="polite">
        <canvas id="c3" aria-hidden="true"></canvas>
        <div class="n d" id="pn">0%</div>
        <p id="pm">Tap an option to start.</p>
        <a class="b" href="#contact"><?php esc_html_e('Light up the rest with Scalora', 'scalora'); ?></a>
      </div>
    </div>
  </section>

  <section class="p" id="new" style="padding-top:0">
    <div class="w">
      <div class="section-head-row">
        <h2 class="t"><?php echo esc_html(get_theme_mod('scalora_insights_heading', 'What’s new in digital marketing.')); ?></h2>
        <?php
        $blog_page_id = (int) get_option('page_for_posts');
        if ($blog_page_id) : ?>
          <a class="b o sm" href="<?php echo esc_url(get_permalink($blog_page_id)); ?>"><?php esc_html_e('All articles', 'scalora'); ?></a>
        <?php endif; ?>
      </div>
      <ul class="nl">
        <?php
        $posts = new WP_Query([
            'post_type'      => 'post',
            'posts_per_page' => 6,
            'post_status'    => 'publish',
        ]);
        if ($posts->have_posts()) :
            while ($posts->have_posts()) :
                $posts->the_post();
                $cats = get_the_category();
                $cat_name = !empty($cats) ? $cats[0]->name : 'Insight';
                ?>
                <li tabindex="0">
                  <small><?php echo esc_html($cat_name); ?></small>
                  <div>
                    <h3><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
                    <p><?php echo esc_html(has_excerpt() ? get_the_excerpt() : wp_trim_words(wp_strip_all_tags(get_the_content()), 24, '...')); ?></p>
                  </div>
                </li>
                <?php
            endwhile;
            wp_reset_postdata();
        else :
            $default_insights = [
                ['Search', 'People ask AI, not just Google.', 'Answer engines and social search favour clear, expert content. We structure yours to be found and quoted.'],
                ['Video', 'Short vertical video leads.', 'Reels, Shorts and TikTok drive most social attention, so we plan, shoot and edit it for you.'],
                ['Commerce', 'Social is a shop.', 'Customers discover, compare and buy inside the app, often within minutes.'],
                ['AI at work', 'Faster, with humans in charge.', 'AI speeds up research and drafts. Our team keeps your voice and the judgment.'],
                ['Creators', 'Small voices, real trust.', 'Micro-creators often earn more trust than big names.'],
                ['Privacy', 'Own your audience.', 'As tracking rules tighten, email, WhatsApp and first-party data matter more.'],
            ];
            foreach ($default_insights as $ins) :
                ?>
                <li tabindex="0">
                  <small><?php echo esc_html($ins[0]); ?></small>
                  <div>
                    <h3><?php echo esc_html($ins[1]); ?></h3>
                    <p><?php echo esc_html($ins[2]); ?></p>
                  </div>
                </li>
                <?php
            endforeach;
        endif;
        ?>
      </ul>
    </div>
  </section>

  <section class="p" id="contact" style="padding-top:0">
    <div class="w">
      <div class="ct">
        <div>
          <h2 class="d"><?php echo esc_html(get_theme_mod('scalora_contact_heading', 'Let’s scale your presence.')); ?></h2>
          <p class="ct-sub"><?php esc_html_e('Tell us about your business and goals. We’ll review your site, search and social profiles and send back clear priorities.', 'scalora'); ?></p>
        </div>
        <form id="f" class="audit-form" data-mode="wp-ajax" data-endpoint="<?php echo esc_url(admin_url('admin-ajax.php')); ?>">
          <input type="hidden" name="action" value="scalora_audit">
          <?php wp_nonce_field('scalora_audit_action', 'scalora_nonce'); ?>
          <input name="name" placeholder="Your name" required aria-label="Your name">
          <input name="email" type="email" placeholder="Work email" required aria-label="Work email">
          <input name="business" placeholder="Business and city" aria-label="Business and city">
          <textarea name="message" rows="3" placeholder="What do you want to achieve?" aria-label="Message"></textarea>
          <button class="b" type="submit"><?php esc_html_e('Send my request', 'scalora'); ?></button>
          <div id="f-status" class="form-status" role="status" aria-live="polite"></div>
        </form>
      </div>
    </div>
  </section>
</main>

<?php get_footer(); ?>
