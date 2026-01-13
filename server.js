const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the current directory
app.use(express.static(__dirname));

// Serve index.html for root path
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Serve pages
app.get('/pages/:page', (req, res) => {
  const page = req.params.page.replace('.php', '.html');
  res.sendFile(path.join(__dirname, 'pages', page));
});

// Serve game info pages
app.get('/games-info/:page', (req, res) => {
  const page = req.params.page.replace('.php', '.html');
  res.sendFile(path.join(__dirname, 'games-info', page));
});

// Serve game-info.html
app.get('/game-info.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'game-info.html'));
});

// Serve game-player.html
app.get('/game-player.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'game-player.html'));
});

// Handle .php requests by redirecting to .html
app.get('*.php', (req, res) => {
  const htmlPath = req.path.replace('.php', '.html');
  res.redirect(htmlPath);
});

// Health check endpoint for deployment
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).send('Internal Server Error');
});

// Bind to 0.0.0.0 for production environments
const HOST = process.env.HOST || '0.0.0.0';
app.listen(PORT, HOST, () => {
  console.log(`[${new Date().toLocaleTimeString()}] HSCricket Gaming Portal running on http://${HOST}:${PORT}`);
});
