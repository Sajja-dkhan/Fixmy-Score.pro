<?php
if (!defined('ABSPATH')) {
    exit;
}

function fixmyscore_site_config() {
    return array(
        'brandName'      => 'FixMyScore.pro',
        'tagline'        => 'Your Credit. Your Future. Our Commitment.',
        'disclaimer'     => 'FixMyScore.pro is not a law firm and does not provide legal advice. Results vary by individual circumstances and no specific outcome or score increase is guaranteed.',
        'accuracyNotice' => 'Please provide accurate information only. Our services are based on your genuine circumstances.',
        'contact'        => array(
            // TODO: Replace remaining placeholder contact details with verified company information
            'email'             => 'info@fixmyscore.pro',
            'partnershipsEmail' => 'info@fixmyscore.pro',
            'phone'             => 'TODO: (800) 555-0199',
            'address'           => 'TODO: 100 Business Center Dr, Suite 200, Wilmington, DE 19801',
            'hours'             => 'TODO: Mon–Fri, 9:00 AM – 6:00 PM EST',
        ),
    );
}

function fixmyscore_us_states() {
    return array(
        'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut',
        'Delaware', 'District of Columbia', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois',
        'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts',
        'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada',
        'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota',
        'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina',
        'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington',
        'West Virginia', 'Wisconsin', 'Wyoming',
    );
}

function fixmyscore_monthly_volumes() {
    return array(
        '1–25 files per month',
        '26–100 files per month',
        '101–250 files per month',
        '250+ files per month',
        'Just getting started / Custom',
    );
}

function fixmyscore_partner_service_options() {
    return array(
        'Consumer Dispute Documentation',
        'Credit Report Audit Summaries',
        'FTC Identity Theft Report Assistance',
        'Debt Validation & Creditor Correspondence',
        'Bulk Cycle Documentation Processing',
        'White-Label Support (Optional)',
        'Custom Documentation Package',
    );
}

function fixmyscore_individual_services() {
    return array(
        array(
            'title'       => 'Credit Report Review & Audit Assistance',
            'description' => 'Line-by-line review of your consumer credit reports to flag inaccuracies, outdated entries, duplicate accounts, and reporting inconsistencies.',
        ),
        array(
            'title'       => 'Inaccurate & Unverifiable Dispute Documentation',
            'description' => 'Custom-prepared dispute documentation requesting verification or correction of inaccurate, incomplete, or unverifiable reporting items.',
        ),
        array(
            'title'       => 'Collections & Charge-Off Review Letters',
            'description' => 'Structured correspondence and validation documentation for collection accounts and charge-offs showing questionable balances, dates, or ownership details.',
        ),
        array(
            'title'       => 'Late Payment & Account Status Verification',
            'description' => 'Targeted review and creditor correspondence when payment histories, account statuses, or balances appear misreported or inconsistent.',
        ),
        array(
            'title'       => 'Unauthorized Hard Inquiry Documentation',
            'description' => 'Audit and documentation preparation for unfamiliar or unauthorized credit inquiries so you can formally request verification or removal.',
        ),
        array(
            'title'       => 'Identity Theft & Fraud Documentation Support',
            'description' => 'Guided organization of identity theft documentation, supporting statements, and FTC Identity Theft Report preparation based strictly on genuine events.',
        ),
        array(
            'title'       => 'Ongoing Dispute Tracking & Next-Step Guidance',
            'description' => 'Clear cycle-by-cycle tracking of responses received and practical guidance on maintaining organized records and healthy credit habits.',
        ),
    );
}

