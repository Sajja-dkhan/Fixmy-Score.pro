<?php
get_header();

$individual_services = fixmyscore_individual_services();
$business_services   = fixmyscore_business_services();
$why_choose          = fixmyscore_why_choose_items();
?>

<!-- Hero Section -->
<section class="relative overflow-hidden bg-navy bg-navy-grid text-white">
  <div aria-hidden="true" class="animate-blob-a pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full" style="background: radial-gradient(circle, rgba(255,105,0,0.16) 0%, transparent 70%)"></div>
  <div aria-hidden="true" class="animate-blob-b pointer-events-none absolute -bottom-24 right-1/4 h-[26rem] w-[26rem] rounded-full" style="background: radial-gradient(circle, rgba(59,130,246,0.16) 0%, transparent 70%)"></div>

  <div class="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
    <div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
      <div class="lg:col-span-7">
        <span class="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-deep-navy/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange">
          Nationwide Credit Repair &amp; Documentation Support
        </span>
        <h1 class="mt-6 font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
          Your Credit. Your Future. Your Next Move.
        </h1>
        <p class="animate-hero-sub mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
          Professional Credit Repair Assistance and Credit Documentation Services for
          Individuals, Companies, and Agencies Across the USA.
        </p>
        <div class="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
          <div class="relative inline-flex w-full sm:w-auto">
            <span aria-hidden="true" class="hero-cta-pulse-ring pointer-events-none absolute inset-0 rounded-lg border-2 border-orange"></span>
            <a href="<?php echo esc_url(home_url('/credit-repair/#consultation-form')); ?>" class="btn-fintech-primary group relative inline-flex w-full items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3.5 text-sm font-semibold text-navy hover:bg-orange-hover sm:w-auto">
              Get Started &rarr;
            </a>
          </div>
          <a href="<?php echo esc_url(home_url('/services/')); ?>" class="btn-fintech-outline inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20 sm:w-auto">
            Explore Our Services
          </a>
          <a href="<?php echo esc_url(home_url('/business-solutions/#partner-form')); ?>" class="btn-fintech-outline inline-flex w-full items-center justify-center gap-2 rounded-lg border border-orange/70 px-6 py-3.5 text-sm font-semibold text-orange hover:bg-orange hover:text-navy sm:w-auto">
            Partner With Us
          </a>
        </div>
      </div>

      <div class="lg:col-span-5">
        <div class="animate-float-slow rounded-2xl border border-white/15 bg-deep-navy/85 p-6 shadow-2xl sm:p-8">
          <div class="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <p class="text-xs font-semibold uppercase tracking-wider text-orange">Structured Progress</p>
              <p class="mt-0.5 font-heading text-sm font-semibold text-white">Audit &rarr; Documentation &rarr; Clarity</p>
            </div>
            <span class="inline-flex h-8 items-center rounded-full border border-orange/40 bg-navy px-3 text-xs font-semibold text-orange">Fact-Based</span>
          </div>
          <svg aria-hidden="true" viewBox="0 0 360 240" fill="none" xmlns="http://www.w3.org/2000/svg" class="mt-4 h-auto w-full">
            <line x1="24" y1="208" x2="336" y2="208" stroke="rgba(255,255,255,0.16)" stroke-width="2" />
            <line x1="24" y1="158" x2="336" y2="158" stroke="rgba(255,255,255,0.06)" stroke-width="1" stroke-dasharray="4 4" />
            <line x1="24" y1="108" x2="336" y2="108" stroke="rgba(255,255,255,0.06)" stroke-width="1" stroke-dasharray="4 4" />
            <rect x="56" y="142" width="48" height="66" rx="8" fill="rgba(255,255,255,0.18)" />
            <rect x="128" y="104" width="48" height="104" rx="8" fill="rgba(255,255,255,0.28)" />
            <rect x="200" y="64" width="48" height="144" rx="8" fill="rgba(255,255,255,0.42)" />
            <path d="M42 192 C128 176, 206 130, 290 48" stroke="#FF6900" stroke-width="8" stroke-linecap="round" />
            <path d="M262 42 L302 36 L296 76 L282 58 Z" fill="#FF6900" />
          </svg>
          <div class="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center text-xs text-white/80">
            <div class="rounded-lg bg-navy/70 px-2 py-2">Review</div>
            <div class="rounded-lg bg-navy/70 px-2 py-2">Document</div>
            <div class="rounded-lg bg-navy/70 px-2 py-2">Track</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Audience Split Section -->
