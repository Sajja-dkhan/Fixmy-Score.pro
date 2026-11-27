<?php
if (!defined('ABSPATH')) {
    exit;
}

function fixmyscore_render_rising_arrow_motif($class = 'h-64 w-80 text-white opacity-60') {
    ?>
    <svg aria-hidden="true" viewBox="0 0 360 280" fill="none" xmlns="http://www.w3.org/2000/svg" class="<?php echo esc_attr($class); ?>">
      <rect x="44" y="170" width="38" height="66" rx="6" fill="currentColor" fill-opacity="0.08" />
      <rect x="96" y="136" width="38" height="100" rx="6" fill="currentColor" fill-opacity="0.11" />
      <rect x="148" y="96" width="38" height="140" rx="6" fill="currentColor" fill-opacity="0.14" />
      <path d="M28 242C112 228 190 176 254 88" stroke="#FF6900" stroke-opacity="0.32" stroke-width="12" stroke-linecap="round" />
      <path d="M214 78L274 58L268 120L248 94L214 78Z" fill="#FF6900" fill-opacity="0.32" />
      <path d="M52 254C138 244 214 196 276 112" stroke="currentColor" stroke-opacity="0.14" stroke-width="6" stroke-linecap="round" />
    </svg>
    <?php
}

function fixmyscore_render_accuracy_banner() {
    $cfg = fixmyscore_site_config();
    ?>
    <div class="flex items-start gap-3 rounded-xl border border-navy/20 bg-light-section p-4">
      <svg class="mt-0.5 h-5 w-5 shrink-0 text-navy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>
      <p class="text-sm leading-relaxed text-navy">
        <strong class="font-semibold">Accuracy Requirement:</strong>
        <?php echo esc_html($cfg['accuracyNotice']); ?>
      </p>
    </div>
    <?php
}

function fixmyscore_render_consultation_form() {
    $states = fixmyscore_us_states();
    $input_cls = 'mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-slate-text placeholder:text-slate-text/50 transition-[border-color,box-shadow] duration-200 focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange/25';
    ?>
    <form data-fms-form="fixmyscore_consultation" novalidate class="space-y-5">
      <?php fixmyscore_render_accuracy_banner(); ?>
      <div data-form-error role="alert" class="hidden flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900">
        <span data-form-error-text></span>
      </div>
      <div class="sr-only" aria-hidden="true">
        <label for="wp-consult-hp">Leave this field empty</label>
        <input id="wp-consult-hp" name="website_hp" type="text" tabindex="-1" autocomplete="off">
      </div>
      <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label for="wp-consult-name" class="block text-sm font-semibold text-navy">Full Name <span class="text-red-700">*</span></label>
          <input id="wp-consult-name" name="name" type="text" required class="<?php echo esc_attr($input_cls); ?>" placeholder="Jordan Taylor">
          <p data-field-error="name" class="hidden mt-1.5 text-xs font-medium text-red-700"></p>
        </div>
        <div>
          <label for="wp-consult-email" class="block text-sm font-semibold text-navy">Email Address <span class="text-red-700">*</span></label>
          <input id="wp-consult-email" name="email" type="email" required class="<?php echo esc_attr($input_cls); ?>" placeholder="jordan@example.com">
          <p data-field-error="email" class="hidden mt-1.5 text-xs font-medium text-red-700"></p>
        </div>
        <div>
          <label for="wp-consult-phone" class="block text-sm font-semibold text-navy">Phone Number <span class="text-red-700">*</span></label>
          <input id="wp-consult-phone" name="phone" type="tel" required class="<?php echo esc_attr($input_cls); ?>" placeholder="(555) 234-5678">
          <p data-field-error="phone" class="hidden mt-1.5 text-xs font-medium text-red-700"></p>
        </div>
        <div>
          <label for="wp-consult-state" class="block text-sm font-semibold text-navy">State of Residence <span class="text-red-700">*</span></label>
          <select id="wp-consult-state" name="state" required class="<?php echo esc_attr($input_cls); ?>">
            <option value="">Select your state...</option>
            <?php foreach ($states as $st) : ?>
              <option value="<?php echo esc_attr($st); ?>"><?php echo esc_html($st); ?></option>
            <?php endforeach; ?>
          </select>
          <p data-field-error="state" class="hidden mt-1.5 text-xs font-medium text-red-700"></p>
        </div>
      </div>
      <div>
        <label for="wp-consult-desc" class="block text-sm font-semibold text-navy">How Can We Help? <span class="text-red-700">*</span></label>
        <textarea id="wp-consult-desc" name="description" rows="4" required class="<?php echo esc_attr($input_cls); ?>" placeholder="Briefly describe your credit goals, report discrepancies, or documentation questions..."></textarea>
        <p data-field-error="description" class="hidden mt-1.5 text-xs font-medium text-red-700"></p>
      </div>
      <div>
        <label class="flex items-start gap-3">
          <input type="checkbox" name="consent" class="mt-1 h-4 w-4 rounded border-border text-navy focus:ring-orange">
          <span class="text-xs leading-relaxed text-slate-text sm:text-sm">
            I confirm that the information submitted is accurate and reflects my genuine circumstances. I consent to FixMyScore.pro contacting me regarding my consultation request and acknowledge that FixMyScore.pro is not a law firm and does not guarantee specific outcomes.
          </span>
        </label>
        <p data-field-error="consent" class="hidden mt-1.5 text-xs font-medium text-red-700"></p>
      </div>
      <button type="submit" class="btn-fintech-primary group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3.5 text-sm font-semibold text-navy hover:bg-orange-hover sm:w-auto">
        Request Free Consultation &rarr;
      </button>
    </form>
    <?php
}