function fixmyscore_business_services() {
    return array(
        array(
            'title'       => 'Consumer Dispute Letter Preparation',
            'description' => 'Professionally structured dispute documentation prepared from your client intake records and genuine supporting evidence.',
            'optional'    => false,
        ),
        array(
            'title'       => 'Multi-Report Audit & Discrepancy Summaries',
            'description' => 'Clean, organized audit breakdowns highlighting inconsistent tradelines, dates, balances, and reporting anomalies for client review.',
            'optional'    => false,
        ),
        array(
            'title'       => 'FTC Identity Theft Report Assistance',
            'description' => 'Structured documentation assistance for legitimate identity theft cases, ensuring reports reflect accurate, client-verified facts only.',
            'optional'    => false,
        ),
        array(
            'title'       => 'Debt Validation & Creditor Correspondence',
            'description' => 'Prepared validation requests and creditor follow-up documentation aligned with your agency\'s compliance workflow.',
            'optional'    => false,
        ),
        array(
            'title'       => 'Goodwill & Account Review Drafting',
            'description' => 'Custom-written correspondence tailored to specific client account circumstances where appropriate documentation is warranted.',
            'optional'    => false,
        ),
        array(
            'title'       => 'Unauthorized Inquiry Documentation',
            'description' => 'Standardized documentation packets to help clients address unverified or unfamiliar credit inquiries cleanly.',
            'optional'    => false,
        ),
        array(
            'title'       => 'Client Onboarding & Intake Packaging',
            'description' => 'Structured checklists and file-readiness reviews that reduce back-and-forth during your client onboarding stage.',
            'optional'    => false,
        ),
        array(
            'title'       => 'Bulk Dispute Cycle Processing',
            'description' => 'Consistent, scalable monthly round preparation for growing agencies managing recurring client documentation cycles.',
            'optional'    => false,
        ),
        array(
            'title'       => 'White-Label Documentation Support',
            'description' => 'Seamless behind-the-scenes documentation preparation branded to match your agency\'s client experience.',
            'optional'    => true,
        ),
        array(
            'title'       => 'Custom Agency Workflow Packages',
            'description' => 'Tailored turnaround schedules, file formatting, and dedicated intake coordination built around your company\'s operations.',
            'optional'    => false,
        ),
        array(
            'title'       => 'Virtual Assistant for Credit Repair Businesses',
            'description' => 'I provide reliable virtual assistant services for credit repair companies, including credit report analysis, dispute processing, CRM management, client onboarding, data entry, email management, and administrative support. I help credit repair businesses manage daily operations, organize client records, and streamline their workflow efficiently.',
            'optional'    => false,
        ),
    );
}

function fixmyscore_why_choose_items() {
    return array(
        array(
            'title'       => 'Dual B2C & B2B Expertise',
            'description' => 'Dedicated workflows built both for individuals navigating personal credit challenges and agencies needing reliable documentation support.',
            'icon'        => 'layers',
        ),
        array(
            'title'       => 'Genuine, Fact-Based Documentation',
            'description' => 'Every letter, audit summary, and identity theft documentation packet is grounded strictly in accurate facts and your real circumstances.',
            'icon'        => 'file-check',
        ),
        array(
            'title'       => 'Honest Expectations, Zero Hype',
            'description' => 'No unrealistic promises or guaranteed score jumps. We explain what can and cannot be addressed under US consumer credit laws.',
            'icon'        => 'shield-check',
        ),
        array(
            'title'       => 'Structured, Organized Process',
            'description' => 'Clear intake checklists, organized document cycles, and transparent milestone tracking from initial review through ongoing follow-ups.',
            'icon'        => 'clipboard-list',
        ),
        array(
            'title'       => 'Scalable Agency Support',
            'description' => 'Flexible bulk, custom, and optional white-label documentation workflows designed to expand your firm\'s capacity without compromising quality.',
            'icon'        => 'building',
        ),
        array(
            'title'       => 'US-Wide Service Coverage',
            'description' => 'Supporting consumers, advisors, and partner agencies across all 50 states with organized, tailored documentation assistance.',
            'icon'        => 'map-pin',
        ),
    );
}

function fixmyscore_business_audiences() {
    return array(
        array(
            'title'       => 'Credit Repair Agencies',
            'description' => 'Expand back-office documentation capacity and streamline recurring dispute cycles without adding internal overhead.',
        ),
        array(
            'title'       => 'Financial & Debt Advisors',
            'description' => 'Equip clients who need organized credit documentation alongside broader budgeting and financial recovery plans.',
        ),
        array(
            'title'       => 'Mortgage, Auto & Real Estate Teams',
            'description' => 'Give prospective buyers with credit report errors a structured path to review and address inaccurate documentation.',
        ),
        array(
            'title'       => 'Legal, Tax & Compliance Practices',
            'description' => 'Reliable, fact-based credit documentation and identity theft packet organization to support client case files.',
        ),
    );
}

