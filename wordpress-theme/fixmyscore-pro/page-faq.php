<?php
/**
 * Template Name: FAQ
 */
get_header();

$categories = fixmyscore_faq_categories();
?>

<section class="relative overflow-hidden bg-navy bg-navy-grid text-white">
  <div class="animate-float-slow pointer-events-none absolute -right-10 bottom-0">
    <?php fixmyscore_render_rising_arrow_motif('h-64 w-80 text-white opacity-60'); ?>
  </div>
  <div class="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
    <div class="mx-auto max-w-3xl text-center">
      <span class="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-deep-navy/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange">Knowledge Base</span>
      <h1 class="mt-5 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl">Frequently Asked Questions</h1>
      <p class="animate-hero-sub mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
        Clear, transparent answers about credit repair, dispute timelines, agency documentation services, pricing terms, and privacy.
      </p>
      <div class="mx-auto mt-8 max-w-xl">
        <label for="faq-live-search" class="sr-only">Search frequently asked questions</label>
        <div class="relative">
          <input
            id="faq-live-search"
            type="search"
            placeholder="Search questions (e.g. consultation, FTC, cancel, guarantee)..."
            class="w-full rounded-xl border border-white/20 bg-white py-3.5 pl-4 pr-11 text-sm text-slate-text shadow-lg placeholder:text-slate-text/55 focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange/40"
          >
          <button id="faq-search-clear" type="button" aria-label="Clear search" class="hidden absolute right-3 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-semibold text-navy hover:bg-light-section">Clear</button>
        </div>
      </div>
    </div>
  </div>
</section>

<div data-tab-group>
  <div id="faq-sticky-tabs" class="sticky top-16 z-30 border-b border-border bg-white/95 backdrop-blur-md">
    <div class="mx-auto max-w-5xl px-4 py-3 sm:px-6 lg:px-8">
      <div role="tablist" aria-label="FAQ categories" class="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
        <?php foreach ($categories as $idx => $cat) : $sel = ($idx === 0); ?>
          <button
            type="button"
            role="tab"
            aria-selected="<?php echo $sel ? 'true' : 'false'; ?>"
            data-tab-target="<?php echo esc_attr($cat['id']); ?>"
            class="rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm <?php echo $sel ? 'bg-navy text-white shadow-sm' : 'text-slate-text hover:bg-light-section hover:text-navy'; ?>"
          >
            <?php echo esc_html($cat['label']); ?>
          </button>
        <?php endforeach; ?>
      </div>
    </div>
  </div>

  <section class="bg-light-section py-14 sm:py-18">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <div id="faq-tabbed-container">
        <?php foreach ($categories as $idx => $cat) : $sel = ($idx === 0); ?>
          <div data-tab-panel="<?php echo esc_attr($cat['id']); ?>" class="<?php echo $sel ? '' : 'hidden'; ?>">
            <div class="mb-6 flex items-center justify-between">
              <h2 class="font-heading text-2xl font-bold text-navy"><?php echo esc_html($cat['label']); ?></h2>
              <span class="text-xs font-medium text-slate-text/75"><?php echo esc_html(count($cat['items'])); ?> questions</span>
            </div>
            <div data-accordion class="space-y-3">
              <?php foreach ($cat['items'] as $q_idx => $item) : $open = ($q_idx === 0); ?>
                <div id="<?php echo esc_attr($item['id']); ?>" data-accordion-item class="scroll-mt-28 overflow-hidden rounded-xl border border-border bg-white">
                  <div class="flex items-stretch">
                    <h3 class="flex-1">
                      <button type="button" data-accordion-trigger aria-expanded="<?php echo $open ? 'true' : 'false'; ?>" class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-base font-semibold text-navy hover:bg-light-section sm:px-6">
                        <span><?php echo esc_html($item['question']); ?></span>
                        <svg class="fms-faq-chevron h-5 w-5 shrink-0 text-navy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
                      </button>
                    </h3>
                    <button type="button" data-copy-anchor="<?php echo esc_attr($item['id']); ?>" aria-label="Copy link" class="inline-flex shrink-0 items-center gap-1 border-l border-border/60 px-3 text-xs font-medium text-slate-text/75 hover:bg-light-section hover:text-navy">
                      <span>#</span>
                      <span data-copied-label class="hidden text-navy">Copied</span>
                    </button>
                  </div>
                  <div data-accordion-panel class="<?php echo $open ? '' : 'hidden'; ?> border-t border-border/70 bg-light-section/50 px-5 py-4 text-sm leading-relaxed text-slate-text sm:px-6">
                    <?php echo esc_html($item['answer']); ?>
                  </div>
                </div>
              <?php endforeach; ?>
            </div>
          </div>
        <?php endforeach; ?>
      </div>

      <!-- Live Search Results Container -->
      <div id="faq-search-results" class="hidden space-y-8">
        <p class="text-sm font-medium text-slate-text">Showing results for &ldquo;<strong id="faq-search-query-label" class="text-navy"></strong>&rdquo;</p>
        <div id="faq-search-empty" class="hidden rounded-2xl border border-border bg-white p-8 text-center">
          <p class="font-heading text-lg font-semibold text-navy">No matching questions found</p>
          <button id="faq-search-reset" type="button" class="btn-fintech-primary mt-5 inline-flex items-center rounded-lg bg-orange px-5 py-2.5 text-sm font-semibold text-navy">Reset Search</button>
        </div>
        <?php foreach ($categories as $cat) : ?>
          <div data-search-cat class="space-y-3">
            <h2 class="font-heading text-xl font-bold text-navy"><?php echo esc_html($cat['label']); ?></h2>
            <div data-accordion class="space-y-3">
              <?php foreach ($cat['items'] as $item) : ?>
                <div data-search-item data-search-text="<?php echo esc_attr($item['question'] . ' ' . $item['answer']); ?>" data-accordion-item class="overflow-hidden rounded-xl border border-border bg-white">
                  <h3>
                    <button type="button" data-accordion-trigger aria-expanded="true" class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-base font-semibold text-navy hover:bg-light-section sm:px-6">
                      <span><?php echo esc_html($item['question']); ?></span>
                      <svg class="fms-faq-chevron h-5 w-5 shrink-0 text-navy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
                    </button>
                  </h3>
                  <div data-accordion-panel class="border-t border-border/70 bg-light-section/50 px-5 py-4 text-sm leading-relaxed text-slate-text sm:px-6">
                    <?php echo esc_html($item['answer']); ?>
                  </div>
                </div>
              <?php endforeach; ?>
            </div>
          </div>
        <?php endforeach; ?>
      </div>
    </div>
  </section>
</div>

<section class="bg-white py-16">
  <div class="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
    <div class="rounded-2xl border border-border bg-navy p-8 text-white sm:p-12">
      <h2 class="font-heading text-2xl font-bold text-white sm:text-3xl">Still have questions?</h2>
      <p class="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">Reach out to our team for straightforward answers about individual credit assistance, agency partnerships, or written pricing terms.</p>
      <div class="mt-7 flex flex-col justify-center gap-3.5 sm:flex-row">
        <a href="<?php echo esc_url(home_url('/contact/')); ?>" class="btn-fintech-primary inline-flex items-center justify-center rounded-lg bg-orange px-6 py-3.5 text-sm font-semibold text-navy hover:bg-orange-hover">Contact Us &rarr;</a>
        <a href="<?php echo esc_url(home_url('/pricing/')); ?>" class="btn-fintech-outline inline-flex items-center justify-center rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20">View Pricing</a>
      </div>
    </div>
  </div>
</section>

<?php get_footer(); ?>
