<?php
/**
 * Template Name: How It Works
 */
get_header();

$cfg = fixmyscore_site_config();
$ind_steps = array(
    array('01', 'Request a Free Consultation', 'Complete our individual consultation form with your contact details, state, and a brief summary of your credit goals.'),
    array('02', 'Initial Review & Honest Scope Check', 'We discuss your concerns, explain what can and cannot be addressed under US credit reporting rules, and outline a tailored Request a Quote scope.'),
    array('03', 'Credit Report Audit & Documentation Prep', 'We review your consumer credit reports line-by-line to flag inaccurate, incomplete, outdated, or unverifiable entries and prepare structured letters.'),
    array('04', 'Organized Follow-Up & Cycle Tracking', 'As responses arrive from creditors or reporting agencies, we help track outcomes, organize records, and advise on realistic next steps.'),
);
$biz_steps = array(
    array('01', 'Partnership Scope & Volume Assessment', 'Share your agency profile, needed documentation services, and estimated monthly volume through our Business Solutions form.'),
    array('02', 'Custom Quote & Workflow Alignment', 'We provide a tailored Request a Quote proposal and align on intake templates, turnaround standards, and optional white-label formatting.'),
    array('03', 'Verified File Intake', 'Your team transmits organized client records grounded strictly in genuine facts and verified client circumstances.'),
    array('04', 'Audit, Dispute & Identity Theft Drafting', 'Our specialists prepare report audit summaries, dispute cycles, debt validation packets, or FTC Identity Theft Report documentation.'),
    array('05', 'Consistent Delivery & Quality Assurance', 'Completed files undergo internal accuracy checks before returning to your agency ready for review and client communication.'),
);
$can_do = array(
    'Review consumer credit reports to identify inaccurate, incomplete, outdated, or unverifiable entries.',
    'Prepare structured dispute letters, debt validation documentation, and inquiry verification requests.',
    'Organize genuine FTC Identity Theft Report documentation based strictly on client-verified facts.',
    'Provide consistent B2B documentation workflows with scheduled turnaround and optional white-label formatting.',
);
$cannot_do = array(
    'Guarantee specific credit score increases, exact point changes, or removal of particular accounts.',
    'Legally remove accurate, timely, and verifiable negative items before the lawful reporting period ends.',
    'Provide legal advice, legal representation, or act as a law firm.',
    'Prepare false disputes or FTC identity theft reports for situations that do not involve genuine identity theft.',
);
?>

<section class="relative overflow-hidden bg-navy bg-navy-grid text-white">
  <div class="animate-float-slow pointer-events-none absolute -right-10 bottom-0">
    <?php fixmyscore_render_rising_arrow_motif('h-64 w-80 text-white opacity-60'); ?>
  </div>
  <div class="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
    <div class="max-w-3xl">
      <span class="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-deep-navy/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange">Clear Process, Zero Guesswork</span>
      <h1 class="mt-5 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl">How FixMyScore.pro Works</h1>
      <p class="animate-hero-sub mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
        Whether you are working on your own personal credit profile or managing documentation for dozens of agency clients, our workflow prioritizes organization, accuracy, and clear expectations at every step.
      </p>
    </div>
  </div>
</section>

