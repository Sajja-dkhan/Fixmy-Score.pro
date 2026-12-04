<?php
/**
 * Template Name: Business Solutions
 */
get_header();

$audiences = fixmyscore_business_audiences();
$services  = fixmyscore_business_services();
$offers    = array(
    array('Ongoing Agency Partnerships', 'Long-Term Support', 'Dedicated recurring documentation capacity aligned with your agency\'s monthly intake and client service standards.'),
    array('Bulk Cycle Processing', 'High-Volume Ready', 'Structured batch preparation for multi-client dispute rounds, audit summaries, and correspondence packets.'),
    array('Custom Workflow Integration', 'Tailored Operations', 'Formatting, checklists, and intake handoff protocols configured around your team\'s existing software and review process.'),
    array('Flexible Service Packages', 'Modular Scope', 'Combine individual documentation services, or add optional white-label support, with a transparent Request a Quote proposal.'),
);
$workflow  = array(
    array('01', 'Partner Discovery', 'Share your agency type, monthly volume, and required documentation services to align on scope.'),
    array('02', 'Custom Quote & Onboarding', 'Receive a tailored Request a Quote proposal and establish clear file-intake and review standards.'),
    array('03', 'Verified File Intake', 'Your team submits verified client records and genuine supporting facts for each documentation order.'),
    array('04', 'Documentation Preparation', 'Our specialists prepare structured audit summaries, dispute letters, or identity theft documentation packets.'),
    array('05', 'Quality Check & Delivery', 'Completed packets are returned in your agreed format for your agency\'s review and client delivery.'),
);
?>

