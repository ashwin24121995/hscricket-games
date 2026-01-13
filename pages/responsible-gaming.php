<?php
/**
 * HSCricket Gaming Portal
 * Responsible Gaming Page
 * Date: January 13, 2026
 */

// Company Information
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
    <meta name="description" content="HSCricket Gaming Portal - Responsible Gaming Information and Resources">
    <meta name="keywords" content="responsible gaming, gaming safety, help resources">
    <meta name="author" content="HSCricket">
    <title>Responsible Gaming - HSCricket Gaming Portal</title>
    <link rel="stylesheet" href="../css/style.css">
    <link rel="icon" type="image/png" href="../assets/logo.png">
</head>
<body>
    <!-- Header -->
    <header>
        <div class="header-container">
            <div class="logo-section">
                <img src="../assets/logo.png" alt="HSCricket Logo" class="logo-only">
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
    <main>
        <!-- Page Header -->
        <section class="hero" style="background: linear-gradient(135deg, #4a90e2 0%, #357abd 100%); margin: 0;">
            <div class="container">
                <h1 style="color: white; margin-bottom: 1rem;">🎮 Responsible Gaming</h1>
                <p style="color: rgba(255,255,255,0.9); font-size: 1.1rem;">We are committed to promoting safe and responsible gaming practices</p>
            </div>
        </section>

        <!-- Content Section -->
        <section class="games-section">
            <div class="container">
                <!-- Age Disclaimer -->
                <div class="compliance-box" style="margin-bottom: 2rem;">
                    <h2 style="color: #ff6b6b; margin-bottom: 1rem;">⚠️ Age Requirement</h2>
                    <p><strong>This gaming portal is intended for users 18 years of age and older only.</strong></p>
                    <p>By accessing and using this website, you confirm that you are at least 18 years of age. If you are under 18 years old, please do not use this service. Parents and guardians should be aware of the content their children access online.</p>
                </div>

                <!-- Virtual Currency Statement -->
                <div class="compliance-box" style="margin-bottom: 2rem;">
                    <h2 style="color: var(--primary-green); margin-bottom: 1rem;">💰 Virtual Currency Only - No Real Money Gambling</h2>
                    <p><strong>HSCricket Gaming Portal is a social gaming platform with virtual currency only.</strong></p>
                    <ul style="margin: 1rem 0; padding-left: 2rem;">
                        <li>✓ No real money gambling</li>
                        <li>✓ No real-world prizes or rewards</li>
                        <li>✓ No in-app purchases</li>
                        <li>✓ All games are completely free-to-play</li>
                        <li>✓ Virtual currency has no monetary value</li>
                        <li>✓ Games are for entertainment purposes only</li>
                    </ul>
                </div>

                <!-- Responsible Gaming Guidelines -->
                <div class="compliance-box" style="margin-bottom: 2rem;">
                    <h2 style="color: #4a90e2; margin-bottom: 1rem;">📋 Responsible Gaming Guidelines</h2>
                    <p>We encourage all players to follow these responsible gaming practices:</p>
                    
                    <h3 style="color: var(--text-dark); margin-top: 1.5rem; margin-bottom: 0.75rem;">1. Set Time Limits</h3>
                    <p>Decide how long you will play before you start gaming. Take regular breaks and step away from the game if you feel you've been playing for too long.</p>
                    
                    <h3 style="color: var(--text-dark); margin-top: 1.5rem; margin-bottom: 0.75rem;">2. Play for Entertainment</h3>
                    <p>Games should be fun and entertaining. Never view gaming as a way to make money or solve financial problems. Remember that games are based on chance and luck.</p>
                    
                    <h3 style="color: var(--text-dark); margin-top: 1.5rem; margin-bottom: 0.75rem;">3. Don't Chase Losses</h3>
                    <p>If you lose, don't try to recover your losses by playing more. Accept losses as part of the gaming experience and move on.</p>
                    
                    <h3 style="color: var(--text-dark); margin-top: 1.5rem; margin-bottom: 0.75rem;">4. Avoid Playing When Upset</h3>
                    <p>Don't play games when you're feeling stressed, angry, sad, or depressed. Gaming should be a positive experience.</p>
                    
                    <h3 style="color: var(--text-dark); margin-top: 1.5rem; margin-bottom: 0.75rem;">5. Keep Gaming in Perspective</h3>
                    <p>Gaming should be just one of many activities in your life. Maintain a balance with other hobbies, work, relationships, and responsibilities.</p>
                    
                    <h3 style="color: var(--text-dark); margin-top: 1.5rem; margin-bottom: 0.75rem;">6. Never Borrow Money to Play</h3>
                    <p>Only use money you can afford to lose. Never borrow money from friends, family, or financial institutions to play games.</p>
                </div>

                <!-- Warning Signs -->
                <div class="compliance-box" style="margin-bottom: 2rem; border-left-color: #ff9800;">
                    <h2 style="color: #ff9800; margin-bottom: 1rem;">⚠️ Warning Signs of Problem Gaming</h2>
                    <p>If you experience any of the following, you may have a gaming problem:</p>
                    <ul style="margin: 1rem 0; padding-left: 2rem;">
                        <li>Thinking about gaming constantly, even when not playing</li>
                        <li>Needing to play for longer periods to feel the same excitement</li>
                        <li>Becoming irritable or anxious when trying to reduce gaming</li>
                        <li>Lying to family or friends about gaming habits</li>
                        <li>Neglecting work, school, or relationships due to gaming</li>
                        <li>Using gaming to escape problems or negative feelings</li>
                        <li>Spending more time or money on gaming than intended</li>
                        <li>Experiencing financial difficulties due to gaming</li>
                    </ul>
                </div>

                <!-- Help and Support -->
                <div class="compliance-box" style="margin-bottom: 2rem; border-left-color: #4caf50;">
                    <h2 style="color: #4caf50; margin-bottom: 1rem;">🤝 Help and Support Resources</h2>
                    <p>If you or someone you know is struggling with gaming habits, help is available:</p>
                    
                    <h3 style="color: var(--text-dark); margin-top: 1.5rem; margin-bottom: 0.75rem;">National Resources:</h3>
                    <ul style="margin: 1rem 0; padding-left: 2rem;">
                        <li><strong>National Council on Problem Gambling (NCPG)</strong> - 1-800-522-4700</li>
                        <li><strong>Gamblers Anonymous</strong> - Support groups and meetings</li>
                        <li><strong>National Problem Gambling Helpline</strong> - Free and confidential</li>
                    </ul>

                    <h3 style="color: var(--text-dark); margin-top: 1.5rem; margin-bottom: 0.75rem;">Online Resources:</h3>
                    <ul style="margin: 1rem 0; padding-left: 2rem;">
                        <li>Seek professional help from a therapist or counselor</li>
                        <li>Talk to trusted friends and family members</li>
                        <li>Contact your local mental health services</li>
                        <li>Use self-exclusion tools if available</li>
                    </ul>

                    <h3 style="color: var(--text-dark); margin-top: 1.5rem; margin-bottom: 0.75rem;">Contact HSCricket:</h3>
                    <p>If you have concerns about your gaming habits or need support, please contact us at:</p>
                    <p><strong>Email:</strong> <a href="mailto:<?php echo $company['email']; ?>" style="color: var(--primary-green); text-decoration: none;"><?php echo $company['email']; ?></a></p>
                </div>

                <!-- Self-Assessment -->
                <div class="compliance-box" style="margin-bottom: 2rem;">
                    <h2 style="color: var(--primary-green); margin-bottom: 1rem;">📊 Self-Assessment Questions</h2>
                    <p>Ask yourself these questions to assess your gaming habits:</p>
                    <ul style="margin: 1rem 0; padding-left: 2rem;">
                        <li>Do I play games more often than I intend?</li>
                        <li>Have I tried to cut down or control my gaming without success?</li>
                        <li>Do I feel anxious or irritable when I'm not gaming?</li>
                        <li>Have I lost time from work, school, or family due to gaming?</li>
                        <li>Have I lied to family or friends about my gaming?</li>
                        <li>Am I using gaming to escape problems or negative feelings?</li>
                        <li>Have I spent more money on gaming than I intended?</li>
                    </ul>
                    <p style="margin-top: 1rem; color: #ff6b6b;"><strong>If you answered yes to any of these questions, please seek help.</strong></p>
                </div>

                <!-- Commitment Statement -->
                <div class="compliance-box" style="background: linear-gradient(135deg, rgba(76, 175, 80, 0.1) 0%, rgba(76, 175, 80, 0.05) 100%); border-left-color: #4caf50;">
                    <h2 style="color: #4caf50; margin-bottom: 1rem;">✓ Our Commitment to Responsible Gaming</h2>
                    <p>HSCricket Gaming Portal is committed to:</p>
                    <ul style="margin: 1rem 0; padding-left: 2rem;">
                        <li>Providing a safe and secure gaming environment</li>
                        <li>Promoting responsible gaming practices</li>
                        <li>Educating players about the risks of problem gaming</li>
                        <li>Providing resources and support for those in need</li>
                        <li>Maintaining transparency about our games and operations</li>
                        <li>Protecting the privacy and security of our users</li>
                        <li>Complying with all applicable laws and regulations</li>
                    </ul>
                </div>
            </div>
        </section>
    </main>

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
                <p>HSCricket Gaming Portal provides free-to-play games for everyone. No registration, no login, just pure gaming fun!</p>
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
                <h3>Support</h3>
                <p><strong>Email:</strong></p>
                <a href="mailto:<?php echo $company['email']; ?>" class="email-button">📧 Email Us</a>
                <p style="margin-top: 1rem; font-size: 0.9rem;">Last Updated: <?php echo $currentDate; ?></p>
            </div>
        </div>

        <div class="footer-bottom">
            <div class="disclaimer">
                <strong>⚠️ Disclaimer:</strong> All games on this platform are free-to-play and open-source. We do not store any personal data. Please ensure you have a stable internet connection for the best gaming experience. Some games may not be compatible with all browsers.
            </div>
        </div>
    </footer>

    <!-- Scripts -->
    <script src="../js/main.js"></script>
</body>
</html>
