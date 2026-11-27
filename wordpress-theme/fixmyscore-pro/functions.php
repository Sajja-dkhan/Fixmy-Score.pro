<?php
/**
 * FixMyScore.pro Theme Functions
 */

if (!defined('ABSPATH')) {
    exit;
}

define('FIXMYSCORE_THEME_VERSION', '1.0.0');
define('FIXMYSCORE_THEME_DIR', get_template_directory());
define('FIXMYSCORE_THEME_URI', get_template_directory_uri());

require_once FIXMYSCORE_THEME_DIR . '/inc/data.php';
require_once FIXMYSCORE_THEME_DIR . '/inc/setup.php';
require_once FIXMYSCORE_THEME_DIR . '/inc/forms.php';
require_once FIXMYSCORE_THEME_DIR . '/template-parts/forms.php';
