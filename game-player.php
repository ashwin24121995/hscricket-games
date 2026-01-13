<?php
/**
 * HSCricket Gaming Portal - Game Player Page
 * Full-screen responsive game player
 * Date: January 13, 2026
 */

// Games Database
$games = [
    1 => ['name' => 'Triangle: Back To Home', 'url' => 'games/triangle/index.html'],
    2 => ['name' => 'Racer', 'url' => 'games/racer/index.html'],
    3 => ['name' => 'Pixel Art Academy', 'url' => 'games/pixelart/index.html'],
    4 => ['name' => 'nano-wirebot', 'url' => 'games/nanobot/index.html'],
    5 => ['name' => '2048', 'url' => 'games/puzzle2048/index.html'],
    6 => ['name' => 'Offline: O.E.C.T', 'url' => 'games/offline/index.html'],
    7 => ['name' => '[SWAGSHOT]', 'url' => 'games/swagshot/index.html'],
    8 => ['name' => 'Ancient Beast', 'url' => 'games/ancient/index.html'],
    9 => ['name' => 'Back to Space', 'url' => 'games/space/index.html'],
    10 => ['name' => 'Scroll!', 'url' => 'games/scroll/index.html'],
    11 => ['name' => 'Push Back', 'url' => 'games/pushback/index.html'],
    12 => ['name' => 'UNO', 'url' => 'games/uno/index.html']
];

// Get game ID from URL
$gameId = isset($_GET['id']) ? intval($_GET['id']) : 1;

// Find the game
$currentGame = isset($games[$gameId]) ? $games[$gameId] : $games[1];
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo htmlspecialchars($currentGame['name']); ?> - Play Now</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        html, body {
            width: 100%;
            height: 100%;
            overflow: hidden;
            background: #000;
        }

        body {
            display: flex;
            flex-direction: column;
        }

        .game-header {
            background: #000;
            color: white;
            padding: 1rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 2px solid #00d4aa;
            z-index: 100;
        }

        .game-title {
            font-size: 1.2rem;
            font-weight: 700;
        }

        .game-controls {
            display: flex;
            gap: 1rem;
        }

        .game-btn {
            padding: 0.5rem 1rem;
            background: #00d4aa;
            color: #000;
            border: none;
            border-radius: 6px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
        }

        .game-btn:hover {
            background: #00b896;
            transform: translateY(-2px);
        }

        .game-container {
            flex: 1;
            width: 100%;
            overflow: hidden;
            position: relative;
        }

        .game-iframe {
            width: 100%;
            height: 100%;
            border: none;
            display: block;
        }

        .loading {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            color: #00d4aa;
            font-size: 1.2rem;
            text-align: center;
        }

        @media (max-width: 768px) {
            .game-header {
                flex-wrap: wrap;
            }

            .game-title {
                font-size: 1rem;
                width: 100%;
                margin-bottom: 0.5rem;
            }

            .game-controls {
                width: 100%;
                justify-content: flex-end;
            }

            .game-btn {
                padding: 0.4rem 0.8rem;
                font-size: 0.9rem;
            }
        }
    </style>
</head>
<body>
    <!-- Game Header -->
    <div class="game-header">
        <div class="game-title">🎮 <?php echo htmlspecialchars($currentGame['name']); ?></div>
        <div class="game-controls">
            <a href="javascript:history.back()" class="game-btn">← Back</a>
            <a href="index.php" class="game-btn">🏠 Home</a>
        </div>
    </div>

    <!-- Game Container -->
    <div class="game-container">
        <div class="loading">Loading game...</div>
        <iframe 
            class="game-iframe" 
            src="<?php echo htmlspecialchars($currentGame['url']); ?>" 
            title="<?php echo htmlspecialchars($currentGame['name']); ?>"
            allow="fullscreen; accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-pointer-lock">
        </iframe>
    </div>

    <script>
        // Auto-hide loading when iframe loads
        document.querySelector('.game-iframe').onload = function() {
            document.querySelector('.loading').style.display = 'none';
        };

        // Handle fullscreen on mobile
        document.addEventListener('fullscreenchange', function() {
            if (!document.fullscreenElement) {
                // Exited fullscreen
            }
        });
    </script>
</body>
</html>