<section class="relative overflow-hidden bg-navy bg-navy-grid text-white">
  <div aria-hidden="true" class="animate-blob-a pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full" style="background: radial-gradient(circle, rgba(255,105,0,0.16) 0%, transparent 70%)"></div>
  <div class="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
    <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
      <div class="lg:col-span-7">
        <span class="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-deep-navy/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange">For Companies &amp; Agencies (B2B)</span>
        <h1 class="mt-5 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl">Scalable Credit Documentation Solutions for Partner Businesses</h1>
        <p class="animate-hero-sub mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
          Reliable back-office credit documentation, bulk dispute cycle preparation, FTC Identity Theft Report assistance, and optional white-label workflows built for US credit agencies and financial professionals.
        </p>
        <div class="mt-8 flex flex-col gap-3.5 sm:flex-row">
          <a href="#partner-form" class="btn-fintech-primary inline-flex items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3.5 text-sm font-semibold text-navy hover:bg-orange-hover">Request a Partner Quote &rarr;</a>
          <a href="<?php echo esc_url(home_url('/how-it-works/')); ?>" class="btn-fintech-outline inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20">Explore Agency Workflow</a>
        </div>
      </div>

      <div class="lg:col-span-5">
        <div class="rounded-2xl border border-white/15 bg-deep-navy/80 p-6 shadow-2xl">
          <div class="flex items-center justify-between border-b border-white/10 pb-3">
            <p class="text-xs font-semibold uppercase tracking-wider text-orange">Agency Documentation Pipeline</p>
            <span class="text-xs text-white/70">5-Stage Control</span>
          </div>
          <svg aria-hidden="true" viewBox="0 0 420 68" fill="none" class="mt-6 h-16 w-full">
            <line x1="36" y1="26" x2="384" y2="26" stroke="rgba(255,255,255,0.22)" stroke-width="2.5" stroke-linecap="round" />
            <?php
            $nodes = array('Request', 'Scope', 'Preparation', 'Quality check', 'Delivery');
            foreach ($nodes as $idx => $lbl) : $cx = 36 + $idx * 87; ?>
              <circle cx="<?php echo esc_attr($cx); ?>" cy="26" r="13" fill="#10264A" stroke="#FF6900" stroke-width="2" />
              <text x="<?php echo esc_attr($cx); ?>" y="30" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="700"><?php echo esc_html($idx + 1); ?></text>
              <text x="<?php echo esc_attr($cx); ?>" y="56" text-anchor="middle" fill="rgba(255,255,255,0.88)" font-size="10.5" font-weight="600"><?php echo esc_html($lbl); ?></text>
            <?php endforeach; ?>
          </svg>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="bg-white py-16 sm:py-20">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <h2 data-reveal class="font-heading text-2xl font-bold text-navy sm:text-3xl">Organizations We Support</h2>
      <div data-accent-bar class="mx-auto mt-4 h-1 w-16 rounded-full bg-orange"></div>
    </div>
    <div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      <?php foreach ($audiences as $idx => $aud) : ?>
        <div data-reveal data-delay="<?php echo esc_attr($idx * 70); ?>" data-tilt-card class="rounded-2xl border border-border bg-light-section p-6">
          <h3 class="font-heading text-lg font-semibold text-navy"><?php echo esc_html($aud['title']); ?></h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-text"><?php echo esc_html($aud['description']); ?></p>
        </div>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section class="border-y border-border bg-light-section py-16 sm:py-20">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <h2 data-reveal class="font-heading text-2xl font-bold text-navy sm:text-3xl">11 Business &amp; Agency Documentation Services</h2>
      <div data-accent-bar class="mx-auto mt-4 h-1 w-16 rounded-full bg-orange"></div>
    </div>
    <div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
      <?php foreach ($services as $idx => $svc) : ?>
        <div data-reveal data-delay="<?php echo esc_attr($idx * 50); ?>" data-tilt-card class="flex items-start gap-4 rounded-2xl border border-border bg-white p-6 shadow-sm">
          <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy font-heading text-xs font-bold text-orange"><?php echo esc_html(str_pad((string) ($idx + 1), 2, '0', STR_PAD_LEFT)); ?></span>
          <div class="flex-1">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3 class="font-heading text-lg font-semibold text-navy"><?php echo esc_html($svc['title']); ?></h3>
              <?php if (!empty($svc['optional'])) : ?>
                <span class="rounded-full border border-navy/25 bg-light-section px-3 py-0.5 text-xs font-semibold text-navy">Optional</span>
              <?php endif; ?>
            </div>
            <p class="mt-2 text-sm leading-relaxed text-slate-text"><?php echo esc_html($svc['description']); ?></p>
          </div>
        </div>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section id="ftc-assistance" class="scroll-mt-24 bg-white py-16 sm:py-20">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div data-reveal class="rounded-2xl border-2 border-navy bg-navy p-7 text-white sm:p-10">
      <div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div class="lg:col-span-8">
          <span class="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-deep-navy px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange">Specialized Documentation Support</span>
          <h2 class="mt-4 font-heading text-2xl font-bold text-white sm:text-3xl">FTC Identity Theft Report Assistance</h2>
          <p class="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
            When your clients experience genuine identity theft or unauthorized account openings, proper documentation organization matters. We assist agencies with structuring client narratives, supporting evidence checklists, and FTC Identity Theft Report documentation packets.
          </p>
          <div class="mt-5 rounded-xl border border-orange/40 bg-deep-navy/80 p-4">
            <p class="text-sm font-medium leading-relaxed text-orange">
              Genuine-Information Policy: FixMyScore.pro prepares FTC Identity Theft Report assistance exclusively for verified, legitimate identity theft circumstances. We never fabricate events, alter facts, or file false identity theft claims.
            </p>
          </div>
        </div>
        <div class="space-y-3 rounded-xl border border-white/15 bg-deep-navy/70 p-6 lg:col-span-4">
          <h3 class="font-heading text-base font-semibold text-white">What This Includes</h3>
          <ul class="space-y-2.5 text-sm text-white/85">
            <li>&#10003; Client statement organization &amp; fact checklist</li>
            <li>&#10003; Affected account &amp; inquiry itemization</li>
            <li>&#10003; Structured creditor &amp; agency follow-up packets</li>
          </ul>
          <a href="#partner-form" class="btn-fintech-primary mt-4 inline-flex w-full items-center justify-center rounded-lg bg-orange px-4 py-2.5 text-sm font-semibold text-navy hover:bg-orange-hover">Request a Quote &rarr;</a>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="border-y border-border bg-light-section py-16 sm:py-20">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <h2 data-reveal class="font-heading text-2xl font-bold text-navy sm:text-3xl">Partnership, Bulk &amp; Custom Packages</h2>
      <div data-accent-bar class="mx-auto mt-4 h-1 w-16 rounded-full bg-orange"></div>
    </div>
    <div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      <?php foreach ($offers as $of) : ?>
        <div data-reveal data-tilt-card class="flex flex-col justify-between rounded-2xl border border-border bg-white p-6 shadow-sm">
          <div>
            <span class="rounded-full bg-light-section px-3 py-1 text-xs font-semibold text-navy"><?php echo esc_html($of[1]); ?></span>
            <h3 class="mt-4 font-heading text-lg font-semibold text-navy"><?php echo esc_html($of[0]); ?></h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-text"><?php echo esc_html($of[2]); ?></p>
          </div>
          <div class="mt-6 border-t border-border pt-4">
            <a href="#partner-form" class="text-sm font-semibold text-navy hover:underline">Request a Quote &rarr;</a>
          </div>
        </div>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section class="bg-white py-16 sm:py-20">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <h2 data-reveal class="font-heading text-2xl font-bold text-navy sm:text-3xl">5-Step Agency Workflow</h2>
      <div data-accent-bar class="mx-auto mt-4 h-1 w-16 rounded-full bg-orange"></div>
    </div>
    <div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
      <?php foreach ($workflow as $wf) : ?>
        <div data-reveal data-tilt-card class="rounded-2xl border border-border bg-light-section p-6">
          <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy font-heading text-sm font-bold text-orange"><?php echo esc_html($wf[0]); ?></span>
          <h3 class="mt-4 font-heading text-lg font-semibold text-navy"><?php echo esc_html($wf[1]); ?></h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-text"><?php echo esc_html($wf[2]); ?></p>
        </div>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section id="partner-form" class="scroll-mt-24 border-t border-border bg-light-section py-16 sm:py-20">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 gap-10 lg:grid-cols-12">
      <div data-reveal class="lg:col-span-5">
        <span class="inline-flex items-center gap-2 rounded-full bg-navy px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange">Request a Partner Quote</span>
        <h2 class="mt-4 font-heading text-2xl font-bold text-navy sm:text-3xl">Partner With FixMyScore.pro</h2>
        <div data-accent-bar class="mt-4 h-1 w-16 rounded-full bg-orange"></div>
        <p class="mt-4 text-base leading-relaxed text-slate-text">
          Tell us about your organization, monthly volume, and the documentation services you need. We&apos;ll prepare a custom quote and workflow recommendation.
        </p>
      </div>
      <div data-reveal class="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
        <?php fixmyscore_render_partner_form(); ?>
      </div>
    </div>
  </div>
</section>

<?php get_footer(); ?>
