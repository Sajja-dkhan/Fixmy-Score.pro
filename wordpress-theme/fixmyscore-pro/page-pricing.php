<?php
/**
 * Template Name: Pricing
 */
get_header();

$cfg        = fixmyscore_site_config();
$ind_cards  = fixmyscore_individual_pricing_cards();
$ag_cards   = fixmyscore_agency_pricing_cards();
$faq_cats   = fixmyscore_faq_categories();
$pricing_faqs = array();
foreach ($faq_cats as $c) {
    if ($c['id'] === 'pricing-and-payments') {
        $pricing_faqs = $c['items'];
        break;
    }
}
$factors = array(
    'The number of accounts and items to review',
    'The complexity of your situation',
    'The services you need',
    'For agencies: monthly volume',
    'Turnaround time',
    'Custom formats or branding',
);
$steps = array(
    array('01', 'Tell us what you need.', 'Share your goals or agency documentation scope through our consultation or partner intake form.'),
    array('02', 'We review your situation.', 'We assess the number of items, complexity, or monthly file volume to match the right scope.'),
    array('03', 'You receive our fees and terms in writing.', 'Before you commit, you receive clear written terms outlining services, timelines, and cancellation rights.'),
    array('04', 'Services begin only after you agree.', 'Work begins only after you review and sign your written agreement.'),
);
?>

<section class="relative overflow-hidden bg-navy bg-navy-grid text-white">
  <div class="animate-float-slow pointer-events-none absolute -right-10 bottom-0">
    <?php fixmyscore_render_rising_arrow_motif('h-64 w-80 text-white opacity-60'); ?>
  </div>
  <div class="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
    <div class="max-w-3xl">
      <span class="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-deep-navy/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange">Transparent Written Quotes</span>
      <h1 class="mt-5 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl">Clear Pricing, Built Around Your Situation</h1>
      <p class="animate-hero-sub mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
        Every credit situation and every agency workflow is different. Tell us what you need and we will give you clear written terms before any work begins.
      </p>
      <div class="mt-8 flex flex-col gap-3.5 sm:flex-row">
        <a href="<?php echo esc_url(home_url('/credit-repair/#consultation-form')); ?>" class="btn-fintech-primary inline-flex items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3.5 text-sm font-semibold text-navy hover:bg-orange-hover">Book a Free Consultation &rarr;</a>
        <a href="<?php echo esc_url(home_url('/business-solutions/#partner-form')); ?>" class="btn-fintech-outline inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20">Request a Quote</a>
      </div>
    </div>
  </div>
</section>