function fixmyscore_render_partner_form() {
    $services = fixmyscore_partner_service_options();
    $volumes = fixmyscore_monthly_volumes();
    $input_cls = 'mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-slate-text placeholder:text-slate-text/50 transition-[border-color,box-shadow] duration-200 focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange/25';
    ?>
    <form data-fms-form="fixmyscore_partner" novalidate class="space-y-5">
      <?php fixmyscore_render_accuracy_banner(); ?>
      <div data-form-error role="alert" class="hidden flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900">
        <span data-form-error-text></span>
      </div>
      <div class="sr-only" aria-hidden="true">
        <label for="wp-partner-hp">Leave this field empty</label>
        <input id="wp-partner-hp" name="company_fax_hp" type="text" tabindex="-1" autocomplete="off">
      </div>
      <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label for="wp-partner-company" class="block text-sm font-semibold text-navy">Company or Agency Name <span class="text-red-700">*</span></label>
          <input id="wp-partner-company" name="company" type="text" required class="<?php echo esc_attr($input_cls); ?>" placeholder="Apex Credit Advisory LLC">
          <p data-field-error="company" class="hidden mt-1.5 text-xs font-medium text-red-700"></p>
        </div>
        <div>
          <label for="wp-partner-contact" class="block text-sm font-semibold text-navy">Primary Contact Name <span class="text-red-700">*</span></label>
          <input id="wp-partner-contact" name="contact" type="text" required class="<?php echo esc_attr($input_cls); ?>" placeholder="Morgan Rivera">
          <p data-field-error="contact" class="hidden mt-1.5 text-xs font-medium text-red-700"></p>
        </div>
        <div>
          <label for="wp-partner-email" class="block text-sm font-semibold text-navy">Business Email <span class="text-red-700">*</span></label>
          <input id="wp-partner-email" name="email" type="email" required class="<?php echo esc_attr($input_cls); ?>" placeholder="morgan@apexadvisory.com">
          <p data-field-error="email" class="hidden mt-1.5 text-xs font-medium text-red-700"></p>
        </div>
        <div>
          <label for="wp-partner-website" class="block text-sm font-semibold text-navy">Company Website <span class="text-xs font-normal text-slate-text/70">(Optional)</span></label>
          <input id="wp-partner-website" name="website" type="url" class="<?php echo esc_attr($input_cls); ?>" placeholder="https://apexadvisory.com">
          <p data-field-error="website" class="hidden mt-1.5 text-xs font-medium text-red-700"></p>
        </div>
      </div>
      <fieldset>
        <legend class="text-sm font-semibold text-navy">Services Needed <span class="text-red-700">*</span></legend>
        <div class="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <?php foreach ($services as $svc) : ?>
            <label class="flex cursor-pointer items-center gap-2.5 rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-slate-text hover:border-orange/50">
              <input type="checkbox" name="servicesNeeded[]" value="<?php echo esc_attr($svc); ?>" class="h-4 w-4 rounded border-border text-navy focus:ring-orange">
              <span><?php echo esc_html($svc); ?></span>
            </label>
          <?php endforeach; ?>
        </div>
        <p data-field-error="servicesNeeded" class="hidden mt-1.5 text-xs font-medium text-red-700"></p>
      </fieldset>
      <div>
        <label for="wp-partner-volume" class="block text-sm font-semibold text-navy">Estimated Monthly File Volume <span class="text-red-700">*</span></label>
        <select id="wp-partner-volume" name="monthlyVolume" required class="<?php echo esc_attr($input_cls); ?>">
          <option value="">Select estimated monthly volume...</option>
          <?php foreach ($volumes as $vol) : ?>
            <option value="<?php echo esc_attr($vol); ?>"><?php echo esc_html($vol); ?></option>
          <?php endforeach; ?>
        </select>
        <p data-field-error="monthlyVolume" class="hidden mt-1.5 text-xs font-medium text-red-700"></p>
      </div>
      <div>
        <label for="wp-partner-message" class="block text-sm font-semibold text-navy">Workflow Details &amp; Quote Notes <span class="text-red-700">*</span></label>
        <textarea id="wp-partner-message" name="message" rows="4" required class="<?php echo esc_attr($input_cls); ?>" placeholder="Tell us about your team's current documentation process, turnaround goals, or custom package needs..."></textarea>
        <p data-field-error="message" class="hidden mt-1.5 text-xs font-medium text-red-700"></p>
      </div>
      <div>
        <label class="flex items-start gap-3">
          <input type="checkbox" name="consent" class="mt-1 h-4 w-4 rounded border-border text-navy focus:ring-orange">
          <span class="text-xs leading-relaxed text-slate-text sm:text-sm">
            I confirm that all business and client-related documentation requests submitted to FixMyScore.pro will be based strictly on accurate information and genuine circumstances, and I consent to receiving a custom quote and partnership follow-up.
          </span>
        </label>
        <p data-field-error="consent" class="hidden mt-1.5 text-xs font-medium text-red-700"></p>
      </div>
      <button type="submit" class="btn-fintech-primary group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3.5 text-sm font-semibold text-navy hover:bg-orange-hover sm:w-auto">
        Request a Partner Quote &rarr;
      </button>
    </form>
    <?php
}

