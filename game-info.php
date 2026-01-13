<?php
/**
 * HSCricket Gaming Portal - Game Info Page
 * Displays game information, rules, and CTA to play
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

// Games Database
$games = [
    [
        'id' => 1,
        'name' => 'Triangle: Back To Home',
        'category' => 'Adventure',
        'description' => 'Lost in a cave, try to get out and back home. An exciting adventure game.',
        'emoji' => '🏔️',
        'url' => 'games/triangle/index.html',
        'rules' => [
            'Use Arrow Keys to move left and right',
            'Press Space to jump over obstacles',
            'Use 1, 2, 3, 4 keys to switch between graphics modes',
            'Navigate through the cave to find the exit',
            'Reach the exit to complete the level',
            'Avoid falling into pits and hazards'
        ],
        'howToPlay' => 'Guide your triangle character through a mysterious cave. Collect items, avoid obstacles, and find your way back home. The game features multiple graphics modes for a unique visual experience.',
        'difficulty' => 'Medium',
        'players' => 'Single Player',
        'duration' => '10-15 minutes'
    ],
    [
        'id' => 2,
        'name' => 'Racer',
        'category' => 'Arcade',
        'description' => 'Start from the back of the pack and finish 1st. Classic racing arcade action.',
        'emoji' => '🏎️',
        'url' => 'games/racer/index.html',
        'rules' => [
            'Use Arrow Keys or WASD to control your car',
            'Avoid other cars on the track',
            'Collect power-ups for speed boosts',
            'Complete laps to advance',
            'First to cross the finish line wins',
            'Don\'t crash into obstacles'
        ],
        'howToPlay' => 'Race your way to victory! Start from the back of the pack and use your skills to overtake opponents. Collect power-ups and navigate through challenging tracks to become the champion.',
        'difficulty' => 'Medium',
        'players' => 'Single Player',
        'duration' => '5-10 minutes'
    ],
    [
        'id' => 3,
        'name' => 'Pixel Art Academy',
        'category' => 'Educational',
        'description' => 'Adventure game for learning to draw pixel art. Perfect for creative minds.',
        'emoji' => '🎨',
        'url' => 'games/pixelart/index.html',
        'rules' => [
            'Follow the pixel art tutorials',
            'Learn basic pixel art techniques',
            'Complete drawing challenges',
            'Unlock new patterns and designs',
            'Share your creations',
            'Progress through difficulty levels'
        ],
        'howToPlay' => 'Learn the art of pixel drawing in this educational adventure. Start with basic techniques and progress to advanced pixel art. Complete challenges and unlock new tools to express your creativity.',
        'difficulty' => 'Easy',
        'players' => 'Single Player',
        'duration' => '15-30 minutes'
    ],
    [
        'id' => 4,
        'name' => 'nano-wirebot',
        'category' => 'Platform',
        'description' => 'Simple platformer where you fix wires as a nanobot. Jump and solve puzzles.',
        'emoji' => '🤖',
        'url' => 'games/nanobot/index.html',
        'rules' => [
            'Use Arrow Keys to move',
            'Press Space to jump',
            'Collect all wires in each level',
            'Solve puzzles to progress',
            'Avoid electrical hazards',
            'Complete all levels to win'
        ],
        'howToPlay' => 'Play as a nanobot and fix broken circuits. Jump through platforms, collect wires, and solve puzzles. Each level becomes more challenging as you progress through the circuit board.',
        'difficulty' => 'Medium',
        'players' => 'Single Player',
        'duration' => '10-20 minutes'
    ],
    [
        'id' => 5,
        'name' => '2048',
        'category' => 'Puzzle',
        'description' => 'Classic 2048 puzzle game. Combine tiles to reach 2048. Highly addictive!',
        'emoji' => '🧩',
        'url' => 'games/puzzle2048/index.html',
        'rules' => [
            'Use Arrow Keys to move tiles',
            'Combine tiles with the same number',
            'Create larger numbers by merging',
            'Reach the 2048 tile to win',
            'Game ends when no moves are possible',
            'Try to get the highest score'
        ],
        'howToPlay' => 'Slide tiles to combine numbers and reach 2048. Each move combines adjacent tiles with the same value. Plan your moves carefully to maximize your score and reach the goal.',
        'difficulty' => 'Hard',
        'players' => 'Single Player',
        'duration' => '10-30 minutes'
    ],
    [
        'id' => 6,
        'name' => 'Offline: O.E.C.T',
        'category' => 'Running',
        'description' => 'Organic-electric technology future. Run and survive in this unique world.',
        'emoji' => '🏃',
        'url' => 'games/offline/index.html',
        'rules' => [
            'Press Space to jump',
            'Avoid obstacles on the path',
            'Collect power-ups for abilities',
            'Run as far as possible',
            'Game speed increases over time',
            'Beat your high score'
        ],
        'howToPlay' => 'Run through a futuristic world filled with obstacles. Jump over hazards, collect power-ups, and survive as long as possible. The game gets faster and more challenging as you progress.',
        'difficulty' => 'Medium',
        'players' => 'Single Player',
        'duration' => '5-15 minutes'
    ],
    [
        'id' => 7,
        'name' => '[SWAGSHOT]',
        'category' => 'Shooter',
        'description' => 'Station taken over by AIs. Take it back with intense shooting action.',
        'emoji' => '🎯',
        'url' => 'games/swagshot/index.html',
        'rules' => [
            'Use Mouse or Keyboard to aim',
            'Click or Press Space to shoot',
            'Destroy all AI enemies',
            'Collect ammo and health',
            'Complete missions to progress',
            'Defeat the final boss'
        ],
        'howToPlay' => 'Take back the station from AI invaders! Use your weapons to destroy enemies, collect power-ups, and complete objectives. Face increasingly difficult challenges and defeat the final boss.',
        'difficulty' => 'Hard',
        'players' => 'Single Player',
        'duration' => '15-25 minutes'
    ],
    [
        'id' => 8,
        'name' => 'Ancient Beast',
        'category' => 'Strategy',
        'description' => 'Match-based eSport. Control creature squads and dominate your opponents.',
        'emoji' => '♟️',
        'url' => 'games/ancient/index.html',
        'rules' => [
            'Build your creature squad',
            'Position creatures strategically',
            'Use special abilities wisely',
            'Defeat opponent creatures',
            'Win matches to progress',
            'Unlock new creatures'
        ],
        'howToPlay' => 'Command your squad of ancient creatures in tactical battles. Position your units strategically, use their special abilities, and defeat your opponents. Unlock new creatures and master different strategies.',
        'difficulty' => 'Hard',
        'players' => 'Single/Multiplayer',
        'duration' => '15-30 minutes'
    ],
    [
        'id' => 9,
        'name' => 'Back to Space',
        'category' => 'Virtual Reality',
        'description' => '40 years later, they\'re back. Explore space in this immersive VR experience.',
        'emoji' => '🚀',
        'url' => 'games/space/index.html',
        'rules' => [
            'Navigate through space',
            'Explore different planets',
            'Collect resources and artifacts',
            'Solve space mysteries',
            'Avoid space hazards',
            'Complete the space odyssey'
        ],
        'howToPlay' => 'Return to space after 40 years! Explore distant planets, collect valuable artifacts, and uncover the mysteries of the universe. Navigate through asteroid fields and discover new worlds.',
        'difficulty' => 'Medium',
        'players' => 'Single Player',
        'duration' => '20-40 minutes'
    ],
    [
        'id' => 10,
        'name' => 'Scroll!',
        'category' => 'Web Components',
        'description' => 'Face to face fighting game for mobile. Battle your opponents in real-time.',
        'emoji' => '⚔️',
        'url' => 'games/scroll/index.html',
        'rules' => [
            'Use Arrow Keys or Swipe to move',
            'Press Space or Tap to attack',
            'Dodge opponent attacks',
            'Use special moves strategically',
            'Reduce opponent health to zero',
            'Win matches to advance'
        ],
        'howToPlay' => 'Engage in intense one-on-one battles! Move around the arena, dodge attacks, and use your special moves to defeat opponents. Master different fighting styles and become the ultimate champion.',
        'difficulty' => 'Medium',
        'players' => 'Single/Multiplayer',
        'duration' => '5-10 minutes'
    ],
    [
        'id' => 11,
        'name' => 'Push Back',
        'category' => 'Uncategorized',
        'description' => 'Create currents to help stranded boats. A unique puzzle-strategy game.',
        'emoji' => '⛵',
        'url' => 'games/pushback/index.html',
        'rules' => [
            'Create water currents',
            'Guide boats to safety',
            'Solve each puzzle',
            'Use limited resources wisely',
            'Complete all levels',
            'Rescue all boats'
        ],
        'howToPlay' => 'Help stranded boats reach safety by creating water currents. Plan your moves carefully, manage your resources, and solve increasingly complex puzzles. Every boat counts!',
        'difficulty' => 'Medium',
        'players' => 'Single Player',
        'duration' => '10-20 minutes'
    ],
    [
        'id' => 12,
        'name' => 'UNO',
        'category' => 'Card Game',
        'description' => 'Famous UNO card game with multiplayer support. Play with friends online.',
        'emoji' => '🎴',
        'url' => 'games/uno/index.html',
        'rules' => [
            'Match cards by color or number',
            'Play action cards strategically',
            'Say "UNO" when you have one card left',
            'First to empty your hand wins',
            'Draw cards when you can\'t play',
            'Challenge other players'
        ],
        'howToPlay' => 'Play the classic card game UNO! Match cards by color or number, use action cards to change the game, and be the first to empty your hand. Challenge friends and become the UNO champion!',
        'difficulty' => 'Easy',
        'players' => 'Multiplayer',
        'duration' => '10-20 minutes'
    ]
];

// Get game ID from URL
$gameId = isset($_GET['id']) ? intval($_GET['id']) : 1;

// Find the game
$currentGame = null;
foreach ($games as $game) {
    if ($game['id'] == $gameId) {
        $currentGame = $game;
        break;
    }
}

// If game not found, redirect to home
if (!$currentGame) {
    header('Location: index.php');
    exit;
}

$currentDate = date('F j, Y');
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo htmlspecialchars($currentGame['name']); ?> - HSCricket Gaming Portal</title>
    <link rel="stylesheet" href="css/style.css">
    <style>
        .game-info-container {
            max-width: 1000px;
            margin: 2rem auto;
            padding: 0 2rem;
        }

        .game-header {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
            margin-bottom: 3rem;
            align-items: center;
        }

        .game-header-left {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
        }

        .game-emoji {
            font-size: 4rem;
            margin-bottom: 1rem;
        }

        .game-title {
            font-size: 2.5rem;
            font-weight: 700;
            color: #000;
            margin: 0;
        }

        .game-category {
            display: inline-block;
            background: var(--primary-green);
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 20px;
            font-size: 0.9rem;
            font-weight: 600;
            width: fit-content;
        }

        .game-meta {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 1rem;
            margin: 1rem 0;
        }

        .meta-item {
            background: #f0f0f0;
            padding: 1rem;
            border-radius: 8px;
            text-align: center;
        }

        .meta-label {
            font-size: 0.85rem;
            color: #666;
            font-weight: 600;
            text-transform: uppercase;
        }

        .meta-value {
            font-size: 1.1rem;
            font-weight: 700;
            color: var(--primary-green);
            margin-top: 0.5rem;
        }

        .game-description {
            font-size: 1.1rem;
            color: #333;
            line-height: 1.6;
            margin: 1rem 0;
        }

        .start-button {
            display: inline-block;
            padding: 1rem 2rem;
            background: var(--primary-green);
            color: white;
            text-decoration: none;
            border-radius: 8px;
            font-weight: 700;
            font-size: 1.1rem;
            transition: var(--transition);
            border: none;
            cursor: pointer;
            margin-top: 1rem;
        }

        .start-button:hover {
            background: var(--dark-green);
            transform: translateY(-2px);
            box-shadow: var(--shadow-md);
        }

        .game-header-right {
            background: linear-gradient(135deg, var(--primary-green) 0%, var(--secondary-green) 100%);
            padding: 2rem;
            border-radius: 12px;
            color: white;
            text-align: center;
        }

        .game-header-right h3 {
            margin-top: 0;
            font-size: 1.5rem;
        }

        .game-info-box {
            background: white;
            padding: 2rem;
            border-radius: 12px;
            margin-bottom: 2rem;
            border-left: 4px solid var(--primary-green);
        }

        .game-info-box h3 {
            color: var(--primary-green);
            font-size: 1.5rem;
            margin-top: 0;
        }

        .rules-list {
            list-style: none;
            padding: 0;
            margin: 1rem 0;
        }

        .rules-list li {
            padding: 0.75rem 0;
            padding-left: 2rem;
            position: relative;
            color: #333;
            line-height: 1.6;
        }

        .rules-list li:before {
            content: "✓";
            position: absolute;
            left: 0;
            color: var(--primary-green);
            font-weight: 700;
            font-size: 1.2rem;
        }

        .how-to-play {
            font-size: 1.05rem;
            line-height: 1.8;
            color: #333;
        }

        .back-link {
            display: inline-block;
            margin-bottom: 2rem;
            color: var(--primary-green);
            text-decoration: none;
            font-weight: 600;
            transition: var(--transition);
        }

        .back-link:hover {
            color: var(--dark-green);
        }

        @media (max-width: 768px) {
            .game-header {
                grid-template-columns: 1fr;
            }

            .game-title {
                font-size: 1.8rem;
            }

            .game-emoji {
                font-size: 3rem;
            }

            .game-meta {
                grid-template-columns: 1fr;
            }
        }
    </style>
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

    <!-- Main Content -->
    <div class="container">
        <div class="game-info-container">
            <a href="index.php" class="back-link">← Back to Home</a>

            <!-- Game Header -->
            <div class="game-header">
                <div class="game-header-left">
                    <div class="game-emoji"><?php echo $currentGame['emoji']; ?></div>
                    <h1 class="game-title"><?php echo htmlspecialchars($currentGame['name']); ?></h1>
                    <span class="game-category"><?php echo htmlspecialchars($currentGame['category']); ?></span>
                    <p class="game-description"><?php echo htmlspecialchars($currentGame['description']); ?></p>

                    <div class="game-meta">
                        <div class="meta-item">
                            <div class="meta-label">Difficulty</div>
                            <div class="meta-value"><?php echo htmlspecialchars($currentGame['difficulty']); ?></div>
                        </div>
                        <div class="meta-item">
                            <div class="meta-label">Players</div>
                            <div class="meta-value"><?php echo htmlspecialchars($currentGame['players']); ?></div>
                        </div>
                        <div class="meta-item">
                            <div class="meta-label">Duration</div>
                            <div class="meta-value"><?php echo htmlspecialchars($currentGame['duration']); ?></div>
                        </div>
                    </div>

                    <a href="game-player.php?id=<?php echo $currentGame['id']; ?>" class="start-button">🎮 Start Now</a>
                </div>

                <div class="game-header-right">
                    <h3>Ready to Play?</h3>
                    <p>Click the "Start Now" button to launch this game and begin your adventure!</p>
                    <p style="font-size: 0.9rem; margin-bottom: 0;">The game will load in a full-screen responsive environment optimized for your device.</p>
                </div>
            </div>

            <!-- Game Rules -->
            <div class="game-info-box">
                <h3>📋 Game Rules</h3>
                <ul class="rules-list">
                    <?php foreach ($currentGame['rules'] as $rule): ?>
                    <li><?php echo htmlspecialchars($rule); ?></li>
                    <?php endforeach; ?>
                </ul>
            </div>

            <!-- How to Play -->
            <div class="game-info-box">
                <h3>🎯 How to Play</h3>
                <p class="how-to-play"><?php echo htmlspecialchars($currentGame['howToPlay']); ?></p>
            </div>

            <!-- CTA Section -->
            <div class="game-info-box" style="background: linear-gradient(135deg, var(--primary-green) 0%, var(--secondary-green) 100%); color: white; border-left: none; text-align: center;">
                <h3 style="color: white; margin-top: 0;">Ready for the Challenge?</h3>
                <p style="font-size: 1.1rem; margin: 1rem 0;">Click the button below to start playing <?php echo htmlspecialchars($currentGame['name']); ?> now!</p>
                <a href="game-player.php?id=<?php echo $currentGame['id']; ?>" class="start-button" style="background: white; color: var(--primary-green); margin-top: 0;">🎮 Start Now</a>
            </div>
        </div>
    </div>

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
