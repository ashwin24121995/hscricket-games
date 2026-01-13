<?php
/**
 * HSCricket Gaming Portal - About Page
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
    <meta name="description" content="About HSCricket Gaming Portal - Learn about our mission and vision.">
    <meta name="keywords" content="about, HSCricket, gaming, free games">
    <meta name="author" content="HSCricket">
    <title>About Us - HSCricket Gaming Portal</title>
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
            <h2 class="section-title">About HSCricket Gaming</h2>
            
            <div style="background: white; padding: 40px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); margin-bottom: 40px;">
                <h3 style="color: #1abc9c; font-size: 24px; margin-bottom: 20px;">Our Mission</h3>
                <p style="font-size: 16px; line-height: 1.8; color: #333; margin-bottom: 20px;">
                    At HSCricket Gaming Portal, our mission is to provide a free, accessible, and enjoyable gaming experience for everyone. We believe that quality entertainment should be available to all, without barriers or hidden costs. Our platform brings together the best free-to-play games from around the world, curated specifically for your enjoyment.
                </p>

                <h3 style="color: #1abc9c; font-size: 24px; margin-bottom: 20px; margin-top: 30px;">Why Choose Us?</h3>
                <ul style="font-size: 16px; line-height: 2; color: #333; margin-left: 20px;">
                    <li><strong>✓ No Login Required:</strong> Start playing instantly without creating an account or providing personal information.</li>
                    <li><strong>✓ Completely Free:</strong> All games are 100% free. No hidden charges, no premium features.</li>
                    <li><strong>✓ Diverse Game Collection:</strong> From puzzle games to action-packed adventures, we have something for everyone.</li>
                    <li><strong>✓ Open Source Games:</strong> All games are open-source, ensuring transparency and community support.</li>
                    <li><strong>✓ Fast Loading:</strong> Optimized for quick loading and smooth gameplay.</li>
                    <li><strong>✓ Mobile Friendly:</strong> Play on any device - desktop, tablet, or smartphone.</li>
                </ul>

                <h3 style="color: #1abc9c; font-size: 24px; margin-bottom: 20px; margin-top: 30px;">Our Game Categories</h3>
                <p style="font-size: 16px; line-height: 1.8; color: #333; margin-bottom: 15px;">
                    We offer a wide variety of games across multiple categories:
                </p>
                <ul style="font-size: 16px; line-height: 2; color: #333; margin-left: 20px;">
                    <li><strong>Adventure Games:</strong> Explore new worlds and embark on epic quests.</li>
                    <li><strong>Arcade Games:</strong> Classic fast-paced action and fun.</li>
                    <li><strong>Educational Games:</strong> Learn while having fun.</li>
                    <li><strong>Platform Games:</strong> Jump, climb, and solve puzzles.</li>
                    <li><strong>Puzzle Games:</strong> Challenge your mind with brain-teasing puzzles.</li>
                    <li><strong>Strategy Games:</strong> Plan, strategize, and conquer.</li>
                    <li><strong>Shooter Games:</strong> Action-packed shooting experiences.</li>
                    <li><strong>And Many More:</strong> Discover new genres and games regularly.</li>
                </ul>

                <h3 style="color: #1abc9c; font-size: 24px; margin-bottom: 20px; margin-top: 30px;">Privacy & Security</h3>
                <p style="font-size: 16px; line-height: 1.8; color: #333; margin-bottom: 20px;">
                    Your privacy is our top priority. We do not collect, store, or share any personal information. All games are played directly in your browser without any data being sent to our servers. For more details, please refer to our <a href="privacy.php" style="color: #1abc9c; text-decoration: none;">Privacy Policy</a>.
                </p>

                <h3 style="color: #1abc9c; font-size: 24px; margin-bottom: 20px; margin-top: 30px;">Company Information</h3>
                <p style="font-size: 16px; line-height: 1.8; color: #333;">
                    <strong>Company Name:</strong> <?php echo htmlspecialchars($company['name']); ?><br>
                    <strong>Website:</strong> <a href="<?php echo htmlspecialchars($company['domain']); ?>" style="color: #1abc9c; text-decoration: none;"><?php echo htmlspecialchars($company['domain']); ?></a><br>
                    <strong>Address:</strong> <?php echo htmlspecialchars($company['address']); ?><br>
                    <strong>Email:</strong> <a href="mailto:<?php echo htmlspecialchars($company['email']); ?>" style="color: #1abc9c; text-decoration: none;"><?php echo htmlspecialchars($company['email']); ?></a><br>
                    <strong>Last Updated:</strong> <?php echo $currentDate; ?>
                </p>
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
