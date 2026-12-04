<?php
/**
 * Template Name: Credit Repair
 */
get_header();

$services = fixmyscore_individual_services();
$faqs     = fixmyscore_credit_repair_faqs();
$who_for  = array(
    'Individuals preparing for major financing milestones who want accurate, error-free credit reports.',
    'Consumers noticing unfamiliar accounts, duplicate collections, or inconsistent balance reporting.',
    'People dealing with unauthorized hard inquiries or legitimate identity theft events requiring structured documentation.',
    'Anyone seeking organized guidance rather than guesswork or exaggerated promises.',
);
$steps    = array(
    array('1', 'Free Consultation Request', 'Submit your contact details, state, and a brief overview of your situation so we can schedule your initial review.'),
    array('2', 'Report Audit & Goal Alignment', 'We review your credit reporting concerns and walk through which entries appear inaccurate, incomplete, or unverifiable.'),
    array('3', 'Tailored Documentation Preparation', 'We prepare fact-based dispute letters, validation requests, and identity theft packets grounded strictly in your genuine circumstances.'),
    array('4', 'Response Tracking & Next Steps', 'As updates arrive, we keep your file organized and outline clear, realistic next steps for your ongoing credit journey.'),
);
?>

<section class="relative overflow-hidden bg-navy bg-navy-grid text-white">
  <div class="animate-float-slow pointer-events-none absolute -right-10 bottom-0">
    <?php fixmyscore_render_rising_arrow_motif('h-64 w-80 text-white opacity-60'); ?>
  </div>
  <div class="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
    <div class="max-w-3xl">
      <span class="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-deep-navy/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange">For Individuals (B2C)</span>
      <h1 class="mt-5 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl">Honest, Structured Credit Repair Assistance</h1>
      <p class="animate-hero-sub mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
        We help individuals across the United States review credit reports, identify genuine reporting inaccuracies, and prepare organized dispute documentation, without hype or empty guarantees.
      </p>
      <div class="mt-8 flex flex-col gap-3.5 sm:flex-row">
        <a href="#consultation-form" class="btn-fintech-primary inline-flex items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3.5 text-sm font-semibold text-navy hover:bg-orange-hover">Book Your Free Consultation &rarr;</a>
        <a href="<?php echo esc_url(home_url('/how-it-works/')); ?>" class="btn-fintech-outline inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20">How the Process Works</a>
      </div>
    </div>
  </div>
</section>

<section class="bg-white py-16 sm:py-20">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
      <div data-reveal class="lg:col-span-5">
        <h2 class="font-heading text-2xl font-bold text-navy sm:text-3xl">Who This Service Is Built For</h2>
        <div data-accent-bar class="mt-4 h-1 w-16 rounded-full bg-orange"></div>
        <p class="mt-4 text-base leading-relaxed text-slate-text">
          Credit reports can contain reporting mistakes, outdated balances, or unfamiliar entries. Our individual assistance is designed for consumers who want an organized, compliant approach to reviewing and addressing them.
        </p>
      </div>
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
        <?php foreach ($who_for as $pt) : ?>
          <div data-reveal data-tilt-card class="rounded-2xl border border-border bg-light-section p-5">
            <p class="text-sm leading-relaxed text-slate-text">&#10003; <?php echo esc_html($pt); ?></p>
          </div>
        <?php endforeach; ?>
      </div>
    </div>
  </div>
</section>