<section class="bg-white py-16 sm:py-20">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <h2 data-reveal class="font-heading text-2xl font-bold text-navy sm:text-3xl">Tailored Support for Every Path</h2>
      <div data-accent-bar class="mx-auto mt-4 h-1 w-16 rounded-full bg-orange"></div>
      <p data-reveal class="mt-4 text-base text-slate-text">
        Choose the dedicated track built around your personal goals or your agency&apos;s operational workflow.
      </p>
    </div>

    <div class="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
      <div data-reveal="left" data-tilt-card class="group flex flex-col justify-between rounded-2xl border border-border bg-gradient-to-br from-white to-light-section/40 p-8 shadow-sm hover:border-orange/40 hover:shadow-xl">
        <div>
          <p class="text-xs font-semibold uppercase tracking-wider text-slate-text/75">For Individuals (B2C)</p>
          <h3 class="mt-1.5 font-heading text-2xl font-bold text-navy">Personal Credit Repair Assistance</h3>
          <p class="mt-3 text-sm leading-relaxed text-slate-text sm:text-base">
            Organized credit report audits, dispute documentation for inaccurate or unverifiable items, and transparent guidance with zero unrealistic promises.
          </p>
          <ul class="mt-6 space-y-2.5 text-sm text-slate-text">
            <li>&#10003; 7 focused individual credit review &amp; documentation services</li>
            <li>&#10003; Free initial consultation to review your goals</li>
            <li>&#10003; Honest, compliance-first expectations from day one</li>
          </ul>
        </div>
        <div class="mt-8">
          <a href="<?php echo esc_url(home_url('/credit-repair/')); ?>" class="btn-fintech-primary inline-flex items-center gap-2 rounded-lg bg-orange px-5 py-3 text-sm font-semibold text-navy hover:bg-orange-hover">
            Explore Individual Credit Repair &rarr;
          </a>
        </div>
      </div>

      <div data-reveal="right" data-tilt-card class="group flex flex-col justify-between rounded-2xl border border-navy/20 bg-gradient-to-br from-navy to-deep-navy p-8 text-white shadow-sm hover:border-orange/50">
        <div>
          <p class="text-xs font-semibold uppercase tracking-wider text-orange">For Companies &amp; Agencies (B2B)</p>
          <h3 class="mt-1.5 font-heading text-2xl font-bold text-white">Agency Credit Documentation Solutions</h3>
          <p class="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
            Scalable back-office credit documentation, multi-report audits, bulk cycle preparation, FTC Identity Theft Report assistance, and optional white-label support.
          </p>
          <ul class="mt-6 space-y-2.5 text-sm text-white/90">
            <li>&#10003; 10 modular B2B documentation &amp; workflow services</li>
            <li>&#10003; Partnership, bulk, custom, and tailored agency packages</li>
            <li>&#10003; Built strictly on verified, genuine client information</li>
          </ul>
        </div>
        <div class="mt-8">
          <a href="<?php echo esc_url(home_url('/business-solutions/')); ?>" class="btn-fintech-primary inline-flex items-center gap-2 rounded-lg bg-orange px-5 py-3 text-sm font-semibold text-navy hover:bg-orange-hover">
            Explore Business Solutions &rarr;
          </a>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Services Overview -->
