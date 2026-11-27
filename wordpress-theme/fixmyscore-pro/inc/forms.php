<?php
if (!defined('ABSPATH')) {
    exit;
}

/**
 * WordPress AJAX handlers for Consultation, Partner, and Contact forms.
 * Uses nonce verification, honeypot protection, server validation, and wp_mail().
 */
function fixmyscore_send_intake_email($subject, $reply_to, $lines) {
    $to = get_option('admin_email');
    // TODO: Optionally override recipient email via WordPress Settings -> General -> Administration Email Address
    $headers = array(
        'Content-Type: text/plain; charset=UTF-8',
    );
    if (is_email($reply_to)) {
        $headers[] = 'Reply-To: ' . sanitize_email($reply_to);
    }
    return wp_mail($to, $subject, implode("\n", $lines), $headers);
}

function fixmyscore_ajax_consultation() {
    if (!check_ajax_referer('fixmyscore_form_nonce', 'nonce', false)) {
        wp_send_json_error(array('message' => 'Security check failed. Please refresh and try again.'), 403);
    }

    $hp = isset($_POST['website_hp']) ? sanitize_text_field(wp_unslash($_POST['website_hp'])) : '';
    if (!empty($hp)) {
        wp_send_json_success(array('redirect' => add_query_arg('type', 'consultation', home_url('/thank-you/'))));
    }

    $name        = isset($_POST['name']) ? sanitize_text_field(wp_unslash($_POST['name'])) : '';
    $email       = isset($_POST['email']) ? sanitize_email(wp_unslash($_POST['email'])) : '';
    $phone       = isset($_POST['phone']) ? sanitize_text_field(wp_unslash($_POST['phone'])) : '';
    $state       = isset($_POST['state']) ? sanitize_text_field(wp_unslash($_POST['state'])) : '';
    $description = isset($_POST['description']) ? sanitize_textarea_field(wp_unslash($_POST['description'])) : '';
    $consent     = isset($_POST['consent']) && $_POST['consent'] === 'true';

    $errors = array();
    if (mb_strlen($name) < 2) {
        $errors['name'] = 'Please enter your full name (at least 2 characters).';
    }
    if (!is_email($email)) {
        $errors['email'] = 'Please enter a valid email address.';
    }
    if (!preg_match('/^[+]?[\d\s().-]{7,20}$/', $phone)) {
        $errors['phone'] = 'Please enter a valid US phone number.';
    }
    if (mb_strlen($state) < 2) {
        $errors['state'] = 'Please select your state of residence.';
    }
    if (mb_strlen($description) < 15) {
        $errors['description'] = 'Please share a brief overview of your goals or credit concerns (at least 15 characters).';
    }
    if (!$consent) {
        $errors['consent'] = 'You must agree to the accuracy and communication consent statement.';
    }

    if (!empty($errors)) {
        wp_send_json_error(array(
            'message' => 'Please review the highlighted fields and try again.',
            'errors'  => $errors,
        ), 400);
    }

    $sent = fixmyscore_send_intake_email(
        "New Individual Consultation Request — {$name} ({$state})",
        $email,
        array(
            'New Individual Consultation Request (FixMyScore.pro)',
            "Name: {$name}",
            "Email: {$email}",
            "Phone: {$phone}",
            "State: {$state}",
            "Description: {$description}",
            'Consent Given: Yes',
        )
    );

    if (!$sent) {
        wp_send_json_error(array('message' => 'Unable to send your request right now. Please try again shortly.'), 500);
    }

    wp_send_json_success(array(
        'redirect' => add_query_arg('type', 'consultation', home_url('/thank-you/')),
    ));
}
add_action('wp_ajax_fixmyscore_consultation', 'fixmyscore_ajax_consultation');
add_action('wp_ajax_nopriv_fixmyscore_consultation', 'fixmyscore_ajax_consultation');

