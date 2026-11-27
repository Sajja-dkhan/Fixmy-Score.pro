<?php
/**
 * Template Name: Articles
 */
get_header();
?>

<section class="relative overflow-hidden bg-navy bg-navy-grid text-white">
  <div class="animate-float-slow pointer-events-none absolute -right-10 bottom-0">
    <?php fixmyscore_render_rising_arrow_motif('h-64 w-80 text-white opacity-60'); ?>
  </div>
  <div class="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
    <div class="max-w-3xl">
      <span class="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-deep-navy/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange">Resources</span>
      <h1 class="mt-5 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl">Articles &amp; Credit Education</h1>
      <p class="animate-hero-sub mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
        Educational guides on credit report reviews, dispute documentation, and agency compliance best practices.
      </p>
    </div>
  </div>
</section>

<section class="bg-light-section py-16 sm:py-20">
  <div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
    <div data-reveal class="rounded-2xl border border-border bg-white p-8 text-center shadow-sm sm:p-10">
      <h2 class="font-heading text-2xl font-bold text-navy">Credit Education Library Coming Soon</h2>
      <p class="mt-3 text-sm leading-relaxed text-slate-text sm:text-base">
        We are preparing educational articles covering credit reporting fundamentals, documentation checklists, and identity theft report workflows.
      </p>
      <p class="mt-3 rounded-lg border border-border bg-light-section px-3 py-2 text-xs text-slate-text/80">
        TODO: Publish reviewed credit education articles (or display standard WordPress Posts loop here).
      </p>
      <div class="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
        <a href="<?php echo esc_url(home_url('/faq/')); ?>" class="btn-fintech-primary inline-flex items-center justify-center rounded-lg bg-orange px-6 py-3 text-sm font-semibold text-navy hover:bg-orange-hover">Browse FAQs &rarr;</a>
        <a href="<?php echo esc_url(home_url('/how-it-works/')); ?>" class="btn-fintech-outline inline-flex items-center justify-center rounded-lg border-2 border-navy px-6 py-3 text-sm font-semibold text-navy hover:bg-navy hover:text-white">How It Works</a>
      </div>
    </div>
  </div>
</section>

<?php get_footer(); ?>