<section class="bg-white py-16 sm:py-20">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <h2 data-reveal class="font-heading text-2xl font-bold text-navy sm:text-3xl">Step-by-Step Process by Track</h2>
      <div data-accent-bar class="mx-auto mt-4 h-1 w-16 rounded-full bg-orange"></div>
      <p class="mt-4 text-base text-slate-text">Switch between our Individual (B2C) and Company/Agency (B2B) workflows below.</p>
    </div>

    <div data-tab-group class="mt-10">
      <div role="tablist" aria-label="Select process workflow" class="mx-auto flex w-full max-w-md rounded-xl border border-border bg-light-section p-1.5">
        <button type="button" role="tab" aria-selected="true" data-tab-target="individual" class="flex-1 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white shadow-sm">For Individuals</button>
        <button type="button" role="tab" aria-selected="false" data-tab-target="agency" class="flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-text hover:text-navy">For Companies &amp; Agencies</button>
      </div>

      <div data-tab-panel="individual" class="mt-12">
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <?php foreach ($ind_steps as $st) : ?>
            <div data-tilt-card class="rounded-2xl border border-border bg-light-section p-6">
              <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy font-heading text-sm font-bold text-orange"><?php echo esc_html($st[0]); ?></span>
              <h3 class="mt-4 font-heading text-lg font-semibold text-navy"><?php echo esc_html($st[1]); ?></h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-text"><?php echo esc_html($st[2]); ?></p>
            </div>
          <?php endforeach; ?>
        </div>
        <div class="mt-8 flex justify-center">
          <a href="<?php echo esc_url(home_url('/credit-repair/#consultation-form')); ?>" class="btn-fintech-primary inline-flex items-center gap-2 rounded-lg bg-orange px-6 py-3 text-sm font-semibold text-navy hover:bg-orange-hover">Start Free Consultation &rarr;</a>
        </div>
      </div>

      <div data-tab-panel="agency" class="hidden mt-12">
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
          <?php foreach ($biz_steps as $st) : ?>
            <div data-tilt-card class="rounded-2xl border border-border bg-light-section p-6">
              <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy font-heading text-sm font-bold text-orange"><?php echo esc_html($st[0]); ?></span>
              <h3 class="mt-4 font-heading text-lg font-semibold text-navy"><?php echo esc_html($st[1]); ?></h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-text"><?php echo esc_html($st[2]); ?></p>
            </div>
          <?php endforeach; ?>
        </div>
        <div class="mt-8 flex justify-center">
          <a href="<?php echo esc_url(home_url('/business-solutions/#partner-form')); ?>" class="btn-fintech-primary inline-flex items-center gap-2 rounded-lg bg-orange px-6 py-3 text-sm font-semibold text-navy hover:bg-orange-hover">Request a Partner Quote &rarr;</a>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="border-y border-border bg-light-section py-16 sm:py-20">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <h2 data-reveal class="font-heading text-2xl font-bold text-navy sm:text-3xl">What We Can and Cannot Do</h2>
      <div data-accent-bar class="mx-auto mt-4 h-1 w-16 rounded-full bg-orange"></div>
    </div>
    <div class="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
      <div data-reveal="left" data-tilt-card class="rounded-2xl border border-border bg-white p-7 shadow-sm">
        <h3 class="font-heading text-xl font-bold text-navy">What We Can Do</h3>
        <ul class="mt-5 space-y-4 text-sm leading-relaxed text-slate-text">
          <?php foreach ($can_do as $item) : ?>
            <li>&#10003; <?php echo esc_html($item); ?></li>
          <?php endforeach; ?>
        </ul>
      </div>
      <div data-reveal="right" data-tilt-card class="rounded-2xl border border-navy/20 bg-navy p-7 text-white shadow-sm">
        <h3 class="font-heading text-xl font-bold text-orange">What We Cannot Do</h3>
        <ul class="mt-5 space-y-4 text-sm leading-relaxed text-white/90">
          <?php foreach ($cannot_do as $item) : ?>
            <li>&times; <?php echo esc_html($item); ?></li>
          <?php endforeach; ?>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="bg-white py-16 sm:py-20">
  <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div data-reveal="left" class="rounded-2xl border border-border bg-light-section p-7">
        <h2 class="font-heading text-xl font-bold text-navy">Fact-Based Documentation Standards</h2>
        <p class="mt-2 text-sm leading-relaxed text-slate-text"><?php echo esc_html($cfg['accuracyNotice']); ?> Every letter, audit summary, and identity theft report packet is built around verifiable, genuine facts.</p>
      </div>
      <div data-reveal="right" class="rounded-2xl border border-border bg-light-section p-7">
        <h2 class="font-heading text-xl font-bold text-navy">Clear Disclosures &amp; Realistic Expectations</h2>
        <p class="mt-2 text-sm leading-relaxed text-slate-text"><?php echo esc_html($cfg['disclaimer']); ?></p>
      </div>
    </div>
  </div>
</section>

<?php get_footer(); ?>