function fixmyscore_format_price($price, $fallback) {
    if (is_numeric($price)) {
        $num = floatval($price);
        $decimals = (floor($num) == $num) ? 0 : 2;
        return '$' . number_format($num, $decimals);
    }
    return $fallback;
}

function fixmyscore_individual_pricing_cards() {
    return array(
        array(
            'id'            => 'free-consultation',
            'title'         => 'Free Initial Credit Consultation',
            'price'         => null,
            'fallbackLabel' => 'Free',
            'description'   => 'A first conversation to understand your situation and goals.',
            'includes'      => array(
                'A review of your goals and main concerns',
                'An overview of what can and cannot be done',
                'Clear next steps',
                'No obligation',
            ),
            // TODO: confirm consultation length and any limits, then state them on the page.
            'todoNote'      => 'TODO: Confirm consultation length and any limits, then state them here.',
            'buttonLabel'   => 'Book a Free Consultation',
            'buttonHref'    => home_url('/credit-repair/#consultation-form'),
        ),
        array(
            'id'            => 'credit-report-review',
            'title'         => 'Credit Report Review',
            'price'         => null,
            'fallbackLabel' => 'Pricing provided after consultation',
            'description'   => 'A careful review of your credit reports with the main findings explained.',
            'includes'      => array(
                'Review of all three credit reports',
                'Identification of possible errors and negative items',
                'Plain-language summary',
                'Recommended next steps',
            ),
            'buttonLabel'   => 'Request a Review',
            'buttonHref'    => home_url('/credit-repair/#consultation-form'),
        ),
        array(
            'id'            => 'personalized-credit-assistance',
            'title'         => 'Personalized Credit Assistance',
            'price'         => null,
            'fallbackLabel' => 'Pricing provided after consultation',
            'description'   => 'Ongoing support shaped around your report and your goals.',
            'includes'      => array(
                'Dispute assistance for inaccurate, incomplete or unverifiable items',
                'Collection account and late payment review',
                'Personalized improvement guidance',
                'Credit education',
            ),
            'buttonLabel'   => 'Get Started',
            'buttonHref'    => home_url('/credit-repair/#consultation-form'),
        ),
    );
}

function fixmyscore_agency_pricing_cards() {
    return array(
        array(
            'id'            => 'agency-partnership-program',
            'title'         => 'Agency Partnership Program',
            'price'         => null,
            'fallbackLabel' => 'Custom quote',
            'description'   => 'A working relationship for agencies and professionals who need a dependable documentation partner.',
            'includes'      => array(
                'Onboarding call',
                'Agreed scope and formats',
                'Consistent quality checks',
                'Secure delivery',
            ),
            'buttonLabel'   => 'Partner With Us',
            'buttonHref'    => home_url('/business-solutions/#partner-form'),
        ),
        array(
            'id'            => 'bulk-documentation-services',
            'title'         => 'Bulk Documentation Services',
            'price'         => null,
            'fallbackLabel' => 'Custom quote',
            'description'   => 'Documentation support for agencies handling multiple client files.',
            'includes'      => array(
                'Volume-based scope',
                'Consistent formatting',
                'Scheduled turnaround',
            ),
            'buttonLabel'   => 'Request a Quote',
            'buttonHref'    => home_url('/business-solutions/#partner-form'),
        ),
        array(
            'id'            => 'custom-letter-preparation',
            'title'         => 'Custom Letter Preparation',
            'price'         => null,
            'fallbackLabel' => 'Custom quote',
            'description'   => 'Letters prepared to your requirements and format.',
            'includes'      => array(
                'Dispute, collection, late payment, bureau, debt validation and goodwill letters',
                'Your branding and format where agreed',
            ),
            'buttonLabel'   => 'Contact Our Team',
            'buttonHref'    => home_url('/contact/'),
        ),
        array(
            'id'            => 'b2b-service-packages',
            'title'         => 'B2B Service Packages',
            'price'         => null,
            'fallbackLabel' => 'Custom quote',
            'description'   => 'Defined service bundles for business clients.',
            'includes'      => array(
                'Package contents to be supplied (TODO)',
            ),
            // TODO: Supply defined B2B service package contents.
            'todoNote'      => 'TODO: Package contents to be supplied.',
            'buttonLabel'   => 'Request Details',
            'buttonHref'    => home_url('/business-solutions/#partner-form'),
        ),
    );
}

