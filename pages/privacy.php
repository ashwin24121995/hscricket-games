<?php
/**
 * HSCricket Gaming Portal - Privacy Policy
 * Date: January 13, 2026
 */

$company = [
    'name' => 'HSCricket',
    'domain' => 'https://hscricket.com',
    'address' => 'Building Number: 44, Prithviraj Road, 19, Aurangzeb Road, Near Safdarjung Tomb, New Delhi, Delhi, 110011',
    'email' => 'info@hscricket.com'
];

$currentDate = date('F d, Y');
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Privacy Policy - HSCricket Gaming Portal. Learn how we protect your privacy.">
    <meta name="keywords" content="privacy, policy, HSCricket, gaming">
    <meta name="author" content="HSCricket">
    <title>Privacy Policy - HSCricket Gaming Portal</title>
    <link rel="stylesheet" href="../css/style.css">
    <link rel="icon" type="image/png" href="../assets/logo.png">
</head>
<body>
    <!-- Header -->
    <header>
        <div class="header-container">
            <div class="logo-section">
                <img src="../assets/logo.png" alt="HSCricket Logo">
                <div class="logo-text">
                    <h1><?php echo $company['name']; ?></h1>
                    <p>Gaming Portal</p>
                </div>
            </div>
            <nav>
                <ul>
                    <li><a href="../index.php">Home</a></li>
                    <li><a href="games.php">All Games</a></li>
                    <li><a href="about.php">About</a></li>
                    <li><a href="contact.php">Contact</a></li>
                </ul>
            </nav>
        </div>
    </header>

    <!-- Main Content -->
    <div class="container">
        <section class="games-section">
            <h2 class="section-title">Privacy Policy</h2>
            
            <div style="background: white; padding: 40px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); line-height: 1.8; color: #333;">
                <p style="font-size: 14px; color: #666; margin-bottom: 20px;">
                    <strong>Last Updated:</strong> <?php echo $currentDate; ?><br>
                    <strong>Effective Date:</strong> January 13, 2026
                </p>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">1. Introduction</h3>
                <p>
                    Welcome to <?php echo htmlspecialchars($company['name']); ?> Gaming Portal ("we," "us," "our," or "Company"). We are committed to protecting your privacy and ensuring you have a positive experience on our website. This Privacy Policy explains our data practices and your rights regarding your personal information.
                </p>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">2. Information We Collect</h3>
                <p>
                    <strong>2.1 Information You Provide:</strong> Since our platform requires no login or registration, we do not collect personal information directly from you. However, if you contact us via email or our contact form, we may collect your name, email address, and message content.
                </p>
                <p style="margin-top: 15px;">
                    <strong>2.2 Automatically Collected Information:</strong> When you visit our website, we may automatically collect certain information through:
                </p>
                <ul style="margin-left: 20px; margin-top: 10px;">
                    <li>Browser type and version</li>
                    <li>Operating system</li>
                    <li>IP address (not stored permanently)</li>
                    <li>Pages visited and time spent on each page</li>
                    <li>Referrer information</li>
                </ul>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">3. How We Use Your Information</h3>
                <p>
                    We use collected information for the following purposes:
                </p>
                <ul style="margin-left: 20px; margin-top: 10px;">
                    <li>To improve our website and gaming experience</li>
                    <li>To respond to your inquiries and support requests</li>
                    <li>To analyze website usage and performance</li>
                    <li>To prevent fraud and ensure security</li>
                    <li>To comply with legal obligations</li>
                </ul>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">4. Cookies and Tracking Technologies</h3>
                <p>
                    Our website may use cookies and similar tracking technologies to enhance your experience. These cookies are used for:
                </p>
                <ul style="margin-left: 20px; margin-top: 10px;">
                    <li>Remembering your preferences</li>
                    <li>Analyzing website traffic</li>
                    <li>Improving website functionality</li>
                </ul>
                <p style="margin-top: 15px;">
                    You can control cookie settings through your browser preferences. Disabling cookies may affect website functionality.
                </p>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">5. Third-Party Services and External Games</h3>
                <p>
                    Our platform hosts games from external sources. These games may have their own privacy policies and data collection practices. We are not responsible for the privacy practices of third-party game providers. Please review their privacy policies before playing.
                </p>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">6. Data Security</h3>
                <p>
                    We implement industry-standard security measures to protect your information from unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security.
                </p>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">7. Data Retention</h3>
                <p>
                    We retain information only as long as necessary to fulfill the purposes outlined in this policy. Information provided through contact forms is retained for responding to your inquiry and may be deleted after resolution.
                </p>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">8. Your Rights and Choices</h3>
                <p>
                    Depending on your location, you may have the following rights:
                </p>
                <ul style="margin-left: 20px; margin-top: 10px;">
                    <li><strong>Right to Access:</strong> You can request information about what data we hold about you.</li>
                    <li><strong>Right to Deletion:</strong> You can request deletion of your personal information.</li>
                    <li><strong>Right to Opt-Out:</strong> You can opt out of certain data collection practices.</li>
                    <li><strong>Right to Correction:</strong> You can request correction of inaccurate information.</li>
                </ul>
                <p style="margin-top: 15px;">
                    To exercise these rights, please contact us at <a href="mailto:<?php echo htmlspecialchars($company['email']); ?>" style="color: #1abc9c; text-decoration: none;"><?php echo htmlspecialchars($company['email']); ?></a>.
                </p>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">9. Children's Privacy</h3>
                <p>
                    Our platform is designed for general audiences. We do not knowingly collect personal information from children under 13. If we become aware that we have collected information from a child under 13, we will take steps to delete such information promptly.
                </p>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">10. International Users</h3>
                <p>
                    Our website is hosted in India. If you are accessing our website from outside India, please be aware that your information may be transferred to, stored in, and processed in India. By using our website, you consent to such transfer and processing.
                </p>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">11. Changes to This Privacy Policy</h3>
                <p>
                    We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will notify you of significant changes by posting the updated policy on our website with a new "Last Updated" date. Your continued use of our website constitutes your acceptance of the updated policy.
                </p>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">12. Contact Us</h3>
                <p>
                    If you have questions about this Privacy Policy or our privacy practices, please contact us:
                </p>
                <p style="margin-top: 15px;">
                    <strong><?php echo htmlspecialchars($company['name']); ?> Gaming Portal</strong><br>
                    <?php echo htmlspecialchars($company['address']); ?><br>
                    Email: <a href="mailto:<?php echo htmlspecialchars($company['email']); ?>" style="color: #1abc9c; text-decoration: none;"><?php echo htmlspecialchars($company['email']); ?></a><br>
                    Website: <a href="<?php echo htmlspecialchars($company['domain']); ?>" style="color: #1abc9c; text-decoration: none;"><?php echo htmlspecialchars($company['domain']); ?></a>
                </p>

                <div style="background: #f0f8ff; padding: 20px; border-radius: 8px; border-left: 4px solid #1abc9c; margin-top: 30px;">
                    <p style="font-size: 14px; color: #666;">
                        <strong>Note:</strong> This Privacy Policy is subject to applicable laws and regulations. In case of any conflict between this policy and local laws, the local laws shall prevail. We comply with data protection regulations including but not limited to the Information Technology Act, 2000 (India).
                    </p>
                </div>
            </div>
        </section>
    </div>

    <!-- Scroll to Top Button -->
    <button class="scroll-to-top">↑</button>

    <!-- Footer -->
    <footer>
        <div class="footer-logo">
            <img src="../assets/logo.png" alt="HSCricket Logo" class="footer-logo-img">
        </div>
        <div class="footer-container">
            <div class="footer-section">
                <h3>About HSCricket</h3>
                <p><?php echo htmlspecialchars($company['name']); ?> Gaming Portal provides free-to-play games for everyone. No registration, no login, just pure gaming fun!</p>
            </div>
            <div class="footer-section">
                <h3>Quick Links</h3>
                <div class="footer-links">
                    <a href="../index.php">Home</a>
                    <a href="games.php">All Games</a>
                    <a href="about.php">About Us</a>
                    <a href="contact.php">Contact</a>
                    <a href="privacy.php">Privacy Policy</a>
                    <a href="terms.php">Terms of Service</a>
                    <a href="responsible-gaming.php">Responsible Gaming</a>
                </div>
            </div>
            <div class="footer-section">
                <h3>Company Info</h3>
                <p><strong>Address:</strong><br><?php echo htmlspecialchars($company['address']); ?></p>
                <p><strong>Email:</strong><br><a href="mailto:<?php echo htmlspecialchars($company['email']); ?>"><?php echo htmlspecialchars($company['email']); ?></a></p>
            </div>
            <div class="footer-section">
                <h3>Support</h3>
                <p>Having issues? Check our FAQ or contact us. We're here to help!</p>
                <p style="margin-top: 10px; font-size: 12px;">
                    <strong>Last Updated:</strong> <?php echo $currentDate; ?>
                </p>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; <?php echo date('Y'); ?> <?php echo htmlspecialchars($company['name']); ?>. All rights reserved. | Domain: <a href="<?php echo htmlspecialchars($company['domain']); ?>" style="color: var(--primary-color);"><?php echo htmlspecialchars($company['domain']); ?></a></p>
            <div class="disclaimer" style="margin-top: 15px; background-color: #e8f4f8; border-left-color: var(--primary-color);">
                <strong style="color: #000000;">Disclaimer:</strong> <span style="color: #000000;">This gaming portal is provided as-is. We are not responsible for any external game content or third-party services. All games are open-source and hosted externally.</span>
            </div>
        </div>
    </footer>

    <!-- Scripts -->
    <script src="../js/main.js"></script>
</body>
</html>
