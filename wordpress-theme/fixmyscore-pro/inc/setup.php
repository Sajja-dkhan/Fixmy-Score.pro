<?php
if (!defined('ABSPATH')) {
    exit;
}

/**
 * Enqueue self-hosted fonts, compiled Tailwind styles, and theme JavaScript.
 */
function fixmyscore_enqueue_assets() {
    wp_enqueue_style(
        'fixmyscore-fonts',
        FIXMYSCORE_THEME_URI . '/assets/css/fonts.css',
        array(),
        FIXMYSCORE_THEME_VERSION
    );

    wp_enqueue_style(
        'fixmyscore-tailwind',
        FIXMYSCORE_THEME_URI . '/assets/css/tailwind.css',
        array('fixmyscore-fonts'),
        FIXMYSCORE_THEME_VERSION
    );

    wp_enqueue_style(
        'fixmyscore-wp-motion',
        FIXMYSCORE_THEME_URI . '/assets/css/wp-motion.css',
        array('fixmyscore-tailwind'),
        FIXMYSCORE_THEME_VERSION
    );

    wp_enqueue_script(
        'fixmyscore-main',
        FIXMYSCORE_THEME_URI . '/assets/js/main.js',
        array(),
        FIXMYSCORE_THEME_VERSION,
        true
    );

    wp_localize_script('fixmyscore-main', 'FixMyScoreConfig', array(
        'ajaxUrl'     => admin_url('admin-ajax.php'),
        'nonce'       => wp_create_nonce('fixmyscore_form_nonce'),
        'thankYouUrl' => home_url('/thank-you/'),
    ));
}
add_action('wp_enqueue_scripts', 'fixmyscore_enqueue_assets');

/**
 * Theme support & SEO meta tags.
 */
function fixmyscore_theme_setup() {
    add_theme_support('title-tag');
    add_theme_support('html5', array('search-form', 'comment-form', 'gallery', 'caption', 'style', 'script'));
}
add_action('after_setup_theme', 'fixmyscore_theme_setup');

function fixmyscore_page_meta_map() {
    return array(
        'home' => array(
            'title'       => 'FixMyScore.pro | Credit Repair & Credit Documentation Services',
            'description' => 'Professional credit repair assistance and credit documentation services for individuals, companies, and agencies across the USA.',
        ),
        'credit-repair' => array(
            'title'       => 'Individual Credit Repair Assistance | FixMyScore.pro',
            'description' => 'Personalized credit report review, dispute documentation, and honest guidance for individuals across the USA. Request a free consultation.',
        ),
        'services' => array(
            'title'       => 'Our Services | FixMyScore.pro',
            'description' => 'Explore individual credit repair assistance and B2B credit documentation services from FixMyScore.pro. Request a quote for your tailored scope.',
        ),
        'business-solutions' => array(
            'title'       => 'Business Solutions & Agency Partnerships | FixMyScore.pro',
            'description' => 'Scalable B2B credit documentation, FTC Identity Theft Report assistance, bulk cycle processing, and optional white-label support for companies and agencies.',
        ),
        'how-it-works' => array(
            'title'       => 'How It Works | FixMyScore.pro',
            'description' => 'See how FixMyScore.pro works step-by-step for individuals seeking credit repair assistance and companies partnering on credit documentation.',
        ),
        'pricing' => array(
            'title'       => 'Pricing | FixMyScore.pro',
            'description' => 'Clear, written quotes for credit repair assistance and credit documentation services. Book a free consultation or request a quote.',
        ),
        'faq' => array(
            'title'       => 'FAQs | FixMyScore.pro',
            'description' => 'Answers to common questions about credit repair, disputes, agency documentation services, pricing and privacy.',
        ),
        'articles' => array(
            'title'       => 'Articles & Credit Education Resources | FixMyScore.pro',
            'description' => 'Credit education guides and documentation resources from FixMyScore.pro.',
        ),
        'about' => array(
            'title'       => 'About Us | FixMyScore.pro',
            'description' => 'Learn about FixMyScore.pro, our mission, compliance-first approach, and commitment to serving US individuals, companies, and agencies with honest credit documentation.',
        ),
        'contact' => array(
            'title'       => 'Contact Us | FixMyScore.pro',
            'description' => 'Contact FixMyScore.pro for individual credit repair consultations, B2B credit documentation quotes, or general questions.',
        ),
        'thank-you' => array(
            'title'       => 'Thank You | FixMyScore.pro',
            'description' => 'Your inquiry has been received by FixMyScore.pro.',
        ),
    );
}

