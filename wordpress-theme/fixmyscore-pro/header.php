<?php
if (!defined('ABSPATH')) {
    exit;
}

$fms_config = fixmyscore_site_config();
$current_url = trailingslashit(home_url(add_query_arg(array(), $GLOBALS['wp']->request ?? '')));

function fms_is_current_path($slug) {
    if ($slug === '' && is_front_page()) {
        return true;
    }
    return !empty($slug) && is_page($slug);
}
?>
<!doctype html>
<html <?php language_attributes(); ?> class="h-full antialiased">
<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" href="<?php echo esc_url(FIXMYSCORE_THEME_URI . '/assets/images/favicon.ico'); ?>" sizes="any">
  <link rel="icon" type="image/png" sizes="192x192" href="<?php echo esc_url(FIXMYSCORE_THEME_URI . '/assets/images/icon-192.png'); ?>">
  <link rel="apple-touch-icon" sizes="180x180" href="<?php echo esc_url(FIXMYSCORE_THEME_URI . '/assets/images/apple-touch-icon.png'); ?>">
  <?php wp_head(); ?>
</head>
<body <?php body_class('flex min-h-full flex-col bg-white text-slate-text'); ?>>
<?php wp_body_open(); ?>

<div id="fms-scroll-progress" aria-hidden="true" class="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] bg-orange"></div>

<a
  href="#main-content"
  class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-orange focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-navy"
>
  Skip to main content
</a>

