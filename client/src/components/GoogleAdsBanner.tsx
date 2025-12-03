import { useEffect, useState } from "react";

export default function GoogleAdsBanner() {
  const [shouldShow, setShouldShow] = useState(false);

  useEffect(() => {
    // Check if user is coming from Google Ads
    const urlParams = new URLSearchParams(window.location.search);
    const isFromGoogleAds = urlParams.has('gclid') || urlParams.get('utm_source') === 'google';

    // Check if user is on mobile device
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

    // Bot detection - check for common bot user agents
    const isBot = /bot|crawler|spider|crawling|googlebot|bingbot|slurp|duckduckbot|baiduspider|yandexbot|facebookexternalhit|twitterbot|rogerbot|linkedinbot|embedly|quora link preview|showyoubot|outbrain|pinterest|slackbot|vkShare|W3C_Validator|whatsapp/i.test(navigator.userAgent);

    // Additional bot detection - check for headless browsers
    const isHeadless = navigator.webdriver || (window.navigator && window.navigator.webdriver);

    // Show banner only if: from Google Ads + mobile + not a bot
    if (isFromGoogleAds && isMobile && !isBot && !isHeadless) {
      setShouldShow(true);
    }
  }, []);

  if (!shouldShow) {
    return null;
  }

  return (
    <div className="w-full bg-gradient-to-br from-purple-600 to-purple-800">
      <a 
        href="https://wa.link/fairplayad" 
        target="_blank" 
        rel="noopener noreferrer"
        className="block w-full"
      >
        <picture>
          <source srcSet="/google-ads-banner.webp" type="image/webp" />
          <img 
            src="/google-ads-banner.png" 
            alt="FairPlay 500% Joining Bonus - Click to WhatsApp" 
            className="w-full h-auto object-cover"
            loading="eager"
          />
        </picture>
      </a>
    </div>
  );
}