function fixmyscore_document_title($title) {
    $map = fixmyscore_page_meta_map();
    if (is_front_page()) {
        return $map['home']['title'];
    }
    if (is_page()) {
        $slug = get_post_field('post_name', get_queried_object_id());
        if (isset($map[$slug])) {
            return $map[$slug]['title'];
        }
    }
    return $title;
}
add_filter('pre_get_document_title', 'fixmyscore_document_title');

function fixmyscore_output_meta_tags() {
    $map = fixmyscore_page_meta_map();
    $desc = $map['home']['description'];
    if (is_page()) {
        $slug = get_post_field('post_name', get_queried_object_id());
        if (isset($map[$slug])) {
            $desc = $map[$slug]['description'];
        }
    }
    echo '<meta name="description" content="' . esc_attr($desc) . '">' . "\n";

    if (is_page('faq')) {
        $categories = fixmyscore_faq_categories();
        $entities = array();
        foreach ($categories as $cat) {
            foreach ($cat['items'] as $item) {
                $entities[] = array(
                    '@type'          => 'Question',
                    'name'           => $item['question'],
                    'acceptedAnswer' => array(
                        '@type' => 'Answer',
                        'text'  => $item['answer'],
                    ),
                );
            }
        }
        $json_ld = array(
            '@context'   => 'https://schema.org',
            '@type'      => 'FAQPage',
            'mainEntity' => $entities,
        );
        echo '<script type="application/ld+json">' . wp_json_encode($json_ld, JSON_UNESCAPED_SLASHES) . '</script>' . "\n";
    }
}
add_action('wp_head', 'fixmyscore_output_meta_tags', 5);

/**
 * Automatically create all FixMyScore.pro pages and set Front Page on theme activation.
 */
function fixmyscore_create_pages_on_activation() {
    $pages = array(
        'home'               => array('title' => 'Home', 'template' => ''),
        'credit-repair'      => array('title' => 'Credit Repair', 'template' => 'page-credit-repair.php'),
        'services'           => array('title' => 'Our Services', 'template' => 'page-services.php'),
        'business-solutions' => array('title' => 'Business Solutions', 'template' => 'page-business-solutions.php'),
        'how-it-works'       => array('title' => 'How It Works', 'template' => 'page-how-it-works.php'),
        'pricing'            => array('title' => 'Pricing', 'template' => 'page-pricing.php'),
        'faq'                => array('title' => 'FAQ', 'template' => 'page-faq.php'),
        'articles'           => array('title' => 'Articles', 'template' => 'page-articles.php'),
        'about'              => array('title' => 'About Us', 'template' => 'page-about.php'),
        'contact'            => array('title' => 'Contact Us', 'template' => 'page-contact.php'),
        'thank-you'          => array('title' => 'Thank You', 'template' => 'page-thank-you.php'),
    );

    $home_id = 0;

    foreach ($pages as $slug => $cfg) {
        $existing = get_page_by_path($slug);
        if ($existing) {
            $page_id = $existing->ID;
        } else {
            $page_id = wp_insert_post(array(
                'post_title'   => $cfg['title'],
                'post_name'    => $slug,
                'post_status'  => 'publish',
                'post_type'    => 'page',
                'post_content' => '',
            ));
        }

        if ($page_id && !is_wp_error($page_id) && !empty($cfg['template'])) {
            update_post_meta($page_id, '_wp_page_template', $cfg['template']);
        }

        if ($slug === 'home' && $page_id && !is_wp_error($page_id)) {
            $home_id = $page_id;
        }
    }

    if ($home_id) {
        update_option('show_on_front', 'page');
        update_option('page_on_front', $home_id);
    }

    flush_rewrite_rules();
}
add_action('after_switch_theme', 'fixmyscore_create_pages_on_activation');