<section class="border-y border-border bg-light-section py-16 sm:py-20">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div class="max-w-2xl">
        <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-navy/75">Services Overview</p>
        <h2 data-reveal class="font-heading text-2xl font-bold text-navy sm:text-3xl">Comprehensive Credit Services Overview</h2>
        <div data-accent-bar class="mt-4 h-1 w-16 rounded-full bg-orange"></div>
        <p class="mt-4 text-base text-slate-text">
          From individual report audits to high-volume agency documentation cycles, every engagement is tailored to your scope. Request a quote or book a consultation.
        </p>
      </div>
      <a href="<?php echo esc_url(home_url('/services/')); ?>" class="btn-fintech-outline inline-flex shrink-0 items-center gap-2 rounded-lg border-2 border-navy bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:bg-navy hover:text-white">
        View All Services &rarr;
      </a>
    </div>

    <div class="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
      <div data-reveal data-tilt-card class="rounded-2xl border border-border bg-white p-7 shadow-sm">
        <div class="flex items-center justify-between gap-4 border-b border-border pb-4">
          <h3 class="font-heading text-xl font-bold text-navy">Individual Services</h3>
          <span class="rounded-full bg-light-section px-3 py-1 text-xs font-semibold text-navy">Free Consultation</span>
        </div>
        <ul class="mt-5 space-y-3 text-sm text-slate-text">
          <?php foreach (array_slice($individual_services, 0, 5) as $svc) : ?>
            <li>&#10003; <?php echo esc_html($svc['title']); ?></li>
          <?php endforeach; ?>
        </ul>
        <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
          <span class="text-xs font-medium text-slate-text/80">Custom scope &bull; Request a Quote</span>
          <a href="<?php echo esc_url(home_url('/credit-repair/')); ?>" class="text-sm font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4">See all 7 individual services &rarr;</a>
        </div>
      </div>

      <div data-reveal data-delay="100" data-tilt-card class="rounded-2xl border border-border bg-white p-7 shadow-sm">
        <div class="flex items-center justify-between gap-4 border-b border-border pb-4">
          <h3 class="font-heading text-xl font-bold text-navy">Business &amp; Agency Services</h3>
          <span class="rounded-full bg-light-section px-3 py-1 text-xs font-semibold text-navy">Request a Quote</span>
        </div>
        <ul class="mt-5 space-y-3 text-sm text-slate-text">
          <?php foreach (array_slice($business_services, 0, 5) as $svc) : ?>
            <li>&#10003; <?php echo esc_html($svc['title']); ?></li>
          <?php endforeach; ?>
        </ul>
        <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
          <span class="text-xs font-medium text-slate-text/80">White-label optional &bull; Bulk &amp; custom packages</span>
          <a href="<?php echo esc_url(home_url('/business-solutions/')); ?>" class="text-sm font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4">See all 11 business services &rarr;</a>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- 6 Why Choose Cards -->
<section class="bg-white py-16 sm:py-20">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <h2 data-reveal class="font-heading text-2xl font-bold text-navy sm:text-3xl">Why Choose FixMyScore.pro</h2>
      <div data-accent-bar class="mx-auto mt-4 h-1 w-16 rounded-full bg-orange"></div>
      <p class="mt-4 text-base text-slate-text">
        Built on documentation rigor, honest expectations, and structured execution for both consumers and partner organizations.
      </p>
    </div>

    <div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      <?php foreach ($why_choose as $idx => $item) : ?>
        <div data-reveal data-delay="<?php echo esc_attr($idx * 70); ?>" data-tilt-card class="rounded-2xl border border-border bg-white p-6 shadow-sm hover:border-orange/40">
          <span class="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy font-heading text-sm font-bold text-orange">0<?php echo esc_html($idx + 1); ?></span>
          <h3 class="mt-4 font-heading text-lg font-semibold text-navy"><?php echo esc_html($item['title']); ?></h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-text"><?php echo esc_html($item['description']); ?></p>
        </div>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<!-- How It Works Summary with Tabs -->