<section class="bg-white py-16 sm:py-20">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto mb-10 max-w-2xl text-center">
      <h2 data-reveal class="font-heading text-2xl font-bold text-navy sm:text-3xl">Select Your Service Track</h2>
      <div data-accent-bar class="mx-auto mt-4 h-1 w-16 rounded-full bg-orange"></div>
    </div>

    <div data-tab-group>
      <div role="tablist" aria-label="Select pricing audience" class="mx-auto flex w-full max-w-md rounded-xl border border-border bg-light-section p-1.5">
        <button type="button" role="tab" aria-selected="true" data-tab-target="individuals" class="flex-1 rounded-lg bg-navy px-3.5 py-2.5 text-xs font-semibold text-white shadow-sm sm:text-sm">For Individuals</button>
        <button type="button" role="tab" aria-selected="false" data-tab-target="agencies" class="flex-1 rounded-lg px-3.5 py-2.5 text-xs font-semibold text-slate-text hover:text-navy sm:text-sm">For Companies and Agencies</button>
      </div>

      <div data-tab-panel="individuals" class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <?php foreach ($ind_cards as $idx => $card) :
          $feat = ($idx === 0);
          $price_label = fixmyscore_format_price($card['price'], $card['fallbackLabel']);
        ?>
          <div data-tilt-card class="flex flex-col justify-between rounded-2xl border p-7 shadow-sm <?php echo $feat ? 'border-navy bg-navy text-white' : 'border-border bg-white text-slate-text'; ?>">
            <div>
              <span class="inline-flex rounded-full px-3 py-1 text-xs font-semibold <?php echo $feat ? 'border border-orange/40 bg-deep-navy text-orange' : 'bg-light-section text-navy'; ?>"><?php echo esc_html($price_label); ?></span>
              <h3 class="mt-4 font-heading text-xl font-bold <?php echo $feat ? 'text-white' : 'text-navy'; ?>"><?php echo esc_html($card['title']); ?></h3>
              <p class="mt-2.5 text-sm leading-relaxed <?php echo $feat ? 'text-white/85' : 'text-slate-text'; ?>"><?php echo esc_html($card['description']); ?></p>
              <div class="mt-5 border-t pt-5 <?php echo $feat ? 'border-white/15' : 'border-border'; ?>">
                <p class="text-xs font-semibold uppercase tracking-wider <?php echo $feat ? 'text-orange' : 'text-navy'; ?>">Includes</p>
                <ul class="mt-3 space-y-2.5 text-sm">
                  <?php foreach ($card['includes'] as $inc) : ?>
                    <li class="<?php echo $feat ? 'text-white/90' : 'text-slate-text'; ?>">&#10003; <?php echo esc_html($inc); ?></li>
                  <?php endforeach; ?>
                </ul>
              </div>
              <?php if (!empty($card['todoNote'])) : ?>
                <p class="mt-4 rounded-lg border px-3 py-2 text-xs <?php echo $feat ? 'border-orange/40 bg-deep-navy/70 text-orange' : 'border-border bg-light-section text-slate-text/85'; ?>"><?php echo esc_html($card['todoNote']); ?></p>
              <?php endif; ?>
            </div>
            <div class="mt-7">
              <a href="<?php echo esc_url($card['buttonHref']); ?>" class="inline-flex w-full items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold <?php echo $feat ? 'btn-fintech-primary bg-orange text-navy hover:bg-orange-hover' : 'btn-fintech-outline border-2 border-navy text-navy hover:bg-navy hover:text-white'; ?>">
                <?php echo esc_html($card['buttonLabel']); ?> &rarr;
              </a>
            </div>
          </div>
        <?php endforeach; ?>
      </div>

      <div data-tab-panel="agencies" class="hidden mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <?php foreach ($ag_cards as $idx => $card) :
          $feat = ($idx === 0);
          $price_label = fixmyscore_format_price($card['price'], $card['fallbackLabel']);
        ?>
          <div data-tilt-card class="flex flex-col justify-between rounded-2xl border p-7 shadow-sm <?php echo $feat ? 'border-navy bg-navy text-white' : 'border-border bg-white text-slate-text'; ?>">
            <div>
              <span class="inline-flex rounded-full px-3 py-1 text-xs font-semibold <?php echo $feat ? 'border border-orange/40 bg-deep-navy text-orange' : 'bg-light-section text-navy'; ?>"><?php echo esc_html($price_label); ?></span>
              <h3 class="mt-4 font-heading text-xl font-bold <?php echo $feat ? 'text-white' : 'text-navy'; ?>"><?php echo esc_html($card['title']); ?></h3>
              <p class="mt-2.5 text-sm leading-relaxed <?php echo $feat ? 'text-white/85' : 'text-slate-text'; ?>"><?php echo esc_html($card['description']); ?></p>
              <div class="mt-5 border-t pt-5 <?php echo $feat ? 'border-white/15' : 'border-border'; ?>">
                <p class="text-xs font-semibold uppercase tracking-wider <?php echo $feat ? 'text-orange' : 'text-navy'; ?>">Includes</p>
                <ul class="mt-3 space-y-2.5 text-sm">
                  <?php foreach ($card['includes'] as $inc) : ?>
                    <li class="<?php echo $feat ? 'text-white/90' : 'text-slate-text'; ?>">&#10003; <?php echo esc_html($inc); ?></li>
                  <?php endforeach; ?>
                </ul>
              </div>
              <?php if (!empty($card['todoNote'])) : ?>
                <p class="mt-4 rounded-lg border px-3 py-2 text-xs <?php echo $feat ? 'border-orange/40 bg-deep-navy/70 text-orange' : 'border-border bg-light-section text-slate-text/85'; ?>"><?php echo esc_html($card['todoNote']); ?></p>
              <?php endif; ?>
            </div>
            <div class="mt-7">
              <a href="<?php echo esc_url($card['buttonHref']); ?>" class="inline-flex w-full items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold <?php echo $feat ? 'btn-fintech-primary bg-orange text-navy hover:bg-orange-hover' : 'btn-fintech-outline border-2 border-navy text-navy hover:bg-navy hover:text-white'; ?>">
                <?php echo esc_html($card['buttonLabel']); ?> &rarr;
              </a>
            </div>
          </div>
        <?php endforeach; ?>
      </div>
    </div>
  </div>
</section>

