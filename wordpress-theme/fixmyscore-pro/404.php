<?php
get_header();
?>

<section class="bg-light-section py-24 sm:py-32">
  <div class="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
    <div class="rounded-2xl border border-border bg-white p-8 shadow-sm sm:p-12">
      <p class="font-heading text-sm font-bold uppercase tracking-widest text-navy">Error 404</p>
      <h1 class="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">Page Not Found</h1>
      <p class="mt-4 text-base leading-relaxed text-slate-text">
        The page you are looking for may have moved or does not exist. Let&apos;s get you back on track.
      </p>
      <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <a href="<?php echo esc_url(home_url('/')); ?>" class="btn-fintech-primary inline-flex items-center justify-center rounded-lg bg-orange px-6 py-3 text-sm font-semibold text-navy hover:bg-orange-hover">&larr; Back to Home</a>
        <a href="<?php echo esc_url(home_url('/services/')); ?>" class="btn-fintech-outline inline-flex items-center justify-center rounded-lg border-2 border-navy px-6 py-3 text-sm font-semibold text-navy hover:bg-navy hover:text-white">Explore Our Services</a>
        <a href="<?php echo esc_url(home_url('/contact/')); ?>" class="inline-flex items-center justify-center rounded-lg border border-border bg-light-section px-6 py-3 text-sm font-semibold text-navy hover:border-navy">Contact Us</a>
      </div>
    </div>
  </div>
</section>

<?php get_footer(); ?>