function fixmyscore_faq_categories() {
    return array(
        array(
            'id'    => 'general',
            'label' => 'General',
            'items' => array(
                array(
                    'id'       => 'what-is-credit-repair',
                    'question' => 'What is credit repair?',
                    'answer'   => 'Credit repair means reviewing your credit reports for information that may be inaccurate, incomplete or unverifiable, and disputing it with the credit bureaus or the companies that reported it. It also includes learning habits that support healthier credit over time.',
                ),
                array(
                    'id'       => 'can-accurate-negative-items-be-removed',
                    'question' => 'Can accurate negative items be removed?',
                    'answer'   => 'No. Accurate and verifiable negative information generally cannot be legally removed before it ages off your report. Our work focuses on information that is inaccurate, incomplete or cannot be verified.',
                ),
                array(
                    'id'       => 'do-you-guarantee-results',
                    'question' => 'Do you guarantee results?',
                    'answer'   => 'No. No credit repair company can legally guarantee specific results or score increases. Outcomes depend on your individual circumstances and on what is found in your reports.',
                ),
                array(
                    'id'       => 'how-long-does-it-take',
                    'question' => 'How long does it take?',
                    'answer'   => 'It varies. Credit bureaus generally have about 8 days to investigate a dispute, and in some cases up to 10 days. A full plan can take several months depending on your situation. We give you an honest timeline after reviewing your reports.',
                ),
                array(
                    'id'       => 'are-you-a-law-firm',
                    'question' => 'Are you a law firm?',
                    'answer'   => 'No. FixMyScore.pro is not a law firm and does not provide legal advice.',
                ),
                array(
                    'id'       => 'can-i-do-this-myself',
                    'question' => 'Can I do this myself?',
                    'answer'   => 'Yes. You have the right to dispute errors directly with the credit bureaus at no cost. We offer organized support, documentation and guidance for people who prefer professional help.',
                ),
            ),
        ),
        array(
            'id'    => 'for-individuals',
            'label' => 'For Individuals',
            'items' => array(
                array(
                    'id'       => 'who-is-this-service-for',
                    'question' => 'Who is this service for?',
                    'answer'   => 'People with low credit scores, collection accounts, late payments or possible errors on their credit reports, and anyone who wants a practical plan to improve their credit.',
                ),
                array(
                    'id'       => 'what-happens-in-the-free-consultation',
                    'question' => 'What happens in the free consultation?',
                    'answer'   => 'We listen to your situation and goals, explain what we can and cannot do, and outline next steps. There is no obligation. (TODO confirm limits of the free consultation.)',
                ),
                array(
                    'id'       => 'what-do-i-need-to-get-started',
                    'question' => 'What do I need to get started?',
                    'answer'   => 'Your credit reports (you can request free reports at AnnualCreditReport.com), basic personal details, and any letters you received from creditors or collectors.',
                ),
                array(
                    'id'       => 'will-my-credit-score-go-up',
                    'question' => 'Will my credit score go up?',
                    'answer'   => 'We cannot promise a specific result. Scores respond to many factors, such as payment history and how much of your available credit you use. We help you understand your reports and take sensible next steps.',
                ),
                array(
                    'id'       => 'do-you-help-with-collection-accounts',
                    'question' => 'Do you help with collection accounts?',
                    'answer'   => 'Yes. We review collection accounts and explain your options, including how to request validation of a debt.',
                ),
            ),
        ),
        array(
            'id'    => 'for-agencies',
            'label' => 'For Agencies',
            'items' => array(
                array(
                    'id'       => 'do-you-work-with-agencies-and-companies',
                    'question' => 'Do you work with agencies and companies?',
                    'answer'   => 'Yes. We offer an Agency Partnership Program, bulk documentation services, custom letter preparation and B2B service packages.',
                ),
                array(
                    'id'       => 'do-you-assist-with-ftc-identity-theft-reports',
                    'question' => 'Do you assist with FTC identity theft reports?',
                    'answer'   => 'Only where the client\'s circumstances are genuine and the information is accurate. We help organize the facts. The client reviews every statement and submits the report under their own name. If a situation does not involve genuine identity theft, no identity theft report is prepared.',
                ),
                array(
                    'id'       => 'can-you-prepare-documents-under-our-brand',
                    'question' => 'Can you prepare documents under our brand?',
                    'answer'   => 'Please contact us to ask about white-label options. (TODO confirm whether white-label is offered before publishing.)',
                ),
                array(
                    'id'       => 'how-does-the-agency-workflow-work',
                    'question' => 'How does the agency workflow work?',
                    'answer'   => 'You submit a request through the partner form, we agree the scope and format, prepare documents from your accurate client information, run a quality check, and deliver the finished documents securely.',
                ),
                array(
                    'id'       => 'is-client-information-kept-confidential',
                    'question' => 'Is client information kept confidential?',
                    'answer'   => 'Yes, we treat client information as confidential and use it only to provide the agreed services. See our Privacy Policy.',
                ),
            ),
        ),
        array(
            'id'    => 'pricing-and-payments',
            'label' => 'Pricing and Payments',
            'items' => array(
                array(
                    'id'       => 'how-much-does-it-cost',
                    'question' => 'How much does it cost?',
                    'answer'   => 'It depends on your situation or, for agencies, your volume and requirements. We give you clear written terms before any work begins.',
                ),
                array(
                    'id'       => 'will-i-sign-a-contract',
                    'question' => 'Will I sign a contract?',
                    'answer'   => 'Yes. You receive a written agreement that explains the services, fees, timelines and your cancellation rights before services begin.',
                ),
                array(
                    'id'       => 'can-i-cancel',
                    'question' => 'Can I cancel?',
                    'answer'   => 'Yes. Where required by federal law you have the right to cancel within three business days. See our Cancellation Policy.',
                ),
                array(
                    'id'       => 'when-do-i-pay',
                    'question' => 'When do I pay?',
                    'answer'   => 'Payment terms follow applicable federal and state law and are set out in your written agreement. (TODO attorney to confirm payment timing wording.)',
                ),
            ),
        ),
        array(
            'id'    => 'privacy-and-security',
            'label' => 'Privacy and Security',
            'items' => array(
                array(
                    'id'       => 'how-do-you-protect-my-information',
                    'question' => 'How do you protect my information?',
                    'answer'   => 'We use secure connections, limit access to the people who need it, and use your information only to provide your services. See our Privacy Policy. (TODO confirm actual security practices.)',
                ),
                array(
                    'id'       => 'do-you-sell-my-personal-information',
                    'question' => 'Do you sell my personal information?',
                    'answer'   => '(TODO CONFIRM BEFORE PUBLISHING. Default wording: We do not sell your personal information.)',
                ),
                array(
                    'id'       => 'can-i-ask-you-to-delete-my-information',
                    'question' => 'Can I ask you to delete my information?',
                    'answer'   => 'Depending on where you live, you may have the right to request access to or deletion of your personal information. Contact us and we will explain the process.',
                ),
            ),
        ),
    );
}