function fixmyscore_ajax_partner() {
    if (!check_ajax_referer('fixmyscore_form_nonce', 'nonce', false)) {
        wp_send_json_error(array('message' => 'Security check failed. Please refresh and try again.'), 403);
    }

    $hp = isset($_POST['company_fax_hp']) ? sanitize_text_field(wp_unslash($_POST['company_fax_hp'])) : '';
    if (!empty($hp)) {
        wp_send_json_success(array('redirect' => add_query_arg('type', 'partner', home_url('/thank-you/'))));
    }

    $company        = isset($_POST['company']) ? sanitize_text_field(wp_unslash($_POST['company'])) : '';
    $contact        = isset($_POST['contact']) ? sanitize_text_field(wp_unslash($_POST['contact'])) : '';
    $email          = isset($_POST['email']) ? sanitize_email(wp_unslash($_POST['email'])) : '';
    $website        = isset($_POST['website']) ? esc_url_raw(wp_unslash($_POST['website'])) : '';
    $monthlyVolume  = isset($_POST['monthlyVolume']) ? sanitize_text_field(wp_unslash($_POST['monthlyVolume'])) : '';
    $message        = isset($_POST['message']) ? sanitize_textarea_field(wp_unslash($_POST['message'])) : '';
    $servicesNeeded = isset($_POST['servicesNeeded']) && is_array($_POST['servicesNeeded'])
        ? array_map('sanitize_text_field', wp_unslash($_POST['servicesNeeded']))
        : array();
    $consent        = isset($_POST['consent']) && $_POST['consent'] === 'true';

    $errors = array();
    if (mb_strlen($company) < 2) {
        $errors['company'] = 'Please enter your company or agency name.';
    }
    if (mb_strlen($contact) < 2) {
        $errors['contact'] = 'Please enter a primary contact name.';
    }
    if (!is_email($email)) {
        $errors['email'] = 'Please enter a valid business email address.';
    }
    if (empty($servicesNeeded)) {
        $errors['servicesNeeded'] = 'Please select at least one service you are interested in.';
    }
    if (mb_strlen($monthlyVolume) < 2) {
        $errors['monthlyVolume'] = 'Please select an estimated monthly volume.';
    }
    if (mb_strlen($message) < 15) {
        $errors['message'] = 'Please describe your agency workflow or documentation requirements (at least 15 characters).';
    }
    if (!$consent) {
        $errors['consent'] = 'You must agree to the accuracy and partnership communication consent statement.';
    }

    if (!empty($errors)) {
        wp_send_json_error(array(
            'message' => 'Please review the highlighted fields and try again.',
            'errors'  => $errors,
        ), 400);
    }

    $services_list = implode(', ', $servicesNeeded);
    $sent = fixmyscore_send_intake_email(
        "New Business Partner Inquiry — {$company} ({$monthlyVolume})",
        $email,
        array(
            'New Business & Agency Partner Inquiry (FixMyScore.pro)',
            "Company: {$company}",
            "Primary Contact: {$contact}",
            "Email: {$email}",
            'Website: ' . ($website ?: 'Not provided'),
            "Services Needed: {$services_list}",
            "Estimated Monthly Volume: {$monthlyVolume}",
            "Message: {$message}",
            'Consent Given: Yes',
        )
    );

    if (!$sent) {
        wp_send_json_error(array('message' => 'Unable to submit your partnership inquiry right now. Please try again shortly.'), 500);
    }

    wp_send_json_success(array(
        'redirect' => add_query_arg('type', 'partner', home_url('/thank-you/')),
    ));
}
add_action('wp_ajax_fixmyscore_partner', 'fixmyscore_ajax_partner');
add_action('wp_ajax_nopriv_fixmyscore_partner', 'fixmyscore_ajax_partner');

function fixmyscore_ajax_contact() {
    if (!check_ajax_referer('fixmyscore_form_nonce', 'nonce', false)) {
        wp_send_json_error(array('message' => 'Security check failed. Please refresh and try again.'), 403);
    }

    $hp = isset($_POST['alt_field_hp']) ? sanitize_text_field(wp_unslash($_POST['alt_field_hp'])) : '';
    if (!empty($hp)) {
        wp_send_json_success(array('redirect' => add_query_arg('type', 'contact', home_url('/thank-you/'))));
    }

    $name        = isset($_POST['name']) ? sanitize_text_field(wp_unslash($_POST['name'])) : '';
    $email       = isset($_POST['email']) ? sanitize_email(wp_unslash($_POST['email'])) : '';
    $phone       = isset($_POST['phone']) ? sanitize_text_field(wp_unslash($_POST['phone'])) : '';
    $inquiryType = isset($_POST['inquiryType']) ? sanitize_text_field(wp_unslash($_POST['inquiryType'])) : 'General Question';
    $message     = isset($_POST['message']) ? sanitize_textarea_field(wp_unslash($_POST['message'])) : '';
    $consent     = isset($_POST['consent']) && $_POST['consent'] === 'true';

    $errors = array();
    if (mb_strlen($name) < 2) {
        $errors['name'] = 'Please enter your name (at least 2 characters).';
    }
    if (!is_email($email)) {
        $errors['email'] = 'Please enter a valid email address.';
    }
    if (!empty($phone) && !preg_match('/^[+]?[\d\s().-]{7,20}$/', $phone)) {
        $errors['phone'] = 'Please enter a valid phone number or leave blank.';
    }
    if (mb_strlen($message) < 10) {
        $errors['message'] = 'Please enter a message (at least 10 characters).';
    }
    if (!$consent) {
        $errors['consent'] = 'You must confirm that your information is accurate and consent to contact.';
    }

    if (!empty($errors)) {
        wp_send_json_error(array(
            'message' => 'Please review the highlighted fields and try again.',
            'errors'  => $errors,
        ), 400);
    }

    $sent = fixmyscore_send_intake_email(
        "New Contact Inquiry ({$inquiryType}) — {$name}",
        $email,
        array(
            'New General Contact Submission (FixMyScore.pro)',
            "Name: {$name}",
            "Email: {$email}",
            'Phone: ' . ($phone ?: 'Not provided'),
            "Inquiry Type: {$inquiryType}",
            "Message: {$message}",
            'Consent Given: Yes',
        )
    );

    if (!$sent) {
        wp_send_json_error(array('message' => 'Unable to send your message right now. Please try again shortly.'), 500);
    }

    wp_send_json_success(array(
        'redirect' => add_query_arg('type', 'contact', home_url('/thank-you/')),
    ));
}
add_action('wp_ajax_fixmyscore_contact', 'fixmyscore_ajax_contact');
add_action('wp_ajax_nopriv_fixmyscore_contact', 'fixmyscore_ajax_contact');
