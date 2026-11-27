<?php
/**
 * Template Name: Thank You
 */
get_header();

$type = isset($_GET['type']) ? sanitize_text_field(wp_unslash($_GET['type'])) : 'contact';
$messages = array(
    'consultation' => array(
        'badge'   => 'Consultation Request Received',
        'title'   => 'Thank You for Requesting Your Free Consultation',
        'message' => 'A FixMyScore.pro specialist will review the details you shared and contact you to discuss your credit goals, explain realistic expectations, and outline next steps.',
    ),
    'partner' => array(
        'badge'   => 'Partner Inquiry Received',
        'title'   => 'Thank You for Your Business Partnership Inquiry',
        'message' => 'Our B2B partnerships team has received your company details, service requirements, and monthly volume estimate. We will follow up with a customized Request a Quote proposal.',
    ),
    'contact' => array(
        'badge'   => 'Message Received',
        'title'   => 'Thank You for Contacting FixMyScore.pro',
        'message' => 'We appreciate you reaching out. A member of our team is reviewing your message and will respond promptly.',
    ),
);
$current = isset($messages[$type]) ? $messages[$type] : $messages['contact'];
?>

<section class="bg-light-section py-20 sm:py-28">
  <div class="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
    <div class="rounded-2xl border border-border bg-white p-8 text-center shadow-sm sm:p-12">
      <div class="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-navy text-orange">
        <svg class="h-9 w-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.8-5.2"/></svg>
      </div>

      <div class="mt-6">
        <span class="inline-flex rounded-full bg-light-section px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-navy"><?php echo esc_html($current['badge']); ?></span>
        <h1 class="mt-4 font-heading text-2xl font-bold text-navy sm:text-3xl"><?php echo esc_html($current['title']); ?></h1>
        <p class="mt-4 text-sm leading-relaxed text-slate-text sm:text-base"><?php echo esc_html($current['message']); ?></p>
        <div class="mt-6 rounded-xl border border-border bg-light-section p-4 text-xs leading-relaxed text-slate-text">
          Reminder: All FixMyScore.pro services are based strictly on accurate information and genuine circumstances. No specific credit score increase or outcome is guaranteed.
        </div>
      </div>

      <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <a href="<?php echo esc_url(home_url('/')); ?>" class="btn-fintech-primary inline-flex items-center justify-center rounded-lg bg-orange px-6 py-3 text-sm font-semibold text-navy hover:bg-orange-hover">Return to Home &rarr;</a>
        <a href="<?php echo esc_url(home_url('/services/')); ?>" class="btn-fintech-outline inline-flex items-center justify-center rounded-lg border-2 border-navy px-6 py-3 text-sm font-semibold text-navy hover:bg-navy hover:text-white">Explore Our Services</a>
      </div>
    </div>
  </div>
</section>

<?php get_footer(); ?>