<section class="border-t border-border bg-light-section py-16 sm:py-20">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <h2 data-reveal class="font-heading text-2xl font-bold text-navy sm:text-3xl">How Our Process Works</h2>
      <div data-accent-bar class="mx-auto mt-4 h-1 w-16 rounded-full bg-orange"></div>
      <p class="mt-4 text-base text-slate-text">
        Select your track below to preview how we move from initial review to organized documentation delivery.
      </p>
    </div>

    <div data-tab-group class="mt-10">
      <div role="tablist" aria-label="How FixMyScore.pro works by audience" class="mx-auto flex w-full max-w-md rounded-xl border border-border bg-white p-1.5 shadow-sm">
        <button type="button" role="tab" aria-selected="true" data-tab-target="individual" class="flex-1 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white shadow-sm">For Individuals</button>
        <button type="button" role="tab" aria-selected="false" data-tab-target="business" class="flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-text hover:text-navy">For Companies &amp; Agencies</button>
      </div>

      <div data-tab-panel="individual" class="mt-8">
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <?php
          $ind_steps = array(
              array('01', 'Free Consultation & Intake', 'Share your goals and general situation so we can understand your priorities and confirm how we can assist.'),
              array('02', 'Thorough Credit Report Review', 'We organize and examine your consumer credit reports to identify inaccurate, incomplete, outdated, or unverifiable entries.'),
              array('03', 'Structured Documentation Preparation', 'Tailored dispute letters, verification requests, and supporting documentation are prepared strictly around your genuine facts.'),
              array('04', 'Ongoing Tracking & Guidance', 'As responses arrive, we help track updates, organize records, and outline clear next steps with honest expectations.'),
          );
          foreach ($ind_steps as $st) : ?>
            <div data-tilt-card class="rounded-2xl border border-border bg-white p-6 shadow-sm">
              <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy font-heading text-sm font-bold text-orange"><?php echo esc_html($st[0]); ?></span>
              <h3 class="mt-5 font-heading text-lg font-semibold text-navy"><?php echo esc_html($st[1]); ?></h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-text"><?php echo esc_html($st[2]); ?></p>
            </div>
          <?php endforeach; ?>
        </div>
      </div>

      <div data-tab-panel="business" class="hidden mt-8">
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <?php
          $biz_steps = array(
              array('01', 'Partnership Discovery & Scope', 'Tell us about your agency model, service needs, monthly volume, and whether you want optional white-label support.'),
              array('02', 'Custom Workflow & Quote Alignment', 'We align on documentation formats, intake standards, turnaround expectations, and a tailored Request a Quote proposal.'),
              array('03', 'Structured Client File Submission', 'Your team submits verified client records and genuine supporting facts through our organized intake process.'),
              array('04', 'Scalable Preparation & Delivery', 'We prepare audit summaries, dispute cycles, and FTC Identity Theft Report documentation ready for review and delivery.'),
          );
          foreach ($biz_steps as $st) : ?>
            <div data-tilt-card class="rounded-2xl border border-border bg-white p-6 shadow-sm">
              <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy font-heading text-sm font-bold text-orange"><?php echo esc_html($st[0]); ?></span>
              <h3 class="mt-5 font-heading text-lg font-semibold text-navy"><?php echo esc_html($st[1]); ?></h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-text"><?php echo esc_html($st[2]); ?></p>
            </div>
          <?php endforeach; ?>
        </div>
      </div>

      <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
        <a href="<?php echo esc_url(home_url('/credit-repair/#consultation-form')); ?>" class="btn-fintech-primary inline-flex items-center gap-2 rounded-lg bg-orange px-6 py-3 text-sm font-semibold text-navy hover:bg-orange-hover">Request Free Consultation &rarr;</a>
        <a href="<?php echo esc_url(home_url('/how-it-works/')); ?>" class="btn-fintech-outline inline-flex items-center gap-2 rounded-lg border border-border bg-white px-6 py-3 text-sm font-semibold text-navy hover:border-navy hover:bg-light-section">See Full Step-by-Step Process</a>
      </div>
    </div>
  </div>
</section>

<!-- Final CTA Banner -->
<section class="relative overflow-hidden bg-navy bg-navy-grid py-16 text-white sm:py-20">
  <div class="animate-float-slow pointer-events-none absolute -left-8 bottom-0">
    <?php fixmyscore_render_rising_arrow_motif('h-56 w-72 text-white opacity-40'); ?>
  </div>
  <div class="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
    <h2 data-reveal class="font-heading text-2xl font-bold text-white sm:text-4xl">Looking for Professional Credit Support?</h2>
    <p class="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85">
      Whether you are an individual requesting a free consultation or a company seeking dependable credit documentation capacity, we are ready to review your goals.
    </p>
    <div class="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
      <a href="<?php echo esc_url(home_url('/credit-repair/#consultation-form')); ?>" class="btn-fintech-primary inline-flex items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3.5 text-sm font-semibold text-navy hover:bg-orange-hover">Get Started — Free Consultation &rarr;</a>
      <a href="<?php echo esc_url(home_url('/business-solutions/#partner-form')); ?>" class="btn-fintech-outline inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20">Partner With Us — Request a Quote</a>
    </div>
  </div>
</section>

<?php get_footer(); ?>
