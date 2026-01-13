# HSCricket Gaming Portal - Deployment Checklist

**Last Updated:** January 13, 2026  
**Version:** 1.0

## Pre-Deployment Verification ✓

- [x] All PHP files have been syntax-checked
- [x] All required directories exist
- [x] Logo image is in place
- [x] CSS and JavaScript files are complete
- [x] All pages are created (Home, Games, About, Contact, Privacy, Terms)
- [x] Configuration files created (.htaccess, web.config, nginx.conf)

## File Structure

```
hscricket-games/
├── index.php                    # Home page
├── .htaccess                    # Apache configuration
├── web.config                   # IIS configuration
├── nginx.conf                   # Nginx configuration
├── README.md                    # Documentation
├── DEPLOYMENT_CHECKLIST.md      # This file
├── css/
│   └── style.css               # Main stylesheet
├── js/
│   └── main.js                 # Main JavaScript
├── pages/
│   ├── games.php               # All games page
│   ├── about.php               # About page
│   ├── contact.php             # Contact page
│   ├── privacy.php             # Privacy policy
│   └── terms.php               # Terms of service
└── assets/
    └── logo.png                # Company logo
```

## Hosting Requirements

### Minimum Requirements
- PHP 7.0 or higher (tested with PHP 8.1)
- Web server (Apache, Nginx, or IIS)
- 10 MB disk space
- HTTPS support (recommended)

### Recommended Setup
- PHP 8.1+
- Apache with mod_rewrite enabled
- SSL/TLS certificate
- Gzip compression enabled
- CDN for static assets

## Deployment Steps

### 1. Upload Files
```bash
# Via FTP/SFTP
Upload all files to your hosting root directory
Ensure file permissions are set correctly:
- Directories: 755
- Files: 644
```

### 2. Configure Web Server

**For Apache:**
- Ensure mod_rewrite is enabled
- .htaccess file is already included
- Enable GZIP compression

**For Nginx:**
- Use the provided nginx.conf as reference
- Update server_name and SSL paths
- Reload nginx configuration

**For IIS:**
- Use the provided web.config file
- Enable URL Rewrite module
- Configure PHP handler

### 3. SSL/HTTPS Setup
```bash
# Obtain SSL certificate (Let's Encrypt recommended)
certbot certonly --webroot -w /var/www/hscricket-games -d hscricket.com -d www.hscricket.com

# Update web server configuration with certificate paths
```

### 4. Verify Installation
- [ ] Access index.php in browser
- [ ] Check all navigation links work
- [ ] Verify games load in modal
- [ ] Test responsive design on mobile
- [ ] Check console for JavaScript errors
- [ ] Verify CSS is loading correctly

### 5. Performance Optimization
- [ ] Enable Gzip compression
- [ ] Enable browser caching
- [ ] Optimize images (consider WebP)
- [ ] Minify CSS and JavaScript (optional)
- [ ] Set up CDN for static assets

### 6. Security Hardening
- [ ] Enable HTTPS/SSL
- [ ] Set security headers
- [ ] Configure firewall rules
- [ ] Disable directory listing
- [ ] Set proper file permissions
- [ ] Regular backups

### 7. Monitoring & Maintenance
- [ ] Set up error logging
- [ ] Monitor server performance
- [ ] Regular security updates
- [ ] Backup website files weekly
- [ ] Monitor external game links

## Configuration Files Included

### .htaccess (Apache)
- URL rewriting
- GZIP compression
- Browser caching
- Security headers
- MIME type configuration

### web.config (IIS)
- URL rewriting
- Security headers
- MIME type mapping
- Compression settings

### nginx.conf (Nginx)
- SSL/TLS configuration
- PHP-FPM handling
- Caching rules
- Security headers
- Gzip compression

## Post-Deployment Testing

### Functionality Tests
- [ ] Home page loads correctly
- [ ] All games display properly
- [ ] Game modal opens/closes
- [ ] Navigation works on all pages
- [ ] Contact form functions
- [ ] Links to external games work
- [ ] Scroll-to-top button appears

### Browser Compatibility
- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Mobile browsers

### Responsive Design
- [ ] Desktop (1920x1080)
- [ ] Tablet (768x1024)
- [ ] Mobile (375x667)
- [ ] Large screens (2560x1440)

### Performance Metrics
- [ ] Page load time < 3 seconds
- [ ] Images optimized
- [ ] CSS/JS minified (optional)
- [ ] No console errors

## Troubleshooting

### Issue: 404 errors on page navigation
**Solution:** Enable mod_rewrite (Apache) or configure URL rewriting (Nginx/IIS)

### Issue: Games not loading
**Solution:** Check JavaScript is enabled, verify external game URLs are accessible

### Issue: CSS not loading
**Solution:** Verify file paths, check MIME type configuration, clear browser cache

### Issue: PHP errors
**Solution:** Check PHP version, verify error_reporting settings, check logs

## Support & Contact

**Email:** info@hscricket.com  
**Website:** https://hscricket.com  
**Address:** Building Number: 44, Prithviraj Road, 19, Aurangzeb Road, Near Safdarjung Tomb, New Delhi, Delhi, 110011

## Important Notes

1. **External Games:** All games are hosted on external servers. Ensure your hosting allows iframe embedding.
2. **Privacy:** No personal data is collected. Review privacy policy for compliance.
3. **Maintenance:** Regularly check external game links for availability.
4. **Updates:** Keep PHP and web server updated for security.
5. **Backups:** Maintain regular backups of website files.

## Deployment Completed

- [x] Website created and tested
- [x] All files verified
- [x] Documentation complete
- [x] Ready for production deployment

**Status:** ✅ Ready for Deployment
**Date:** January 13, 2026
