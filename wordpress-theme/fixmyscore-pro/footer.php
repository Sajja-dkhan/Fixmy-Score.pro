<?php
if (!defined('ABSPATH')) {
    exit;
}

$fms_config = fixmyscore_site_config();
$footer_nav = array(
    array('label' => 'Home', 'url' => home_url('/')),
    array('label' => 'Credit Repair', 'url' => home_url('/credit-repair/')),
    array('label' => 'Our Services', 'url' => home_url('/services/')),
    array('label' => 'Business Solutions', 'url' => home_url('/business-solutions/')),
    array('label' => 'How It Works', 'url' => home_url('/how-it-works/')),
    array('label' => 'Pricing', 'url' => home_url('/pricing/')),
    array('label' => 'Articles', 'url' => home_url('/articles/')),
    array('label' => 'FAQ', 'url' => home_url('/faq/')),
    array('label' => 'About Us', 'url' => home_url('/about/')),
    array('label' => 'Contact Us', 'url' => home_url('/contact/')),
);
?>
</main>

<footer class="relative border-t border-white/10 bg-deep-navy text-white">
  <div class="mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 sm:pt-16 lg:px-8">
    <div class="grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-12">
      <!-- Brand column -->
      <div data-reveal class="space-y-4 md:col-span-12 lg:col-span-4">
        <div class="inline-flex items-center gap-2">
          <span class="font-heading text-xl font-bold tracking-tight text-white">
            FixMyScore<span class="text-orange">.pro</span>
          </span>
        </div>
        <div aria-hidden="true" class="h-1 w-12 rounded-full bg-orange"></div>
        <p class="font-heading text-base font-semibold leading-snug text-orange">
          <?php echo esc_html($fms_config['tagline']); ?>
        </p>
        <p class="max-w-sm text-sm leading-relaxed text-white/80">
          US-based credit repair assistance and structured credit documentation services for
          individuals, companies, and partner agencies.
        </p>
      </div>

      <!-- Navigation column -->
      <div data-reveal data-delay="80" class="md:col-span-6 lg:col-span-4">
        <h2 class="font-heading text-xs font-semibold uppercase tracking-widest text-orange">
          Navigation
        </h2>
        <ul class="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
          <?php foreach ($footer_nav as $nav_item) : ?>
            <li>
              <a href="<?php echo esc_url($nav_item['url']); ?>" class="inline-block text-sm text-white/85 transition-colors hover:text-orange">
                <?php echo esc_html($nav_item['label']); ?>
              </a>
            </li>
          <?php endforeach; ?>
        </ul>
      </div>

      <!-- Contact Details column -->
      <div data-reveal data-delay="160" class="md:col-span-6 lg:col-span-4">
        <div class="rounded-2xl border border-white/10 bg-navy/50 p-6">
          <h2 class="font-heading text-xs font-semibold uppercase tracking-widest text-orange">
            Contact Details
          </h2>
          <ul class="mt-4 space-y-3.5 text-sm text-white/85">
            <li class="flex items-start gap-3">
              <span class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-deep-navy text-orange" aria-hidden="true">
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              </span>
              <a href="mailto:<?php echo esc_attr($fms_config['contact']['email']); ?>" class="pt-1 transition-colors hover:text-orange">
                <?php echo esc_html($fms_config['contact']['email']); ?>
              </a>
            </li>
            <li class="flex items-start gap-3">
              <span class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-deep-navy text-orange" aria-hidden="true">
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </span>
              <span class="pt-1"><?php echo esc_html($fms_config['contact']['phone']); ?></span>
            </li>
            <li class="flex items-start gap-3">
              <span class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-deep-navy text-orange" aria-hidden="true">
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              </span>
              <span class="leading-relaxed"><?php echo esc_html($fms_config['contact']['address']); ?></span>
            </li>
            <li class="flex items-start gap-3">
              <span class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-deep-navy text-orange" aria-hidden="true">
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              </span>
              <span class="pt-1"><?php echo esc_html($fms_config['contact']['hours']); ?></span>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Bottom Copyright Bar -->
    <div class="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/70 sm:flex-row sm:items-center">
      <p>&copy; 2026 <?php echo esc_html($fms_config['brandName']); ?>. All rights reserved.</p>
      <p>Serving Individuals, Companies, and Agencies Across the United States.</p>
    </div>
  </div>

  <button
    id="fms-back-to-top"
    type="button"
    aria-label="Back to top"
    class="fixed bottom-6 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-orange/40 bg-navy text-orange shadow-lg hover:bg-orange hover:text-navy sm:right-8"
  >
    <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>
  </button>
</footer>

<?php wp_footer(); ?>
</body>
</html>