<header id="fms-header" class="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-sm transition-[background-color,box-shadow,border-color] duration-300">
  <div class="fms-header-inner mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 transition-[height] duration-300 sm:px-6 lg:px-8">
    <a
      href="<?php echo esc_url(home_url('/')); ?>"
      class="flex shrink-0 items-center rounded-md focus-visible:outline-2"
      aria-label="<?php echo esc_attr($fms_config['brandName']); ?> Home"
    >
      <img
        src="<?php echo esc_url(FIXMYSCORE_THEME_URI . '/assets/images/logo.png'); ?>"
        alt="FixMyScore.pro logo"
        width="184"
        height="52"
        class="fms-header-logo h-10 w-auto object-contain transition-[height] duration-300 sm:h-11"
      >
    </a>

    <!-- Desktop Navigation -->
    <nav aria-label="Main navigation" class="hidden items-center gap-0.5 xl:flex">
      <?php
      $primary_links = array(
          array('label' => 'Credit Repair', 'slug' => 'credit-repair'),
          array('label' => 'Our Services', 'slug' => 'services'),
          array('label' => 'Business Solutions', 'slug' => 'business-solutions'),
          array('label' => 'How It Works', 'slug' => 'how-it-works'),
          array('label' => 'Pricing', 'slug' => 'pricing'),
      );
      foreach ($primary_links as $item) :
          $active = fms_is_current_path($item['slug']);
      ?>
        <a
          href="<?php echo esc_url(home_url('/' . $item['slug'] . '/')); ?>"
          <?php echo $active ? 'aria-current="page"' : ''; ?>
          class="group relative rounded-md px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap <?php echo $active ? 'font-semibold text-navy' : 'text-slate-text hover:text-navy'; ?>"
        >
          <span class="inline-flex items-center gap-1.5">
            <?php if ($active) : ?>
              <span aria-hidden="true" class="inline-block h-1.5 w-1.5 rounded-full bg-orange"></span>
            <?php endif; ?>
            <?php echo esc_html($item['label']); ?>
          </span>
          <span
            aria-hidden="true"
            class="absolute inset-x-3 bottom-1 h-0.5 origin-left rounded-full bg-orange transition-transform duration-300 <?php echo $active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'; ?>"
          ></span>
        </a>
      <?php endforeach; ?>

      <!-- Resources Dropdown -->
      <?php $resources_active = fms_is_current_path('articles') || fms_is_current_path('faq'); ?>
      <div class="relative" data-dropdown>
        <button
          type="button"
          data-dropdown-btn
          aria-expanded="false"
          aria-haspopup="menu"
          class="group relative inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap <?php echo $resources_active ? 'font-semibold text-navy' : 'text-slate-text hover:text-navy'; ?>"
        >
          <?php if ($resources_active) : ?>
            <span aria-hidden="true" class="inline-block h-1.5 w-1.5 rounded-full bg-orange"></span>
          <?php endif; ?>
          <span>Resources</span>
          <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
          <span aria-hidden="true" class="absolute inset-x-3 bottom-1 h-0.5 origin-left rounded-full bg-orange transition-transform duration-300 <?php echo $resources_active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'; ?>"></span>
        </button>
        <div
          role="menu"
          data-dropdown-menu
          aria-label="Resources submenu"
          class="absolute left-0 top-full z-50 mt-1.5 hidden w-64 rounded-xl border border-border bg-white p-2 shadow-xl"
        >
          <a role="menuitem" href="<?php echo esc_url(home_url('/articles/')); ?>" class="block rounded-lg px-3.5 py-2.5 text-slate-text transition-colors hover:bg-light-section hover:text-navy">
            <div class="text-sm font-semibold text-navy">Articles</div>
            <p class="mt-0.5 text-xs leading-snug text-slate-text/80">Guides on credit reports, disputes, and documentation.</p>
          </a>
          <a role="menuitem" href="<?php echo esc_url(home_url('/faq/')); ?>" class="block rounded-lg px-3.5 py-2.5 text-slate-text transition-colors hover:bg-light-section hover:text-navy">
            <div class="text-sm font-semibold text-navy">FAQ</div>
            <p class="mt-0.5 text-xs leading-snug text-slate-text/80">Answers for individuals, agencies, pricing, and privacy.</p>
          </a>
        </div>
      </div>

      <!-- Company Dropdown -->
      <?php $company_active = fms_is_current_path('about') || fms_is_current_path('contact'); ?>
      <div class="relative" data-dropdown>
        <button
          type="button"
          data-dropdown-btn
          aria-expanded="false"
          aria-haspopup="menu"
          class="group relative inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap <?php echo $company_active ? 'font-semibold text-navy' : 'text-slate-text hover:text-navy'; ?>"
        >
          <?php if ($company_active) : ?>
            <span aria-hidden="true" class="inline-block h-1.5 w-1.5 rounded-full bg-orange"></span>
          <?php endif; ?>
          <span>Company</span>
          <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
          <span aria-hidden="true" class="absolute inset-x-3 bottom-1 h-0.5 origin-left rounded-full bg-orange transition-transform duration-300 <?php echo $company_active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'; ?>"></span>
        </button>
        <div
          role="menu"
          data-dropdown-menu
          aria-label="Company submenu"
          class="absolute left-0 top-full z-50 mt-1.5 hidden w-64 rounded-xl border border-border bg-white p-2 shadow-xl"
        >
          <a role="menuitem" href="<?php echo esc_url(home_url('/about/')); ?>" class="block rounded-lg px-3.5 py-2.5 text-slate-text transition-colors hover:bg-light-section hover:text-navy">
            <div class="text-sm font-semibold text-navy">About Us</div>
            <p class="mt-0.5 text-xs leading-snug text-slate-text/80">Our mission, standards, and compliance-first approach.</p>
          </a>
          <a role="menuitem" href="<?php echo esc_url(home_url('/contact/')); ?>" class="block rounded-lg px-3.5 py-2.5 text-slate-text transition-colors hover:bg-light-section hover:text-navy">
            <div class="text-sm font-semibold text-navy">Contact Us</div>
            <p class="mt-0.5 text-xs leading-snug text-slate-text/80">Reach our team for consultations or agency inquiries.</p>
          </a>
        </div>
      </div>
    </nav>

    <!-- Desktop action buttons -->
    <div class="hidden shrink-0 items-center gap-2.5 lg:flex">
      <a
        href="<?php echo esc_url(home_url('/business-solutions/#partner-form')); ?>"
        class="btn-fintech-outline inline-flex items-center justify-center rounded-lg border-2 border-navy px-4 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-white whitespace-nowrap"
      >
        Partner With Us
      </a>
      <a
        href="<?php echo esc_url(home_url('/credit-repair/#consultation-form')); ?>"
        class="btn-fintech-primary inline-flex items-center justify-center rounded-lg bg-orange px-4 py-2 text-sm font-semibold text-navy hover:bg-orange-hover whitespace-nowrap"
      >
        Get Started
      </a>
    </div>

    <!-- Mobile toggle button -->
    <button
      id="fms-mobile-toggle"
      type="button"
      aria-expanded="false"
      aria-controls="fms-mobile-drawer"
      aria-label="Open navigation menu"
      class="relative inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border text-navy transition-colors hover:bg-light-section xl:hidden"
    >
      <span class="relative flex h-5 w-5 flex-col items-center justify-center">
        <span class="fms-burger-line fms-burger-top absolute h-0.5 w-5 -translate-y-1.5 rounded-full bg-navy"></span>
        <span class="fms-burger-line fms-burger-mid absolute h-0.5 w-5 rounded-full bg-navy"></span>
        <span class="fms-burger-line fms-burger-bot absolute h-0.5 w-5 translate-y-1.5 rounded-full bg-navy"></span>
      </span>
    </button>
  </div>

  <!-- Mobile backdrop & drawer -->
  <div id="fms-mobile-backdrop" aria-hidden="true" class="fixed inset-x-0 bottom-0 top-16 z-40 bg-deep-navy/45 backdrop-blur-xs xl:hidden"></div>
  <div id="fms-mobile-drawer" aria-hidden="true" class="fixed right-0 top-16 z-50 max-h-[calc(100dvh-4rem)] w-full max-w-sm overflow-y-auto border-l border-t border-border bg-white px-5 pb-8 pt-5 shadow-2xl xl:hidden">
    <nav aria-label="Mobile navigation" class="flex flex-col space-y-1">
      <?php foreach ($primary_links as $item) : ?>
        <a href="<?php echo esc_url(home_url('/' . $item['slug'] . '/')); ?>" class="rounded-lg px-3.5 py-2.5 text-base font-medium text-slate-text transition-colors hover:bg-light-section hover:text-navy">
          <?php echo esc_html($item['label']); ?>
        </a>
      <?php endforeach; ?>
      <div class="pt-2">
        <p class="px-3.5 pb-1 text-xs font-semibold uppercase tracking-wider text-slate-text/70">Resources</p>
        <div class="space-y-1 pl-2">
          <a href="<?php echo esc_url(home_url('/articles/')); ?>" class="block rounded-lg px-3.5 py-2 text-sm font-medium text-slate-text hover:bg-light-section hover:text-navy">Articles</a>
          <a href="<?php echo esc_url(home_url('/faq/')); ?>" class="block rounded-lg px-3.5 py-2 text-sm font-medium text-slate-text hover:bg-light-section hover:text-navy">FAQ</a>
        </div>
      </div>
      <div class="pt-2">
        <p class="px-3.5 pb-1 text-xs font-semibold uppercase tracking-wider text-slate-text/70">Company</p>
        <div class="space-y-1 pl-2">
          <a href="<?php echo esc_url(home_url('/about/')); ?>" class="block rounded-lg px-3.5 py-2 text-sm font-medium text-slate-text hover:bg-light-section hover:text-navy">About Us</a>
          <a href="<?php echo esc_url(home_url('/contact/')); ?>" class="block rounded-lg px-3.5 py-2 text-sm font-medium text-slate-text hover:bg-light-section hover:text-navy">Contact Us</a>
        </div>
      </div>
    </nav>
    <div class="mt-6 flex flex-col gap-2.5 border-t border-border pt-5">
      <a href="<?php echo esc_url(home_url('/credit-repair/#consultation-form')); ?>" class="btn-fintech-primary inline-flex items-center justify-center rounded-lg bg-orange px-4 py-3 text-sm font-semibold text-navy hover:bg-orange-hover">Get Started</a>
      <a href="<?php echo esc_url(home_url('/business-solutions/#partner-form')); ?>" class="btn-fintech-outline inline-flex items-center justify-center rounded-lg border-2 border-navy px-4 py-3 text-sm font-semibold text-navy hover:bg-navy hover:text-white">Partner With Us</a>
    </div>
  </div>
</header>

<main id="main-content" class="flex-1 overflow-x-clip">
