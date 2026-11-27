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

<footer class="relative border-t border-navy/20 bg-deep-navy text-white">
  <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
      <!-- Brand column (no logo per user instruction) -->
      <div data-reveal class="space-y-4 lg:col-span-1">
        <p class="font-heading text-base font-semibold text-orange">
          <?php echo esc_html($fms_config['tagline']); ?>
        </p>
        <p class="text-sm leading-relaxed text-white/80">
          US-based credit repair assistance and structured credit documentation services for
          individuals, companies, and partner agencies.
        </p>
      </div>

      <!-- Navigation column -->
      <div data-reveal data-delay="80">
        <h2 class="font-heading text-sm font-semibold uppercase tracking-wider text-orange">
          Navigation
        </h2>
        <ul class="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-1">
          <?php foreach ($footer_nav as $nav_item) : ?>
            <li>
              <a href="<?php echo esc_url($nav_item['url']); ?>" class="text-sm text-white/85 transition-colors hover:text-orange">
                <?php echo esc_html($nav_item['label']); ?>
              </a>
            </li>
          <?php endforeach; ?>
        </ul>
      </div>

      <!-- Resources & Actions column -->
      <div data-reveal data-delay="160">
        <h2 class="font-heading text-sm font-semibold uppercase tracking-wider text-orange">
          Resources &amp; Actions
        </h2>
        <ul class="mt-4 space-y-2.5 text-sm text-white/85">
          <li><a href="<?php echo esc_url(home_url('/pricing/')); ?>" class="transition-colors hover:text-orange">Pricing &amp; Written Terms</a></li>
          <li><a href="<?php echo esc_url(home_url('/faq/')); ?>" class="transition-colors hover:text-orange">Frequently Asked Questions (FAQ)</a></li>
          <li><a href="<?php echo esc_url(home_url('/articles/')); ?>" class="transition-colors hover:text-orange">Resources &amp; Articles</a></li>
          <li><a href="<?php echo esc_url(home_url('/credit-repair/#consultation-form')); ?>" class="transition-colors hover:text-orange">Free Individual Consultation</a></li>
          <li><a href="<?php echo esc_url(home_url('/business-solutions/#partner-form')); ?>" class="transition-colors hover:text-orange">Request a B2B / Agency Quote</a></li>
        </ul>
      </div>

      <!-- Contact column -->
      <div data-reveal data-delay="240">
        <h2 class="font-heading text-sm font-semibold uppercase tracking-wider text-orange">
          Contact Details
        </h2>
        <ul class="mt-4 space-y-3 text-sm text-white/85">
          <li><?php echo esc_html($fms_config['contact']['email']); ?></li>
          <li><?php echo esc_html($fms_config['contact']['phone']); ?></li>
          <li><?php echo esc_html($fms_config['contact']['address']); ?></li>
          <li><?php echo esc_html($fms_config['contact']['hours']); ?></li>
        </ul>
      </div>
    </div>

    <div data-reveal class="mt-12 rounded-xl border border-white/15 bg-navy/70 p-4 sm:p-5">
      <p class="text-xs leading-relaxed text-white/90 sm:text-sm">
        <strong class="font-semibold text-orange">Important Disclosure:</strong>
        <?php echo esc_html($fms_config['disclaimer']); ?>
      </p>
    </div>

    <div class="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/70 sm:flex-row sm:items-center">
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
