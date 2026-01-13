<?php
/**
 * HSCricket Gaming Portal - Terms of Service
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
    <meta name="description" content="Terms of Service - HSCricket Gaming Portal. Read our terms and conditions.">
    <meta name="keywords" content="terms, service, conditions, HSCricket, gaming">
    <meta name="author" content="HSCricket">
    <title>Terms of Service - HSCricket Gaming Portal</title>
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
            <h2 class="section-title">Terms of Service</h2>
            
            <div style="background: white; padding: 40px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); line-height: 1.8; color: #333;">
                <p style="font-size: 14px; color: #666; margin-bottom: 20px;">
                    <strong>Last Updated:</strong> <?php echo $currentDate; ?><br>
                    <strong>Effective Date:</strong> January 13, 2026
                </p>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">1. Acceptance of Terms</h3>
                <p>
                    By accessing and using the <?php echo htmlspecialchars($company['name']); ?> Gaming Portal website (the "Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use our Service. We reserve the right to modify these Terms at any time, and your continued use of the Service constitutes acceptance of any modifications.
                </p>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">2. Use License</h3>
                <p>
                    Permission is granted to temporarily download one copy of the materials (information or software) on <?php echo htmlspecialchars($company['name']); ?> Gaming Portal for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                </p>
                <ul style="margin-left: 20px; margin-top: 10px;">
                    <li>Modify or copy the materials</li>
                    <li>Use the materials for any commercial purpose or for any public display</li>
                    <li>Attempt to decompile or reverse engineer any software contained on the Service</li>
                    <li>Remove any copyright or other proprietary notations from the materials</li>
                    <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
                    <li>Violate any applicable laws or regulations</li>
                </ul>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">3. Disclaimer of Warranties</h3>
                <p>
                    The materials on <?php echo htmlspecialchars($company['name']); ?> Gaming Portal are provided on an 'as is' basis. <?php echo htmlspecialchars($company['name']); ?> makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                </p>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">4. Limitations of Liability</h3>
                <p>
                    In no event shall <?php echo htmlspecialchars($company['name']); ?> or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on the <?php echo htmlspecialchars($company['name']); ?> Gaming Portal, even if <?php echo htmlspecialchars($company['name']); ?> or an authorized representative has been notified orally or in writing of the possibility of such damage.
                </p>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">5. Accuracy of Materials</h3>
                <p>
                    The materials appearing on <?php echo htmlspecialchars($company['name']); ?> Gaming Portal could include technical, typographical, or photographic errors. <?php echo htmlspecialchars($company['name']); ?> does not warrant that any of the materials on the Service are accurate, complete, or current. <?php echo htmlspecialchars($company['name']); ?> may make changes to the materials contained on the Service at any time without notice.
                </p>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">6. Links</h3>
                <p>
                    <?php echo htmlspecialchars($company['name']); ?> has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by <?php echo htmlspecialchars($company['name']); ?> of the site. Use of any such linked website is at the user's own risk.
                </p>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">7. Modifications</h3>
                <p>
                    <?php echo htmlspecialchars($company['name']); ?> may revise these Terms of Service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these Terms of Service.
                </p>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">8. Governing Law</h3>
                <p>
                    These Terms and Conditions are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
                </p>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">9. Third-Party Games and Content</h3>
                <p>
                    Our Service hosts games and content from third-party sources. We are not responsible for the accuracy, legality, or appropriateness of third-party content. Third-party games may have their own terms of service and privacy policies. Your use of third-party games is subject to their respective terms and conditions.
                </p>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">10. Prohibited Activities</h3>
                <p>
                    You agree not to engage in any of the following prohibited activities:
                </p>
                <ul style="margin-left: 20px; margin-top: 10px;">
                    <li>Harassing or causing harm to other users</li>
                    <li>Uploading or transmitting viruses or malicious code</li>
                    <li>Spamming or sending unsolicited communications</li>
                    <li>Attempting to gain unauthorized access to the Service</li>
                    <li>Violating any applicable laws or regulations</li>
                    <li>Engaging in any form of cheating or exploitation of games</li>
                </ul>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">11. Intellectual Property Rights</h3>
                <p>
                    All games on our platform are open-source and provided under their respective licenses. The HSCricket Gaming Portal website design, layout, and compilation are the intellectual property of <?php echo htmlspecialchars($company['name']); ?>. All rights are reserved.
                </p>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">12. Termination of Access</h3>
                <p>
                    <?php echo htmlspecialchars($company['name']); ?> reserves the right to terminate or suspend your access to the Service at any time, without notice, for conduct that we believe violates these Terms of Service or is harmful to other users, us, or third parties, or for any other reason.
                </p>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">13. Limitation of Liability for Third-Party Content</h3>
                <p>
                    We are not liable for any issues, damages, or losses arising from your use of third-party games or content. This includes but is not limited to data loss, system damage, or personal injury. You use third-party content at your own risk.
                </p>

                <h3 style="color: #1abc9c; font-size: 20px; margin-top: 30px; margin-bottom: 15px;">14. Contact Information</h3>
                <p>
                    If you have any questions about these Terms of Service, please contact us:
                </p>
                <p style="margin-top: 15px;">
                    <strong><?php echo htmlspecialchars($company['name']); ?> Gaming Portal</strong><br>
                    <?php echo htmlspecialchars($company['address']); ?><br>
                    Email: <a href="mailto:<?php echo htmlspecialchars($company['email']); ?>" style="color: #1abc9c; text-decoration: none;"><?php echo htmlspecialchars($company['email']); ?></a><br>
                    Website: <a href="<?php echo htmlspecialchars($company['domain']); ?>" style="color: #1abc9c; text-decoration: none;"><?php echo htmlspecialchars($company['domain']); ?></a>
                </p>

                <div style="background: #f0f8ff; padding: 20px; border-radius: 8px; border-left: 4px solid #1abc9c; margin-top: 30px;">
                    <p style="font-size: 14px; color: #666;">
                        <strong>Note:</strong> These Terms of Service are subject to applicable laws and regulations. In case of any conflict between these terms and local laws, the local laws shall prevail. By using our Service, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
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
