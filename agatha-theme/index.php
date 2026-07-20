<?php
/**
 * Main fallback template
 */
get_header();
?>

<main class="section-padding">
  <div class="container-site">
    <?php
    if (have_posts()) :
      while (have_posts()) : the_post();
        get_template_part('template-parts/content', get_post_type());
      endwhile;
      the_posts_navigation();
    else :
      echo '<p class="text-center text-gray-500 py-16">Belum ada konten.</p>';
    endif;
    ?>
  </div>
</main>

<?php get_footer(); ?>
