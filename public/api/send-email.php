<?php
/**
 * Contact Form Email Handler
 * Can U Imagine - https://canuimagine.co
 */

// CORS Headers para permitir peticiones desde el frontend
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

// ============================================
// CONFIGURACIÓN SMTP - TUS DATOS
// ============================================
$config = [
    'smtp_host'     => 'c2142065.ferozo.com',
    'smtp_port'     => 465,
    'smtp_user'     => 'admin@canuimagine.co',
    'smtp_pass'     => 'mxe1@RQ2qH',
    'from_name'     => 'Can U Imagine Website',
    'from_email'    => 'admin@canuimagine.co',
    'to_email'      => 'admin@canuimagine.co',
];
// ============================================

// Get POST data
$input = file_get_contents('php://input');
$data = json_decode($input, true);

// Validate required fields
if (empty($data['name']) || empty($data['email']) || empty($data['message'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing required fields: name, email, and message are required']);
    exit();
}

// Sanitize input
$name = htmlspecialchars(strip_tags(trim($data['name'])));
$email = filter_var(trim($data['email']), FILTER_SANITIZE_EMAIL);
$company = isset($data['company']) ? htmlspecialchars(strip_tags(trim($data['company']))) : '';
$message = htmlspecialchars(strip_tags(trim($data['message'])));

// Validate email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid email address']);
    exit();
}

// Build HTML email template
$htmlBody = '
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif; background-color: #0a0a1a; color: #ffffff; margin: 0; padding: 20px; }
        .container { max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); border-radius: 16px; overflow: hidden; box-shadow: 0 20px 60px rgba(0, 255, 255, 0.1); }
        .header { background: linear-gradient(90deg, #00d4ff 0%, #00ff88 100%); padding: 30px; text-align: center; }
        .header h1 { margin: 0; color: #0a0a1a; font-size: 24px; font-weight: 700; }
        .content { padding: 30px; }
        .field { margin-bottom: 20px; padding: 15px; background: rgba(255, 255, 255, 0.05); border-radius: 8px; border-left: 3px solid #00d4ff; }
        .field-label { font-size: 12px; text-transform: uppercase; letter-spacing: 1px; color: #00d4ff; margin-bottom: 5px; }
        .field-value { font-size: 16px; color: #ffffff; }
        .message-box { background: rgba(0, 212, 255, 0.1); padding: 20px; border-radius: 8px; margin-top: 20px; }
        .footer { text-align: center; padding: 20px; font-size: 12px; color: #888; }
        a { color: #00d4ff; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>📬 New Contact Form Submission</h1>
        </div>
        <div class="content">
            <div class="field">
                <div class="field-label">👤 Name</div>
                <div class="field-value">' . $name . '</div>
            </div>
            <div class="field">
                <div class="field-label">📧 Email</div>
                <div class="field-value"><a href="mailto:' . $email . '">' . $email . '</a></div>
            </div>';

if (!empty($company)) {
    $htmlBody .= '
            <div class="field">
                <div class="field-label">🏢 Company</div>
                <div class="field-value">' . $company . '</div>
            </div>';
}

$htmlBody .= '
            <div class="message-box">
                <div class="field-label">💬 Message</div>
                <div class="field-value" style="white-space: pre-wrap; line-height: 1.6;">' . nl2br($message) . '</div>
            </div>
        </div>
        <div class="footer">
            <p>This message was sent from the Can U Imagine website contact form.</p>
            <p>© ' . date('Y') . ' Can U Imagine. All rights reserved.</p>
        </div>
    </div>
</body>
</html>';

// Plain text version
$plainText = "New Contact Form Submission\n";
$plainText .= "============================\n\n";
$plainText .= "Name: $name\n";
$plainText .= "Email: $email\n";
if (!empty($company)) {
    $plainText .= "Company: $company\n";
}
$plainText .= "\nMessage:\n$message\n\n";
$plainText .= "---\nSent from Can U Imagine website contact form";

// Email subject
$subject = "🚀 New Contact Form Submission from $name";

// Try to send email using PHPMailer-style SMTP or fallback to mail()
$emailSent = false;
$errorMessage = '';

// First, try using PHP's built-in mail() function with proper headers
// This works on most shared hosting environments
$boundary = md5(time());

$headers = [];
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'From: ' . $config['from_name'] . ' <' . $config['from_email'] . '>';
$headers[] = 'Reply-To: ' . $name . ' <' . $email . '>';
$headers[] = 'X-Mailer: PHP/' . phpversion();
$headers[] = 'Content-Type: multipart/alternative; boundary="' . $boundary . '"';

$body = "--$boundary\r\n";
$body .= "Content-Type: text/plain; charset=UTF-8\r\n";
$body .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
$body .= $plainText . "\r\n\r\n";
$body .= "--$boundary\r\n";
$body .= "Content-Type: text/html; charset=UTF-8\r\n";
$body .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
$body .= $htmlBody . "\r\n\r\n";
$body .= "--$boundary--";

// Send email
$emailSent = @mail($config['to_email'], $subject, $body, implode("\r\n", $headers));

if ($emailSent) {
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Email sent successfully'
    ]);
} else {
    // If mail() fails, log the error and try alternate method
    error_log("Contact form mail() failed for: $email");
    
    http_response_code(500);
    echo json_encode([
        'error' => 'Failed to send email. Please try again or contact us directly.',
        'debug' => error_get_last()
    ]);
}
?>