function fixmyscore_render_contact_form($default_type = 'Individual Credit Repair') {
    $input_cls = 'mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-slate-text placeholder:text-slate-text/50 transition-[border-color,box-shadow] duration-200 focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange/25';
    ?>
    <form data-fms-form="fixmyscore_contact" novalidate class="space-y-5">
      <?php fixmyscore_render_accuracy_banner(); ?>
      <div data-form-error role="alert" class="hidden flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900">
        <span data-form-error-text></span>
      </div>
      <div class="sr-only" aria-hidden="true">
        <label for="wp-contact-hp">Leave this field empty</label>
        <input id="wp-contact-hp" name="alt_field_hp" type="text" tabindex="-1" autocomplete="off">
      </div>
      <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label class="block text-sm font-semibold text-navy">Your Name <span class="text-red-700">*</span></label>
          <input name="name" type="text" required class="<?php echo esc_attr($input_cls); ?>" placeholder="Alex Morgan">
          <p data-field-error="name" class="hidden mt-1.5 text-xs font-medium text-red-700"></p>
        </div>
        <div>
          <label class="block text-sm font-semibold text-navy">Email Address <span class="text-red-700">*</span></label>
          <input name="email" type="email" required class="<?php echo esc_attr($input_cls); ?>" placeholder="alex@example.com">
          <p data-field-error="email" class="hidden mt-1.5 text-xs font-medium text-red-700"></p>
        </div>
        <div>
          <label class="block text-sm font-semibold text-navy">Phone Number <span class="text-xs font-normal text-slate-text/70">(Optional)</span></label>
          <input name="phone" type="tel" class="<?php echo esc_attr($input_cls); ?>" placeholder="(555) 234-5678">
          <p data-field-error="phone" class="hidden mt-1.5 text-xs font-medium text-red-700"></p>
        </div>
        <div>
          <label class="block text-sm font-semibold text-navy">Inquiry Type <span class="text-red-700">*</span></label>
          <select name="inquiryType" required class="<?php echo esc_attr($input_cls); ?>">
            <option value="Individual Credit Repair" <?php selected($default_type, 'Individual Credit Repair'); ?>>Individual Credit Repair</option>
            <option value="Business / Agency Partnership" <?php selected($default_type, 'Business / Agency Partnership'); ?>>Business / Agency Partnership</option>
            <option value="General Question" <?php selected($default_type, 'General Question'); ?>>General Question</option>
          </select>
          <p data-field-error="inquiryType" class="hidden mt-1.5 text-xs font-medium text-red-700"></p>
        </div>
      </div>
      <div>
        <label class="block text-sm font-semibold text-navy">Message <span class="text-red-700">*</span></label>
        <textarea name="message" rows="4" required class="<?php echo esc_attr($input_cls); ?>" placeholder="How can our team assist you?"></textarea>
        <p data-field-error="message" class="hidden mt-1.5 text-xs font-medium text-red-700"></p>
      </div>
      <div>
        <label class="flex items-start gap-3">
          <input type="checkbox" name="consent" class="mt-1 h-4 w-4 rounded border-border text-navy focus:ring-orange">
          <span class="text-xs leading-relaxed text-slate-text sm:text-sm">
            I confirm that my message reflects accurate information and genuine circumstances, and I consent to FixMyScore.pro responding to my inquiry.
          </span>
        </label>
        <p data-field-error="consent" class="hidden mt-1.5 text-xs font-medium text-red-700"></p>
      </div>
      <button type="submit" class="btn-fintech-primary group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3.5 text-sm font-semibold text-navy hover:bg-orange-hover sm:w-auto">
        Send Message &rarr;
      </button>
    </form>
    <?php
}
