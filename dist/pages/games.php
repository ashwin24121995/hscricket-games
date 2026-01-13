<?php
/**
 * HSCricket Gaming Portal - All Games Page
 * Date: January 13, 2026
 */

// Company Information
$company = [
    'name' => 'HSCricket',
    'domain' => 'https://hscricket.com',
    'address' => 'Building Number: 44, Prithviraj Road, 19, Aurangzeb Road, Near Safdarjung Tomb, New Delhi, Delhi, 110011',
    'email' => 'info@hscricket.com'
];

// All Games Database
$games = [
    [
        'id' => 1,
        'name' => 'Triangle: Back To Home',
        'category' => 'Adventure',
        'description' => 'Lost in a cave, try to get out and back home. An exciting adventure game with challenging puzzles.',
        'emoji' => '🏔️',
        'url' => '../games/triangle/index.html'
    ],
    [
        'id' => 2,
        'name' => 'Racer',
        'category' => 'Arcade',
        'description' => 'Start from the back of the pack and finish 1st. Classic racing arcade action.',
        'emoji' => '🏎️',
        'url' => '../games/racer/index.html'
    ],
    [
        'id' => 3,
        'name' => 'Pixel Art Academy',
        'category' => 'Educational',
        'description' => 'Adventure game for learning to draw pixel art. Perfect for creative minds.',
        'emoji' => '🎨',
        'url' => '../games/pixelart/index.html'
    ],
    [
        'id' => 4,
        'name' => 'nano-wirebot',
        'category' => 'Platform',
        'description' => 'Simple platformer where you fix wires as a nanobot. Jump and solve puzzles.',
        'emoji' => '🤖',
        'url' => '../games/nanobot/index.html'
    ],
    [
        'id' => 5,
        'name' => '2048',
        'category' => 'Puzzle',
        'description' => 'Classic 2048 puzzle game. Combine tiles to reach 2048. Highly addictive!',
        'emoji' => '🧩',
        'url' => '../games/puzzle2048/index.html'
    ],
    [
        'id' => 6,
        'name' => 'Offline: O.E.C.T',
        'category' => 'Running',
        'description' => 'Organic-electric technology future. Run and survive in this unique world.',
        'emoji' => '🏃',
        'url' => '../games/offline/index.html'
    ],
    [
        'id' => 7,
        'name' => '[SWAGSHOT]',
        'category' => 'Shooter',
        'description' => 'Station taken over by AIs. Take it back with intense shooting action.',
        'emoji' => '🎯',
        'url' => '../games/swagshot/index.html'
    ],
    [
        'id' => 8,
        'name' => 'Ancient Beast',
        'category' => 'Strategy',
        'description' => 'Match-based eSport. Control creature squads and dominate your opponents.',
        'emoji' => '♟️',
        'url' => '../games/ancient/index.html'
    ],
    [
        'id' => 9,
        'name' => 'Back to Space',
        'category' => 'Virtual Reality',
        'description' => '40 years later, they\'re back. Explore space in this immersive VR experience.',
        'emoji' => '🚀',
        'url' => '../games/space/index.html'
    ],
    [
        'id' => 10,
        'name' => 'Scroll!',
        'category' => 'Web Components',
        'description' => 'Face to face fighting game for mobile. Battle your opponents in real-time.',
        'emoji' => '⚔️',
        'url' => '../games/scroll/index.html'
    ],
    [
        'id' => 11,
        'name' => 'Push Back',
        'category' => 'Uncategorized',
        'description' => 'Create currents to help stranded boats. A unique puzzle-strategy game.',
        'emoji' => '⛵',
        'url' => '../games/pushback/index.html'
    ],
    [
        'id' => 12,
        'name' => 'UNO',
        'category' => 'Card Game',
        'description' => 'Famous UNO card game with multiplayer support. Play with friends online.',
        'emoji' => '🎴',
        'url' => '../games/uno/index.html'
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
    <meta name="description" content="All Games - HSCricket Gaming Portal. Browse our complete collection of free-to-play games.">
    <meta name="keywords" content="games, free games, online games, arcade, puzzle, adventure">
    <meta name="author" content="HSCricket">
    <title>All Games - HSCricket Gaming Portal</title>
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
            <h2 class="section-title">All Available Games</h2>
            <p style="text-align: center; color: #666; margin-bottom: 30px;">
                Browse our complete collection of <?php echo count($games); ?> free-to-play games. Click "Play Now" to start playing instantly!
            </p>
            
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
                        <a href="../games-info/game-<?php echo $game['id']; ?>.php" class="btn-play" style="text-decoration: none; display: block; text-align: center;" 
                                 
                                >
                            Play Now
                        </a>
                    </div>
                </div>
                <?php endforeach; ?>
            </div>
        </section>
    </div>

    <!-- Disclaimer Section -->
    <section class="games-section">
        <div class="container">
            <div class="disclaimer">
                <strong>⚠️ Disclaimer:</strong>
                All games on this platform are free-to-play and open-source. We do not store any personal data. Please ensure you have a stable internet connection for the best gaming experience.
            </div>
        </div>
    </section>

    <!-- Game Modal -->
    <div id="gameModal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h2>Game Title</h2>
                <button class="close-btn">&times;</a>
            </div>
            <div class="modal-body">
                <!-- Game iframe will be loaded here -->
            </div>
        </div>
    </div>

    <!-- Scroll to Top Button -->
    <button class="scroll-to-top">↑</a>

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
