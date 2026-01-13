# HSCricket Gaming Portal

**Version:** 1.0  
**Date:** January 13, 2026  
**Company:** HSCricket  
**Domain:** https://hscricket.com

## Overview

HSCricket Gaming Portal is a free-to-play gaming website featuring a curated collection of open-source JavaScript games. No login or registration required - just play instantly!

## Features

✅ **No Login Required** - Start playing immediately without creating an account  
✅ **Completely Free** - All games are 100% free with no hidden charges  
✅ **12+ Games** - Diverse collection across multiple genres  
✅ **Responsive Design** - Works perfectly on desktop, tablet, and mobile  
✅ **Open Source** - All games are open-source and community-driven  
✅ **Fast Loading** - Optimized for quick loading and smooth gameplay  
✅ **Privacy Focused** - No personal data collection  

## Website Structure

```
hscricket-games/
├── index.php                 # Home page with featured games
├── css/
│   └── style.css            # Main stylesheet
├── js/
│   └── main.js              # JavaScript functionality
├── pages/
│   ├── games.php            # All games listing page
│   ├── about.php            # About us page
│   ├── contact.php          # Contact page with FAQ
│   ├── privacy.php          # Privacy policy
│   └── terms.php            # Terms of service
├── assets/
│   └── logo.png             # Company logo
└── README.md                # This file
```

## Game Categories

The portal features games from the following categories:

1. **Adventure** - Triangle: Back To Home
2. **Arcade** - Racer
3. **Educational** - Pixel Art Academy
4. **Platform** - nano-wirebot
5. **Puzzle** - 2048
6. **Running** - Offline: O.E.C.T
7. **Shooter** - [SWAGSHOT]
8. **Strategy** - Ancient Beast
9. **Virtual Reality** - Back to Space
10. **Web Components** - Scroll!
11. **Uncategorized** - Push Back
12. **Card Game** - UNO

## Installation & Setup

### Requirements

- PHP 7.0 or higher
- Web server (Apache, Nginx, etc.)
- Modern web browser with JavaScript enabled

### Local Setup

1. **Extract the files** to your web server directory:
   ```bash
   unzip hscricket-games.zip
   cd hscricket-games
   ```

2. **Start a local PHP server** (for testing):
   ```bash
   php -S localhost:8000
   ```

3. **Access the website**:
   - Open your browser and navigate to `http://localhost:8000`

### Hosting Setup

1. **Upload files** to your hosting server via FTP/SFTP
2. **Ensure PHP is enabled** on your hosting account
3. **Set proper file permissions** (755 for directories, 644 for files)
4. **Access your domain** to view the website

## Configuration

### Company Information

To update company details, edit the PHP files and modify the `$company` array:

```php
$company = [
    'name' => 'HSCricket',
    'domain' => 'https://hscricket.com',
    'address' => 'Building Number: 44, Prithviraj Road, 19, Aurangzeb Road, Near Safdarjung Tomb, New Delhi, Delhi, 110011',
    'email' => 'info@hscricket.com'
];
```

### Adding New Games

To add new games, edit `index.php` or `pages/games.php` and add entries to the `$games` array:

```php
[
    'id' => 13,
    'name' => 'Game Name',
    'category' => 'Category',
    'description' => 'Game description',
    'emoji' => '🎮',
    'url' => 'https://game-url.com'
]
```

### Customizing Colors

Edit `css/style.css` to modify the color scheme:

```css
:root {
    --primary-color: #1abc9c;
    --secondary-color: #2ecc71;
    /* ... other colors ... */
}
```

## Features Explained

### Responsive Design
- Mobile-first approach
- Adapts to all screen sizes
- Touch-friendly interface

### Game Modal
- Games load in a modal window
- Full-screen gaming experience
- Easy close functionality

### Scroll to Top Button
- Appears after scrolling down
- Smooth scroll animation
- Always accessible

### Privacy & Security
- No data collection
- No login system
- HTTPS recommended for production
- External games hosted on third-party servers

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Tips

1. **Enable Gzip compression** on your server
2. **Use a CDN** for faster asset delivery
3. **Optimize images** using WebP format
4. **Enable browser caching** for static files
5. **Use HTTPS** for secure connections

## Troubleshooting

### Games not loading?
- Ensure JavaScript is enabled
- Check browser console for errors
- Verify internet connection
- Try a different browser

### Styling issues?
- Clear browser cache (Ctrl+Shift+Delete)
- Check CSS file is loading correctly
- Verify file paths are correct

### PHP errors?
- Check PHP version (7.0+)
- Verify file permissions
- Check error logs on hosting server

## Security Recommendations

1. **Keep PHP updated** to the latest version
2. **Use HTTPS** for all connections
3. **Implement rate limiting** for contact forms
4. **Regular backups** of website files
5. **Monitor server logs** for suspicious activity

## Support & Contact

**Email:** info@hscricket.com  
**Website:** https://hscricket.com  
**Address:** Building Number: 44, Prithviraj Road, 19, Aurangzeb Road, Near Safdarjung Tomb, New Delhi, Delhi, 110011

## License

This website uses open-source games under their respective licenses. All games are provided as-is for entertainment purposes.

## Disclaimer

- We are not responsible for external game content
- Third-party games may have their own terms
- Use at your own risk
- No warranty provided

## Version History

**v1.0 - January 13, 2026**
- Initial release
- 12 featured games
- Full responsive design
- Privacy policy and terms of service
- Contact and about pages

## Credits

- Games sourced from: https://github.com/proyecto26/awesome-jsgames
- Built with PHP, HTML5, CSS3, and JavaScript
- Designed for HSCricket Gaming Portal

---

**Last Updated:** January 13, 2026  
**Website:** https://hscricket.com
