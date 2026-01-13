<?php
$company = [
    'name' => 'HSCricket',
    'domain' => 'https://hscricket.com',
    'address' => 'Building Number: 44, Prithviraj Road, 19, Aurangzeb Road, Near Safdarjung Tomb, New Delhi, Delhi, 110011',
    'email' => 'info@hscricket.com'
];

$game = [
    'id' => 1,
    'name' => 'Triangle: Back To Home',
    'category' => 'Adventure',
    'description' => 'Lost in a cave, try to get out and back home. An exciting adventure game.',
    'emoji' => '🏔️',
    'rules' => ["Use Arrow Keys to move left and right","Press Space to jump over obstacles","Use 1, 2, 3, 4 keys to switch between graphics modes","Navigate through the cave to find the exit","Reach the exit to complete the level","Avoid falling into pits and hazards"],
    'howToPlay' => 'Guide your triangle character through a mysterious cave. Collect items, avoid obstacles, and find your way back home. The game features multiple graphics modes for a unique visual experience.',
    'difficulty' => 'Medium',
    'players' => 'Single Player',
    'duration' => '10-15 minutes'
];

$currentDate = date('F j, Y');
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo htmlspecialchars($game['name']); ?> - HSCricket Gaming Portal</title>
    <link rel="stylesheet" href="../css/style.css">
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
                <img src="../assets/logo.png" alt="HSCricket Logo" class="logo-only">
            </div>
            <nav>
                <ul>
                    <li><a href="../index.php">Home</a></li>
                    <li><a href="../pages/games.php">All Games</a></li>
                    <li><a href="../pages/about.php">About</a></li>
                    <li><a href="../pages/contact.php">Contact</a></li>
                </ul>
            </nav>
        </div>
    </header>

    <!-- Main Content -->
    <div class="container">
        <div class="game-info-container">
            <a href="../index.php" class="back-link">← Back to Home</a>

            <!-- Game Header -->
            <div class="game-header">
                <div class="game-header-left">
                    <div class="game-emoji"><?php echo $game['emoji']; ?></div>
                    <h1 class="game-title"><?php echo htmlspecialchars($game['name']); ?></h1>
                    <span class="game-category"><?php echo htmlspecialchars($game['category']); ?></span>
                    <p class="game-description"><?php echo htmlspecialchars($game['description']); ?></p>

                    <div class="game-meta">
                        <div class="meta-item">
                            <div class="meta-label">Difficulty</div>
                            <div class="meta-value"><?php echo htmlspecialchars($game['difficulty']); ?></div>
                        </div>
                        <div class="meta-item">
                            <div class="meta-label">Players</div>
                            <div class="meta-value"><?php echo htmlspecialchars($game['players']); ?></div>
                        </div>
                        <div class="meta-item">
                            <div class="meta-label">Duration</div>
                            <div class="meta-value"><?php echo htmlspecialchars($game['duration']); ?></div>
                        </div>
                    </div>

                    <a href="../game-player.php?id=<?php echo $game['id']; ?>" class="start-button">🎮 Start Now</a>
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
                    <?php foreach ($game['rules'] as $rule): ?>
                    <li><?php echo htmlspecialchars($rule); ?></li>
                    <?php endforeach; ?>
                </ul>
            </div>

            <!-- How to Play -->
            <div class="game-info-box">
                <h3>🎯 How to Play</h3>
                <p class="how-to-play"><?php echo htmlspecialchars($game['howToPlay']); ?></p>
            </div>

            <!-- CTA Section -->
            <div class="game-info-box" style="background: linear-gradient(135deg, var(--primary-green) 0%, var(--secondary-green) 100%); color: white; border-left: none; text-align: center;">
                <h3 style="color: white; margin-top: 0;">Ready for the Challenge?</h3>
                <p style="font-size: 1.1rem; margin: 1rem 0;">Click the button below to start playing <?php echo htmlspecialchars($game['name']); ?> now!</p>
                <a href="../game-player.php?id=<?php echo $game['id']; ?>" class="start-button" style="background: white; color: var(--primary-green); margin-top: 0;">🎮 Start Now</a>
            </div>
        </div>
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
                    <a href="../pages/games.php">All Games</a>
                    <a href="../pages/about.php">About Us</a>
                    <a href="../pages/contact.php">Contact</a>
                    <a href="../pages/privacy.php">Privacy Policy</a>
                    <a href="../pages/terms.php">Terms of Service</a>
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
    <script src="../js/main.js"></script>
</body>
</html>