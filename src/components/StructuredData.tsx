export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Soul Brew Coffee",
    "description": "Your urban, artsy destination for premium coffee, delicious brunch, and community vibes.",
    "url": "https://soulbrewcoffee.com",
    "logo": "https://soulbrewcoffee.com/logo.png",
    "image": "https://soulbrewcoffee.com/og-image.jpg",
    "telephone": "(555) 123-4567",
    "email": "hello@soulbrewcoffee.com",
    "priceRange": "$$",
    "currenciesAccepted": "USD",
    "paymentAccepted": "Cash, Credit Card, Debit Card",
    "openingHours": "Mo-Fr 06:00-20:00, Sa-Su 07:00-21:00",
    "hasMap": "https://maps.google.com/?q=123+Main+Street+Downtown+NY+10001",
    
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "123 Main Street",
      "addressLocality": "Downtown",
      "addressRegion": "NY",
      "postalCode": "10001",
      "addressCountry": "US"
    },
    
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 40.7128,
      "longitude": -74.0060
    },
    
    "sameAs": [
      "https://facebook.com/soulbrewcoffee",
      "https://instagram.com/soulbrewcoffee",
      "https://twitter.com/soulbrewcoffee"
    ],
    
    "department": [
      {
        "@type": "FoodEstablishment",
        "name": "Soul Brew Coffee - Downtown",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "123 Main Street",
          "addressLocality": "Downtown",
          "addressRegion": "NY",
          "postalCode": "10001",
          "addressCountry": "US"
        }
      },
      {
        "@type": "FoodEstablishment",
        "name": "Soul Brew Coffee - Arts District",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "456 Creative Avenue",
          "addressLocality": "Arts District",
          "addressRegion": "NY",
          "postalCode": "10002",
          "addressCountry": "US"
        }
      },
      {
        "@type": "FoodEstablishment",
        "name": "Soul Brew Coffee - Riverside",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "789 River Road",
          "addressLocality": "Riverside",
          "addressRegion": "NY",
          "postalCode": "10003",
          "addressCountry": "US"
        }
      },
      {
        "@type": "FoodEstablishment",
        "name": "Soul Brew Coffee - University",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "321 Campus Drive",
          "addressLocality": "University Area",
          "addressRegion": "NY",
          "postalCode": "10004",
          "addressCountry": "US"
        }
      }
    ],
    
    "servesCuisine": ["Coffee", "Brunch", "American", "Pastries"],
    "menu": "https://soulbrewcoffee.com/order-food",
    
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "234"
    },
    
    "potentialAction": {
      "@type": "OrderAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://soulbrewcoffee.com/order-food"
      },
      "deliveryMethod": [
        {
          "@type": "DeliveryMethod",
          "name": "Pickup"
        },
        {
          "@type": "DeliveryMethod",
          "name": "Delivery"
        }
      ]
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}