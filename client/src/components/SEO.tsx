import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  structuredData?: object[];
}

export default function SEO({
  title = "HS Cricket - Fantasy Cricket Platform",
  description = "India's premier free educational fantasy cricket platform. Create your dream team, join challenges, and learn with cricket enthusiasts. 100% free educational platform.",
  keywords = "fantasy cricket, free cricket game, cricket challenge, fantasy sports, cricket team builder, educational platform, cricket strategy",
  canonicalUrl = "https://hscricket.com",
  ogImage = "https://hscricket.com/og-image.png",
  structuredData = [],
}: SEOProps) {
  const fullTitle = title === "Home" ? "HS Cricket - Fantasy Cricket Platform" : `${title} | HS Cricket - Fantasy Cricket Platform`;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      
      {/* Canonical URL */}
      <link rel="canonical" href={canonicalUrl} />
      
      {/* Open Graph Tags */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="HS Cricket" />
      
      {/* Twitter Card Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      
      {/* Mobile Optimization */}
      <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      <meta name="theme-color" content="#10b981" />
      
      {/* Structured Data (JSON-LD) */}
      {structuredData.map((data, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(data)}
        </script>
      ))}
    </Helmet>
  );
}

// Helper functions for common structured data
export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "HS Cricket",
    "url": "https://hscricket.com",
    "logo": "https://hscricket.com/logo-hero.png",
    "description": "India's premier free-to-play fantasy cricket platform",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Building Number: 44, Prithviraj Road, 19, Aurangzeb Road",
      "addressLocality": "New Delhi",
      "addressRegion": "Delhi",
      "postalCode": "110011",
      "addressCountry": "IN"
    }
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "HS Cricket",
    "url": "https://hscricket.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://hscricket.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };
}

export function getGameSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Game",
    "name": "HS Cricket Fantasy",
    "description": "Free-to-play fantasy cricket platform for entertainment and education. No real money involved.",
    "genre": "Sports, Strategy",
    "gamePlatform": "Web Browser, Mobile",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "INR"
    }
  };
}
