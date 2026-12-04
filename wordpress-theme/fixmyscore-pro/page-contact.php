<?php
/**
 * Template Name: Contact Us
 */
get_header();

$cfg = fixmyscore_site_config();
$contact_items = array(
    array('General Support', $cfg['contact']['email']),
    array('Business Partnerships', $cfg['contact']['partnershipsEmail']),
    array('Phone', $cfg['contact']['phone']),
    array('Mailing Address', $cfg['contact']['address']),
    array('Business Hours', $cfg['contact']['hours']),
);
?>

<section class="relative overflow-hidden bg-navy bg-navy-grid text-white">
  <div class="animate-float-slow pointer-events-none absolute -right-10 bottom-0">
    <?php fixmyscore_render_rising_arrow_motif('h-64 w-80 text-white opacity-60'); ?>
  </div>
  <div class="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
    <div class="max-w-3xl">
      <span class="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-deep-navy/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange">Get In Touch</span>
      <h1 class="mt-5 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl">Contact FixMyScore.pro</h1>
      <p class="animate-hero-sub mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
        Have a question about individual credit repair assistance, agency documentation packages, or requesting a quote? Send us a message below or jump directly to the dedicated intake form for your track.
      </p>
    </div>
  </div>
</section>

<section class="bg-light-section py-16 sm:py-20">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 gap-10 lg:grid-cols-12">
      <div class="space-y-6 lg:col-span-5">
        <div data-reveal class="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-7">
          <h2 class="font-heading text-xl font-bold text-navy">Contact Information</h2>
          <p class="mt-2 text-xs text-slate-text/75">Placeholder details marked TODO below should be updated in inc/data.php before launch.</p>
          <ul class="mt-6 space-y-3 text-sm text-slate-text">
            <?php foreach ($contact_items as $ci) : ?>
              <li data-tilt-card class="rounded-xl border border-border/80 bg-light-section/60 p-3.5">
                <p class="font-semibold text-navy"><?php echo esc_html($ci[0]); ?></p>
                <p><?php echo esc_html($ci[1]); ?></p>
              </li>
            <?php endforeach; ?>
          </ul>
        </div>

        <div data-reveal class="rounded-2xl border border-border bg-navy p-6 text-white">
          <h3 class="font-heading text-lg font-semibold text-orange">Direct Intake Forms</h3>
          <p class="mt-2 text-sm leading-relaxed text-white/85">Looking for a specific workflow? Use our tailored intake forms for faster routing:</p>
          <div class="mt-5 flex flex-col gap-3">
            <a href="<?php echo esc_url(home_url('/credit-repair/#consultation-form')); ?>" class="btn-fintech-primary inline-flex items-center justify-between rounded-lg bg-orange px-4 py-2.5 text-sm font-semibold text-navy hover:bg-orange-hover"><span>Individual Free Consultation</span><span>&rarr;</span></a>
            <a href="<?php echo esc_url(home_url('/business-solutions/#partner-form')); ?>" class="btn-fintech-outline inline-flex items-center justify-between rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/20"><span>Partner &amp; Agency Quote Form</span><span>&rarr;</span></a>
          </div>
        </div>
      </div>

      <div data-reveal class="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
        <h2 class="font-heading text-2xl font-bold text-navy">Send Us a Message</h2>
        <p class="mt-2 mb-6 text-sm text-slate-text">Select Individual or Agency below and complete the form. Our team will follow up promptly.</p>

        <div data-tab-group>
          <div role="tablist" aria-label="Contact inquiry audience" class="mb-6 flex w-full max-w-md rounded-xl border border-border bg-light-section p-1.5">
            <button type="button" role="tab" aria-selected="true" data-tab-target="individual" class="flex-1 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white shadow-sm">Individual Inquiry</button>
            <button type="button" role="tab" aria-selected="false" data-tab-target="agency" class="flex-1 rounded-lg px-4 py-2 text-sm font-semibold text-slate-text hover:text-navy">Agency / Business</button>
          </div>
          <div data-tab-panel="individual">
            <?php fixmyscore_render_contact_form('Individual Credit Repair'); ?>
          </div>
          <div data-tab-panel="agency" class="hidden">
            <?php fixmyscore_render_contact_form('Business / Agency Partnership'); ?>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<?php get_footer(); ?>
