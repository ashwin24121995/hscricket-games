<?php
/**
 * HSCricket Gaming Portal
 * Main Index Page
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

// Games Database - One game per category
$games = [
    [
        'id' => 1,
        'name' => 'Triangle: Back To Home',
        'category' => 'Adventure',
        'description' => 'Lost in a cave, try to get out and back home. An exciting adventure game.',
        'emoji' => '🏔️',
        'url' => 'games/triangle/index.html'
    ],
    [
        'id' => 2,
        'name' => 'Racer',
        'category' => 'Arcade',
        'description' => 'Start from the back of the pack and finish 1st. Classic racing arcade action.',
        'emoji' => '🏎️',
        'url' => 'games/racer/index.html'
    ],
    [
        'id' => 3,
        'name' => 'Pixel Art Academy',
        'category' => 'Educational',
        'description' => 'Adventure game for learning to draw pixel art. Perfect for creative minds.',
        'emoji' => '🎨',
        'url' => 'games/pixelart/index.html'
    ],
    [
        'id' => 4,
        'name' => 'nano-wirebot',
        'category' => 'Platform',
        'description' => 'Simple platformer where you fix wires as a nanobot. Jump and solve puzzles.',
        'emoji' => '🤖',
        'url' => 'games/nanobot/index.html'
    ],
    [
        'id' => 5,
        'name' => '2048',
        'category' => 'Puzzle',
        'description' => 'Classic 2048 puzzle game. Combine tiles to reach 2048. Highly addictive!',
        'emoji' => '🧩',
        'url' => 'games/puzzle2048/index.html'
    ],
    [
        'id' => 6,
        'name' => 'Offline: O.E.C.T',
        'category' => 'Running',
        'description' => 'Organic-electric technology future. Run and survive in this unique world.',
        'emoji' => '🏃',
        'url' => 'games/offline/index.html'
    ],
    [
        'id' => 7,
        'name' => '[SWAGSHOT]',
        'category' => 'Shooter',
        'description' => 'Station taken over by AIs. Take it back with intense shooting action.',
        'emoji' => '🎯',
        'url' => 'games/swagshot/index.html'
    ],
    [
        'id' => 8,
        'name' => 'Ancient Beast',
        'category' => 'Strategy',
        'description' => 'Match-based eSport. Control creature squads and dominate your opponents.',
        'emoji' => '♟️',
        'url' => 'games/ancient/index.html'
    ],
    [
        'id' => 9,
        'name' => 'Back to Space',
        'category' => 'Virtual Reality',
        'description' => '40 years later, they\'re back. Explore space in this immersive VR experience.',
        'emoji' => '🚀',
        'url' => 'games/space/index.html'
    ],
    [
        'id' => 10,
        'name' => 'Scroll!',
        'category' => 'Web Components',
        'description' => 'Face to face fighting game for mobile. Battle your opponents in real-time.',
        'emoji' => '⚔️',
        'url' => 'games/scroll/index.html'
    ],
    [
        'id' => 11,
        'name' => 'Push Back',
        'category' => 'Uncategorized',
        'description' => 'Create currents to help stranded boats. A unique puzzle-strategy game.',
        'emoji' => '⛵',
        'url' => 'games/pushback/index.html'
    ],
    [
        'id' => 12,
        'name' => 'UNO',
        'category' => 'Card Game',
        'description' => 'Famous UNO card game with multiplayer support. Play with friends online.',
        'emoji' => '🎴',
        'url' => 'games/uno/index.html'
    ]
];

// Get current date
$currentDate = date('F d, Y');
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="HSCricket Gaming Portal - Free to Play Games. Enjoy a collection of amazing JavaScript games without login.">
    <meta name="keywords" content="games, free games, online games, arcade, puzzle, adventure">
    <meta name="author" content="HSCricket">
    <title>HSCricket Gaming Portal - Free to Play Games</title>
    <link rel="stylesheet" href="css/style.css">
    <link rel="icon" type="image/png" href="assets/logo.png">
</head>
<body>
    <!-- Header -->
    <header>
        <div class="header-container">
            <div class="logo-section">
                <img src="assets/logo.png" alt="HSCricket Logo" class="logo-only">
            </div>
            <nav>
                <ul>
                    <li><a href="index.php">Home</a></li>
                    <li><a href="pages/games.php">All Games</a></li>
                    <li><a href="pages/about.php">About</a></li>
                    <li><a href="pages/contact.php">Contact</a></li>
                </ul>
            </nav>
        </div>
    </header>

    <!-- Hero Section -->
    <div class="container">
        <section class="hero">
            <h2>Welcome to HSCricket Gaming</h2>
            <p>Experience amazing free-to-play games. No login required. Play instantly!</p>
            <a href="pages/games.php" class="btn btn-primary">Explore Games</a>
        </section>
    </div>

    <!-- Age Disclaimer Section -->
    <section class="compliance-section age-disclaimer">
        <div class="container">
            <div class="compliance-box">
                <h3>⚠️ Age Disclaimer</h3>
                <p><strong>This gaming portal is intended for users 18+ years old.</strong></p>
                <p>By accessing and using this website, you confirm that you are at least 18 years of age. If you are under 18, please do not use this service.</p>
            </div>
        </div>
    </section>

    <!-- Virtual Currency Statement -->
    <section class="compliance-section virtual-currency">
        <div class="container">
            <div class="compliance-box">
                <h3>💰 Virtual Currency Only</h3>
                <p><strong>This is a social gaming portal with virtual currency only.</strong></p>
                <p>No real money gambling • No real-world prizes • No in-app purchases • All games are completely free-to-play</p>
            </div>
        </div>
    </section>

    <!-- Responsible Gaming Section -->
    <section class="compliance-section responsible-gaming">
        <div class="container">
            <div class="compliance-box">
                <h3>🎮 Responsible Gaming</h3>
                <p>We are committed to promoting responsible gaming practices. Gaming should be fun and entertaining.</p>
                <ul class="responsible-gaming-list">
                    <li>✓ Play for entertainment purposes only</li>
                    <li>✓ Set time limits for your gaming sessions</li>
                    <li>✓ Take regular breaks while playing</li>
                    <li>✓ Never gamble with money you cannot afford to lose</li>
                    <li>✓ Remember: Games are based on chance and luck</li>
                </ul>
                <p><a href="pages/responsible-gaming.php" class="compliance-link">Learn more about responsible gaming →</a></p>
            </div>
        </div>
    </section>

    <!-- Games Section -->
    <section class="games-section">
        <div class="container">
            <h2 class="section-title">Featured Games</h2>
            <div class="games-grid">
                <?php foreach ($games as $game): ?>
                <div class="game-card">
                    <div class="game-thumbnail"><?php echo $game['emoji']; ?></div>
                    <div class="game-info">
                        <span class="game-category"><?php echo htmlspecialchars($game['category']); ?></span>
                        <h3 class="game-name"><?php echo htmlspecialchars($game['name']); ?></h3>
                        <p class="game-description"><?php echo htmlspecialchars($game['description']); ?></p>
                    </div>
                    <div class="game-footer">
                        <a href="games-info/game-<?php echo $game['id']; ?>.php" class="btn-play" style="text-decoration: none; display: block; text-align: center;">
                            Play Now
                        </a>
                    </div>
                </div>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <!-- Disclaimer Section -->
    <section class="games-section">
        <div class="container">
            <div class="disclaimer">
                <strong>⚠️ Disclaimer:</strong>
                All games on this platform are free-to-play and open-source. We do not store any personal data. Please ensure you have a stable internet connection for the best gaming experience. Some games may not be compatible with all browsers.
            </div>
        </div>
    </section>


    <!-- Scroll to Top Button -->
    <button class="scroll-to-top">↑</button>

    <!-- Footer -->
    <footer>
        <div class="footer-logo">
            <img src="assets/logo.png" alt="HSCricket Logo" class="footer-logo-img">
        </div>
        <div class="footer-container">
            <div class="footer-section">
                <h3>About HSCricket</h3>
                <p><?php echo htmlspecialchars($company['name']); ?> Gaming Portal provides free-to-play games for everyone. No registration, no login, just pure gaming fun!</p>
            </div>
            <div class="footer-section">
                <h3>Quick Links</h3>
                <div class="footer-links">
                    <a href="index.php">Home</a>
                    <a href="pages/games.php">All Games</a>
                    <a href="pages/about.php">About Us</a>
                    <a href="pages/contact.php">Contact</a>
                    <a href="pages/privacy.php">Privacy Policy</a>
                    <a href="pages/terms.php">Terms of Service</a>
                    <a href="pages/responsible-gaming.php">Responsible Gaming</a>
                </div>
            </div>
            <div class="footer-section">
                <h3>Company Info</h3>
                <p><strong>Address:</strong><br><?php echo htmlspecialchars($company['address']); ?></p>
                <p><a href="mailto:<?php echo htmlspecialchars($company['email']); ?>" class="email-button">📧 Email Us</a></p>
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
            <div class="disclaimer" style="margin-top: 15px; background-color: #e8f4f8; border-left-color: var(--primary-color); color: #000000;">
                <strong style="color: #000000;">Disclaimer:</strong> <span style="color: #000000;">This gaming portal is provided as-is. We are not responsible for any external game content or third-party services. All games are open-source and hosted externally.</span>
            </div>
        </div>
    </footer>

    <!-- Scripts -->
    <script src="js/main.js"></script>
</body>
</html>
