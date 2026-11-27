FixMyScore.pro — WordPress Theme Package
=========================================

This is a complete, dynamic PHP WordPress theme (not a static HTML export) containing all compiled Tailwind styles, self-hosted Poppins & Inter .woff2 fonts, logo, animations, all 11 pages + 404, FAQ JSON-LD schema, and working wp_mail() AJAX form handlers.

How to Install in WordPress:
1. Open WordPress Admin -> Appearance -> Themes -> Add New -> Upload Theme.
2. Upload `fixmyscore-pro-wordpress-theme.zip` and click "Install Now".
3. Click "Activate".
   - On activation, the theme automatically creates all pages (`/credit-repair`, `/services`, `/business-solutions`, `/how-it-works`, `/pricing`, `/faq`, `/articles`, `/about`, `/contact`, `/thank-you`, and `Home`) and assigns their templates and Front Page.
4. Go to Settings -> Permalinks, select "Post name", and click "Save Changes".
5. Recommended: Install an SMTP plugin (e.g., WP Mail SMTP) so Consultation, Partner, and Contact form submissions (`wp_mail()`) deliver reliably to your Settings -> General -> Administration Email Address.

TODO Placeholders to Review Before Launch:
- Contact details in `inc/data.php` (`fixmyscore_site_config()`).
- Free consultation length & limits in `inc/data.php` (`fixmyscore_individual_pricing_cards()`, `fixmyscore_faq_categories()`).
- B2B Service Packages contents in `inc/data.php` (`fixmyscore_agency_pricing_cards()`).
- White-label offering confirmation & privacy/cancellation legal review in `inc/data.php` and `page-pricing.php`.
- Articles content in `page-articles.php`.
