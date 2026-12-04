<?php
/**
 * Template Name: About Us
 */
get_header();

$cfg = fixmyscore_site_config();
$pillars = array(
    array('Transparency First', 'We speak plainly about what credit documentation can and cannot achieve. We never promise guaranteed score increases or overnight deletions.'),
    array('Genuine Circumstances Only', 'Every credit dispute, audit summary, and FTC Identity Theft Report documentation packet is prepared strictly from accurate, verified facts.'),
    array('Built for Individuals & Partners', 'Whether helping an individual navigate their personal credit file or supporting a growing agency\'s back-office operations, we bring consistency to every case.'),
    array('Structured Nationwide Focus', 'Serving clients and partner organizations across all 50 US states with organized intake, clear documentation, and responsive communication.'),
);
?>

<section class="relative overflow-hidden bg-navy bg-navy-grid text-white">
  <div class="animate-float-slow pointer-events-none absolute -right-10 bottom-0">
    <?php fixmyscore_render_rising_arrow_motif('h-64 w-80 text-white opacity-60'); ?>
  </div>
  <div class="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
    <div class="max-w-3xl">
      <span class="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-deep-navy/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange">About FixMyScore.pro</span>
      <h1 class="mt-5 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl">Your Credit. Your Future. Our Commitment.</h1>
      <p class="animate-hero-sub mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
        FixMyScore.pro is a US credit repair assistance and credit documentation company dedicated to providing honest guidance for individuals and dependable operational support for partner agencies.
      </p>
    </div>
  </div>
</section>

<section class="bg-white py-16 sm:py-20">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 gap-10 lg:grid-cols-12">
      <div data-reveal class="lg:col-span-6">
        <h2 class="font-heading text-2xl font-bold text-navy sm:text-3xl">Raising the Standard for Credit Documentation</h2>
        <div data-accent-bar class="mt-4 h-1 w-16 rounded-full bg-orange"></div>
        <p class="mt-5 text-base leading-relaxed text-slate-text">
          Too often, consumers and businesses encounter inflated claims, confusing paperwork, and rigid one-size-fits-all templates. FixMyScore.pro was created to offer a more grounded, disciplined alternative.
        </p>
        <p class="mt-4 text-base leading-relaxed text-slate-text">
          For individuals, we focus on helping you understand what appears on your reports, organizing documentation around inaccurate or unverifiable items, and setting clear expectations from the start. For companies and agencies, we deliver dependable documentation preparation, including optional white-label support and FTC Identity Theft Report assistance, built around verified client information.
        </p>
      </div>
      <div data-reveal class="rounded-2xl border border-border bg-light-section p-7 lg:col-span-6">
        <h3 class="font-heading text-xl font-bold text-navy">What Guides Every File We Touch</h3>
        <ul class="mt-5 space-y-4 text-sm leading-relaxed text-slate-text">
          <li data-tilt-card class="rounded-xl border border-border bg-white p-4"><strong class="font-semibold text-navy">Not a Law Firm:</strong> <?php echo esc_html($cfg['disclaimer']); ?></li>
          <li data-tilt-card class="rounded-xl border border-border bg-white p-4"><strong class="font-semibold text-navy">Fact-First Policy:</strong> <?php echo esc_html($cfg['accuracyNotice']); ?></li>
          <li data-tilt-card class="rounded-xl border border-border bg-white p-4"><strong class="font-semibold text-navy">Custom Scoping:</strong> Every individual or business engagement is scoped transparently. Request a quote or book a free consultation to get started.</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="border-y border-border bg-light-section py-16 sm:py-20">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <h2 data-reveal class="font-heading text-2xl font-bold text-navy sm:text-3xl">Our Core Principles</h2>
      <div data-accent-bar class="mx-auto mt-4 h-1 w-16 rounded-full bg-orange"></div>
    </div>
    <div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      <?php foreach ($pillars as $idx => $pil) : ?>
        <div data-reveal data-delay="<?php echo esc_attr($idx * 70); ?>" data-tilt-card class="rounded-2xl border border-border bg-white p-6 shadow-sm">
          <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy font-heading text-xs font-bold text-orange">0<?php echo esc_html($idx + 1); ?></span>
          <h3 class="mt-4 font-heading text-lg font-semibold text-navy"><?php echo esc_html($pil[0]); ?></h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-text"><?php echo esc_html($pil[1]); ?></p>
        </div>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section class="bg-navy py-16 text-white">
  <div class="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
    <h2 data-reveal class="font-heading text-2xl font-bold text-white sm:text-3xl">Ready to Discuss Your Credit Goals or Agency Needs?</h2>
    <div class="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
      <a href="<?php echo esc_url(home_url('/credit-repair/#consultation-form')); ?>" class="btn-fintech-primary inline-flex items-center justify-center rounded-lg bg-orange px-6 py-3.5 text-sm font-semibold text-navy hover:bg-orange-hover">Get Started (Individuals) &rarr;</a>
      <a href="<?php echo esc_url(home_url('/business-solutions/#partner-form')); ?>" class="btn-fintech-outline inline-flex items-center justify-center rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20">Partner With Us (Business)</a>
    </div>
  </div>
</section>

<?php get_footer(); ?>