function fixmyscore_credit_repair_faqs() {
    return array(
        array(
            'question' => 'Can FixMyScore.pro guarantee a specific credit score increase?',
            'answer'   => 'No. No legitimate company can guarantee a specific credit score increase or the removal of specific items. Outcomes depend on your unique credit profile, the accuracy of reported data, and how creditors and credit reporting agencies respond to verified documentation.',
        ),
        array(
            'question' => 'Can accurate negative items be removed from my credit report?',
            'answer'   => 'Accurate, verifiable, and timely information generally cannot be legally removed before the standard reporting period ends. Our focus is identifying genuinely inaccurate, incomplete, outdated, or unverifiable entries and preparing organized documentation to address them.',
        ),
        array(
            'question' => 'How does the free consultation work?',
            'answer'   => 'After you submit the consultation form, a specialist reviews the details you provided, discusses your goals and credit concerns, explains what documentation services fit your situation, and provides a clear next-step overview with no obligation.',
        ),
        array(
            'question' => 'Do you provide legal advice or act as a law firm?',
            'answer'   => 'No. FixMyScore.pro is not a law firm and does not provide legal advice or legal representation. We provide credit repair assistance and credit documentation services.',
        ),
        array(
            'question' => 'What information do I need to get started?',
            'answer'   => 'You only need basic contact details and an honest summary of your goals during the initial consultation. All services are strictly based on accurate information and your genuine circumstances.',
        ),
    );
}