<section class="border-y border-border bg-light-section py-16 sm:py-20">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <h2 data-reveal class="font-heading text-2xl font-bold text-navy sm:text-3xl">What Affects Your Quote</h2>
      <div data-accent-bar class="mx-auto mt-4 h-1 w-16 rounded-full bg-orange"></div>
    </div>
    <div class="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <?php foreach ($factors as $idx => $fac) : ?>
        <div data-reveal data-tilt-card class="flex items-center gap-4 rounded-2xl border border-border bg-white p-5 shadow-sm">
          <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy font-heading text-xs font-bold text-orange">0<?php echo esc_html($idx + 1); ?></span>
          <p class="font-heading text-sm font-semibold text-navy sm:text-base"><?php echo esc_html($fac); ?></p>
        </div>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section class="bg-white py-16 sm:py-20">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <h2 data-reveal class="font-heading text-2xl font-bold text-navy sm:text-3xl">How Pricing Works</h2>
      <div data-accent-bar class="mx-auto mt-4 h-1 w-16 rounded-full bg-orange"></div>
    </div>
    <div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      <?php foreach ($steps as $st) : ?>
        <div data-reveal data-tilt-card class="rounded-2xl border border-border bg-light-section p-6">
          <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy font-heading text-sm font-bold text-orange"><?php echo esc_html($st[0]); ?></span>
          <h3 class="mt-4 font-heading text-lg font-semibold text-navy"><?php echo esc_html($st[1]); ?></h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-text"><?php echo esc_html($st[2]); ?></p>
        </div>
      <?php endforeach; ?>
    </div>
    <div data-reveal class="mx-auto mt-10 max-w-3xl rounded-xl border border-border bg-light-section p-5 text-sm text-slate-text">
      <p class="font-medium text-navy">Where required by federal law, you may cancel within three business days. See our Cancellation Policy.</p>
      <p class="mt-1 text-xs text-slate-text/75">TODO: Legal review of payment and cancellation wording before publishing.</p>
    </div>
  </div>
</section>

<section class="border-t border-border bg-light-section py-16 sm:py-20">
  <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
    <div class="text-center">
      <h2 data-reveal class="font-heading text-2xl font-bold text-navy sm:text-3xl">Pricing and Payments FAQs</h2>
      <div data-accent-bar class="mx-auto mt-4 h-1 w-16 rounded-full bg-orange"></div>
    </div>
    <div data-accordion class="mt-10 space-y-3">
      <?php foreach ($pricing_faqs as $idx => $faq) : $open = ($idx === 0); ?>
        <div data-accordion-item class="overflow-hidden rounded-xl border border-border bg-white">
          <h3>
            <button type="button" data-accordion-trigger aria-expanded="<?php echo $open ? 'true' : 'false'; ?>" class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-base font-semibold text-navy hover:bg-light-section sm:px-6">
              <span><?php echo esc_html($faq['question']); ?></span>
              <svg class="fms-faq-chevron h-5 w-5 shrink-0 text-navy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
            </button>
          </h3>
          <div data-accordion-panel class="<?php echo $open ? '' : 'hidden'; ?> border-t border-border/70 bg-light-section/50 px-5 py-4 text-sm leading-relaxed text-slate-text sm:px-6">
            <?php echo esc_html($faq['answer']); ?>
          </div>
        </div>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section class="bg-navy py-16 text-white sm:py-20">
  <div class="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
    <h2 data-reveal class="font-heading text-2xl font-bold text-white sm:text-4xl">Looking for Professional Credit Support?</h2>
    <div class="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
      <a href="<?php echo esc_url(home_url('/contact/')); ?>" class="btn-fintech-outline inline-flex items-center justify-center rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20">Contact Us</a>
      <a href="<?php echo esc_url(home_url('/credit-repair/#consultation-form')); ?>" class="btn-fintech-primary inline-flex items-center justify-center rounded-lg bg-orange px-6 py-3.5 text-sm font-semibold text-navy hover:bg-orange-hover">Get Started &rarr;</a>
      <a href="<?php echo esc_url(home_url('/business-solutions/#partner-form')); ?>" class="btn-fintech-outline inline-flex items-center justify-center rounded-lg border border-orange/70 px-6 py-3.5 text-sm font-semibold text-orange hover:bg-orange hover:text-navy">Partner With Us</a>
    </div>
    <p class="mx-auto mt-10 max-w-3xl border-t border-white/15 pt-6 text-xs leading-relaxed text-white/80"><?php echo esc_html($cfg['disclaimer']); ?></p>
  </div>
</section>

<?php get_footer(); ?>
