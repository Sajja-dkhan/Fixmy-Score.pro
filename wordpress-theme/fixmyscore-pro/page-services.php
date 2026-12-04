<?php
/**
 * Template Name: Our Services
 */
get_header();

$cfg = fixmyscore_site_config();
$ind = fixmyscore_individual_services();
$biz = fixmyscore_business_services();
?>

<section class="relative overflow-hidden bg-navy bg-navy-grid text-white">
  <div class="animate-float-slow pointer-events-none absolute -right-10 bottom-0">
    <?php fixmyscore_render_rising_arrow_motif('h-64 w-80 text-white opacity-60'); ?>
  </div>
  <div class="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
    <div class="max-w-3xl">
      <span class="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-deep-navy/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange">Individual &amp; Agency Solutions</span>
      <h1 class="mt-5 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl">Our Credit Repair &amp; Documentation Services</h1>
      <p class="animate-hero-sub mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
        Focused, fact-based credit services tailored for individuals seeking personal support and companies or agencies scaling compliant documentation workflows.
      </p>
      <div class="mt-8 flex flex-col gap-3.5 sm:flex-row">
        <a href="<?php echo esc_url(home_url('/credit-repair/#consultation-form')); ?>" class="btn-fintech-primary inline-flex items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3.5 text-sm font-semibold text-navy hover:bg-orange-hover">Free Individual Consultation &rarr;</a>
        <a href="<?php echo esc_url(home_url('/business-solutions/#partner-form')); ?>" class="btn-fintech-outline inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20">Request a Business Quote</a>
      </div>
    </div>
  </div>
</section>

<div data-tab-group>
  <div class="border-b border-border bg-light-section py-6">
    <div class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
      <p class="text-sm font-semibold text-navy">Filter by Audience:</p>
      <div role="tablist" aria-label="Filter services by audience" class="flex w-full max-w-lg rounded-xl border border-border bg-white p-1.5 shadow-xs sm:w-auto">
        <button type="button" role="tab" aria-selected="true" data-tab-target="all" class="flex-1 rounded-lg bg-navy px-4 py-2 text-xs font-semibold text-white shadow-sm sm:text-sm">All Services</button>
        <button type="button" role="tab" aria-selected="false" data-tab-target="individuals" class="flex-1 rounded-lg px-4 py-2 text-xs font-semibold text-slate-text hover:text-navy sm:text-sm">For Individuals</button>
        <button type="button" role="tab" aria-selected="false" data-tab-target="business" class="flex-1 rounded-lg px-4 py-2 text-xs font-semibold text-slate-text hover:text-navy sm:text-sm">For Business</button>
      </div>
    </div>
  </div>

  <section data-tab-panel="individuals" data-tab-show-on-all class="bg-white py-16 sm:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
        <div>
          <p class="text-xs font-semibold uppercase tracking-wider text-navy">For Individuals (B2C)</p>
          <h2 class="mt-2 font-heading text-2xl font-bold text-navy sm:text-3xl">Individual Credit Repair Services</h2>
        </div>
        <a href="<?php echo esc_url(home_url('/credit-repair/#consultation-form')); ?>" class="btn-fintech-primary inline-flex items-center gap-2 rounded-lg bg-orange px-5 py-2.5 text-sm font-semibold text-navy hover:bg-orange-hover">Request a Quote / Consultation &rarr;</a>
      </div>
      <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <?php foreach ($ind as $svc) : ?>
          <div data-tilt-card class="flex flex-col justify-between rounded-2xl border border-border bg-light-section p-6">
            <div>
              <h3 class="font-heading text-lg font-semibold text-navy"><?php echo esc_html($svc['title']); ?></h3>
              <p class="mt-2.5 text-sm leading-relaxed text-slate-text"><?php echo esc_html($svc['description']); ?></p>
            </div>
            <div class="mt-5 flex items-center justify-between border-t border-border pt-4">
              <span class="text-xs font-medium text-slate-text/80">Request a Quote</span>
              <a href="<?php echo esc_url(home_url('/credit-repair/#consultation-form')); ?>" class="text-xs font-semibold text-navy hover:underline">Get Started &rarr;</a>
            </div>
          </div>
        <?php endforeach; ?>
      </div>
    </div>
  </section>

  <section data-tab-panel="business" data-tab-show-on-all class="border-t border-border bg-light-section py-16 sm:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
        <div>
          <p class="text-xs font-semibold uppercase tracking-wider text-navy">For Companies &amp; Agencies (B2B)</p>
          <h2 class="mt-2 font-heading text-2xl font-bold text-navy sm:text-3xl">Business &amp; Agency Documentation Services</h2>
        </div>
        <a href="<?php echo esc_url(home_url('/business-solutions/#partner-form')); ?>" class="btn-fintech-outline inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-deep-navy">Partner With Us — Request a Quote &rarr;</a>
      </div>
      <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <?php foreach ($biz as $svc) : ?>
          <div data-tilt-card class="flex flex-col justify-between rounded-2xl border border-border bg-white p-6 shadow-sm">
            <div>
              <div class="flex items-start justify-between gap-2">
                <div class="flex items-start gap-3">
                  <?php if ($svc['title'] === 'Virtual Assistant for Credit Repair Businesses') : ?>
                    <span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy text-orange" aria-hidden="true">
                      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"/><path d="M21 16v2a4 4 0 0 1-4 4h-5"/></svg>
                    </span>
                  <?php endif; ?>
                  <h3 class="font-heading text-lg font-semibold text-navy"><?php echo esc_html($svc['title']); ?></h3>
                </div>
                <?php if (!empty($svc['optional'])) : ?>
                  <span class="shrink-0 rounded-full border border-navy/25 bg-light-section px-2.5 py-0.5 text-xs font-semibold text-navy">Optional</span>
                <?php endif; ?>
              </div>
              <p class="mt-2.5 text-sm leading-relaxed text-slate-text"><?php echo esc_html($svc['description']); ?></p>
            </div>
            <div class="mt-5 flex items-center justify-between border-t border-border pt-4">
              <span class="text-xs font-medium text-slate-text/80">Request a Quote</span>
              <a href="<?php echo esc_url(home_url('/business-solutions/#partner-form')); ?>" class="text-xs font-semibold text-navy hover:underline">Inquire &rarr;</a>
            </div>
          </div>
        <?php endforeach; ?>
      </div>
    </div>
  </section>
</div>

<section class="bg-navy py-14 text-white">
  <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
    <div data-reveal class="flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/15 bg-deep-navy/70 p-7 sm:flex-row sm:items-center">
      <div>
        <h2 class="font-heading text-lg font-bold text-orange">Compliance &amp; Genuine Information Standard</h2>
        <p class="mt-1.5 text-sm leading-relaxed text-white/85"><?php echo esc_html($cfg['accuracyNotice'] . ' ' . $cfg['disclaimer']); ?></p>
      </div>
      <a href="<?php echo esc_url(home_url('/contact/')); ?>" class="btn-fintech-primary inline-flex shrink-0 items-center gap-2 rounded-lg bg-orange px-5 py-3 text-sm font-semibold text-navy hover:bg-orange-hover">Contact Our Team</a>
    </div>
  </div>
</section>

<?php get_footer(); ?>