<section class="border-y border-border bg-light-section py-16 sm:py-20">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <h2 data-reveal class="font-heading text-2xl font-bold text-navy sm:text-3xl">7 Individual Credit Repair &amp; Documentation Services</h2>
      <div data-accent-bar class="mx-auto mt-4 h-1 w-16 rounded-full bg-orange"></div>
      <p class="mt-4 text-base text-slate-text">Every service is tailored to your genuine file after consultation. Request a quote based on your specific scope.</p>
    </div>
    <div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      <?php foreach ($services as $idx => $svc) : ?>
        <div data-reveal data-delay="<?php echo esc_attr($idx * 60); ?>" data-tilt-card class="flex flex-col justify-between rounded-2xl border border-border bg-white p-6 shadow-sm">
          <div>
            <span class="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-navy font-heading text-xs font-bold text-orange">0<?php echo esc_html($idx + 1); ?></span>
            <h3 class="mt-4 font-heading text-lg font-semibold text-navy"><?php echo esc_html($svc['title']); ?></h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-text"><?php echo esc_html($svc['description']); ?></p>
          </div>
          <div class="mt-5 border-t border-border pt-4">
            <a href="#consultation-form" class="text-xs font-semibold uppercase tracking-wider text-navy hover:underline">Request a Quote &rarr;</a>
          </div>
        </div>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section class="bg-white py-16 sm:py-20">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <h2 data-reveal class="font-heading text-2xl font-bold text-navy sm:text-3xl">Step-by-Step Individual Process</h2>
      <div data-accent-bar class="mx-auto mt-4 h-1 w-16 rounded-full bg-orange"></div>
    </div>
    <div class="mx-auto mt-12 max-w-3xl space-y-6">
      <?php foreach ($steps as $st) : ?>
        <div data-reveal class="flex items-start gap-4 rounded-2xl border border-border bg-light-section p-6">
          <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy font-heading text-sm font-bold text-orange"><?php echo esc_html($st[0]); ?></span>
          <div>
            <h3 class="font-heading text-lg font-semibold text-navy"><?php echo esc_html($st[1]); ?></h3>
            <p class="mt-1.5 text-sm leading-relaxed text-slate-text"><?php echo esc_html($st[2]); ?></p>
          </div>
        </div>
      <?php endforeach; ?>
    </div>

    <div data-reveal="left" class="mt-14 rounded-2xl border-l-4 border-orange bg-navy p-7 text-white sm:p-9">
      <h2 class="font-heading text-xl font-bold text-orange sm:text-2xl">Honest Expectations: What You Should Know Upfront</h2>
      <div class="mt-4 grid grid-cols-1 gap-4 text-sm leading-relaxed text-white/90 md:grid-cols-2">
        <div class="rounded-xl border border-white/15 bg-deep-navy/60 p-4">
          <h3 class="font-heading font-semibold text-white">No Outcome or Score Guarantees</h3>
          <p class="mt-1.5 text-white/85">No legitimate credit service can guarantee specific score increases or the removal of any specific account. Results depend on your individual credit history and bureau/creditor verification outcomes.</p>
        </div>
        <div class="rounded-xl border border-white/15 bg-deep-navy/60 p-4">
          <h3 class="font-heading font-semibold text-white">Accurate Items Cannot Be Legally Removed</h3>
          <p class="mt-1.5 text-white/85">Accurate, timely, and verifiable negative items generally remain on a credit report for the lawful reporting period and cannot be legally erased. Our work focuses strictly on inaccurate, incomplete, outdated, or unverifiable entries.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="consultation-form" class="scroll-mt-24 border-y border-border bg-light-section py-16 sm:py-20">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 gap-10 lg:grid-cols-12">
      <div data-reveal class="lg:col-span-5">
        <span class="inline-flex items-center gap-2 rounded-full bg-navy px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange">Free Consultation Offer</span>
        <h2 class="mt-4 font-heading text-2xl font-bold text-navy sm:text-3xl">Request Your Free Individual Consultation</h2>
        <div data-accent-bar class="mt-4 h-1 w-16 rounded-full bg-orange"></div>
        <p class="mt-4 text-base leading-relaxed text-slate-text">
          Speak with our team about your credit concerns with zero obligation. We review your goals, answer your questions honestly, and outline a tailored Request a Quote scope if our documentation services fit your needs.
        </p>
      </div>
      <div data-reveal class="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
        <?php fixmyscore_render_consultation_form(); ?>
      </div>
    </div>
  </div>
</section>

<section class="bg-white py-16 sm:py-20">
  <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
    <div class="text-center">
      <h2 data-reveal class="font-heading text-2xl font-bold text-navy sm:text-3xl">Frequently Asked Questions</h2>
      <div data-accent-bar class="mx-auto mt-4 h-1 w-16 rounded-full bg-orange"></div>
    </div>
    <div data-accordion class="mt-10 space-y-3">
      <?php foreach ($faqs as $idx => $faq) : $open = ($idx === 0); ?>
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

<?php get_footer(); ?>
