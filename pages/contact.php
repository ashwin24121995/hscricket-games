<?php
/**
 * HSCricket Gaming Portal - Contact Page
 * Date: January 13, 2026
 */

$company = [
    'name' => 'HSCricket',
    'domain' => 'https://hscricket.com',
    'address' => 'Building Number: 44, Prithviraj Road, 19, Aurangzeb Road, Near Safdarjung Tomb, New Delhi, Delhi, 110011',
    'phone' => '+91 (0) 11-XXXX-XXXX',
    'email' => 'info@hscricket.com'
];

$currentDate = date('F d, Y');
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Contact HSCricket Gaming Portal - Get in touch with us for support and inquiries.">
    <meta name="keywords" content="contact, support, HSCricket, gaming">
    <meta name="author" content="HSCricket">
    <title>Contact Us - HSCricket Gaming Portal</title>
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
            <h2 class="section-title">Contact Us</h2>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-bottom: 40px;">
                <!-- Contact Information -->
                <div style="background: white; padding: 40px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
                    <h3 style="color: #1abc9c; font-size: 24px; margin-bottom: 30px;">Get In Touch</h3>
                    
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: #333; font-size: 18px; margin-bottom: 10px;">📍 Address</h4>
                        <p style="color: #666; line-height: 1.8;">
                            <?php echo htmlspecialchars($company['address']); ?>
                        </p>
                    </div>

                    <div style="margin-bottom: 30px;">
                        <h4 style="color: #333; font-size: 18px; margin-bottom: 10px;">📧 Email</h4>
                        <p style="color: #666;">
                            <a href="mailto:<?php echo htmlspecialchars($company['email']); ?>" style="color: #1abc9c; text-decoration: none; font-weight: bold;">
                                <?php echo htmlspecialchars($company['email']); ?>
                            </a>
                        </p>
                    </div>

                    <div style="margin-bottom: 30px;">
                        <h4 style="color: #333; font-size: 18px; margin-bottom: 10px;">🌐 Website</h4>
                        <p style="color: #666;">
                            <a href="<?php echo htmlspecialchars($company['domain']); ?>" style="color: #1abc9c; text-decoration: none; font-weight: bold;">
                                <?php echo htmlspecialchars($company['domain']); ?>
                            </a>
                        </p>
                    </div>

                    <div style="margin-bottom: 30px;">
                        <h4 style="color: #333; font-size: 18px; margin-bottom: 10px;">⏰ Response Time</h4>
                        <p style="color: #666;">
                            We typically respond to inquiries within 24-48 business hours.
                        </p>
                    </div>

                    <div style="background: #f0f8ff; padding: 20px; border-radius: 8px; border-left: 4px solid #1abc9c;">
                        <h4 style="color: #1abc9c; font-size: 16px; margin-bottom: 10px;">💡 Quick Support</h4>
                        <p style="color: #666; font-size: 14px;">
                            For technical issues with games, please ensure you have JavaScript enabled and a stable internet connection. Most games are hosted externally and may require specific browser compatibility.
                        </p>
                    </div>
                </div>

                <!-- Contact Form -->
                <div style="background: white; padding: 40px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
                    <h3 style="color: #1abc9c; font-size: 24px; margin-bottom: 30px;">Send us a Message</h3>
                    
                    <form style="display: flex; flex-direction: column; gap: 20px;">
                        <div>
                            <label for="name" style="display: block; margin-bottom: 8px; color: #333; font-weight: bold;">Your Name</label>
                            <input type="text" id="name" name="name" required style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 5px; font-size: 14px; font-family: inherit;">
                        </div>

                        <div>
                            <label for="email" style="display: block; margin-bottom: 8px; color: #333; font-weight: bold;">Email Address</label>
                            <input type="email" id="email" name="email" required style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 5px; font-size: 14px; font-family: inherit;">
                        </div>

                        <div>
                            <label for="subject" style="display: block; margin-bottom: 8px; color: #333; font-weight: bold;">Subject</label>
                            <input type="text" id="subject" name="subject" required style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 5px; font-size: 14px; font-family: inherit;">
                        </div>

                        <div>
                            <label for="message" style="display: block; margin-bottom: 8px; color: #333; font-weight: bold;">Message</label>
                            <textarea id="message" name="message" rows="6" required style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 5px; font-size: 14px; font-family: inherit; resize: vertical;"></textarea>
                        </div>

                        <button type="submit" style="padding: 12px 30px; background-color: #1abc9c; color: white; border: none; border-radius: 5px; font-weight: bold; font-size: 16px; cursor: pointer; transition: background-color 0.3s ease;">
                            Send Message
                        </button>

                        <p style="font-size: 12px; color: #999; text-align: center;">
                            Note: This is a static contact form. For inquiries, please email us directly at <a href="mailto:<?php echo htmlspecialchars($company['email']); ?>" style="color: #1abc9c; text-decoration: none;"><?php echo htmlspecialchars($company['email']); ?></a>
                        </p>
                    </form>
                </div>
            </div>

            <!-- FAQ Section -->
            <div style="background: white; padding: 40px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
                <h3 style="color: #1abc9c; font-size: 24px; margin-bottom: 30px;">Frequently Asked Questions</h3>
                
                <div style="margin-bottom: 25px;">
                    <h4 style="color: #333; font-size: 16px; margin-bottom: 10px;">❓ Do I need to create an account to play games?</h4>
                    <p style="color: #666;">No! Our platform is completely free and requires no registration or login. You can start playing immediately.</p>
                </div>

                <div style="margin-bottom: 25px;">
                    <h4 style="color: #333; font-size: 16px; margin-bottom: 10px;">❓ Are all games really free?</h4>
                    <p style="color: #666;">Yes, absolutely! All games on our platform are 100% free with no hidden charges or premium features.</p>
                </div>

                <div style="margin-bottom: 25px;">
                    <h4 style="color: #333; font-size: 16px; margin-bottom: 10px;">❓ Do you collect my personal data?</h4>
                    <p style="color: #666;">No, we do not collect any personal information. Games are played directly in your browser. For details, see our <a href="privacy.php" style="color: #1abc9c; text-decoration: none;">Privacy Policy</a>.</p>
                </div>

                <div style="margin-bottom: 25px;">
                    <h4 style="color: #333; font-size: 16px; margin-bottom: 10px;">❓ What browsers are supported?</h4>
                    <p style="color: #666;">Most modern browsers (Chrome, Firefox, Safari, Edge) are supported. Ensure JavaScript is enabled for the best experience.</p>
                </div>

                <div style="margin-bottom: 25px;">
                    <h4 style="color: #333; font-size: 16px; margin-bottom: 10px;">❓ Can I play games on mobile devices?</h4>
                    <p style="color: #666;">Yes! Our website is fully responsive and works on smartphones, tablets, and desktop computers.</p>
                </div>

                <div>
                    <h4 style="color: #333; font-size: 16px; margin-bottom: 10px;">❓ A game isn't loading. What should I do?</h4>
                    <p style="color: #666;">Try refreshing the page, clearing your browser cache, or trying a different browser. Ensure you have a stable internet connection. If the problem persists, contact us at <a href="mailto:<?php echo htmlspecialchars($company['email']); ?>" style="color: #1abc9c; text-decoration: none;"><?php echo htmlspecialchars($company['email']); ?></a>.</p>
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
    <script>
        // Handle contact form submission
        document.querySelector('form').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon at the email address you provided.');
            this.reset();
        });
    </script>
</body>
</html>
