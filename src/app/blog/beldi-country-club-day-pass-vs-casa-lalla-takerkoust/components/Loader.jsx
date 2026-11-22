import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import React from "react";
import Hero from "./Hero";
import Content from "./Content";
import ButtonWtsp from "@/components/ButtonWtsp";

const Loader = () => {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "Beldi Country Club Day Pass vs. Casa Lalla Takerkoust: Rose Gardens or Waterfront Oasis?",
    description:
      "Comparing the Beldi Country Club day pass with Casa Lalla Takerkoust? Drive down the Route du Barrage to trade enclosed pools for lakefront dining, jet-skis & Atlas views.",
    image: [
      "https://casalallatakerkoust.com/images/beldi-country-club-marrakech-sunset-drinks-casa-lalla-takerkoust-terrace.webp",
      "https://casalallatakerkoust.com/images/beldi-country-club-day-pass-alternative-casa-lalla-takerkoust-lake-dining.webp",
      "https://casalallatakerkoust.com/images/route-du-barrage-restaurant-casa-lalla-takerkoust-beldi-country-club-escape.webp",
      "https://casalallatakerkoust.com/images/casa-lalla-takerkoust-restaurant-bougainvillea-terrace-beldi-day-trip.webp",
      "https://casalallatakerkoust.com/images/candlelit-dinner-casa-lalla-takerkoust-rural-hotel-route-du-barrage.webp",
      "https://casalallatakerkoust.com/images/casa-lalla-takerkoust-rural-hotel-suite-balcony-near-beldi-country-club.webp",
      "https://casalallatakerkoust.com/images/adrenaline-quad-biking-marrakech-desert.webp",
    ],
    inLanguage: "en-US",
    datePublished: "2026-11-22",
    dateModified: "2026-11-22",
    author: {
      "@type": "Organization",
      name: "Casa Lalla Takerkoust",
      url: "https://casalallatakerkoust.com/",
    },
    publisher: {
      "@type": "Organization",
      name: "Casa Lalla Takerkoust",
      logo: {
        "@type": "ImageObject",
        url: "https://casalallatakerkoust.com/casa-lalla-scarlet.png",
      },
    },
    keywords: [
      "Beldi Country Club",
      "Beldi Country Club Day Pass",
      "Beldi Country Club Marrakech",
      "Beldi Country Club Restaurant",
      "Best Day Pass Marrakech",
      "Route du Barrage Marrakech",
      "Casa Lalla Takerkoust",
    ],
    about: [
      {
        "@type": "LodgingBusiness",
        name: "Beldi Country Club",
        description:
          "Charming boutique hotel, rose gardens, pottery workshops, and day pass destination located at Km 6 on the Route du Barrage south of Marrakech.",
        url: "https://beldicountryclub.com/",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Km 6, Route du Barrage",
          addressLocality: "Marrakech",
          postalCode: "40000",
          addressCountry: "MA",
        },
      },
      {
        "@type": "Restaurant",
        name: "Casa Lalla Takerkoust Restaurant",
        servesCuisine: ["Mediterranean", "Moroccan"],
        url: "https://casalallatakerkoust.com/restaurant-casa-lalla/",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Barrage Lalla Takerkoust, Route du Barrage",
          addressLocality: "Marrakech",
          postalCode: "40000",
          addressCountry: "MA",
        },
      },
      {
        "@type": "Place",
        name: "Lake Lalla Takerkoust",
      },
      {
        "@type": "Place",
        name: "Route du Barrage",
      },
    ],
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        "https://casalallatakerkoust.com/blog/beldi-country-club-day-pass-vs-casa-lalla-takerkoust/",
    },
  };

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "LodgingBusiness"],
    "@id": "https://casalallatakerkoust.com/#casa-lalla-takerkoust",
    name: "Casa Lalla Takerkoust",
    alternateName: "Casa Lalla Restaurant & Rural Hotel",
    description:
      "Waterfront Mediterranean-Moroccan restaurant, day club, and boutique rural hotel located directly on Lake Lalla Takerkoust along the Route du Barrage at the edge of the Agafay Desert.",
    url: "https://casalallatakerkoust.com/",
    telephone: "+212675480103",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Barrage Lalla Takerkoust, Route du Barrage",
      addressLocality: "Marrakech",
      postalCode: "40000",
      addressCountry: "MA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 31.352234,
      longitude: -8.131036,
    },
    priceRange: "$$$",
    amenityFeature: [
      {
        "@type": "LocationFeatureSpecification",
        name: "Panoramic Lake & Atlas Mountain Views",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Waterfront Day Pass & Sunbeds",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Jet-Ski & Lake Water Sports",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Agafay Desert Quad & Buggy Trails",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Sunset DJ Sessions & Artisanal Cocktail Bar",
        value: true,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How far is Casa Lalla Takerkoust from Beldi Country Club Marrakech?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Casa Lalla Takerkoust is located approximately 26 kilometers further south down the exact same road—the Route du Barrage (Route d'Amizmiz / R212). The drive takes only about 25 to 30 minutes without turns or city congestion, taking you smoothly from Km 6 (Beldi Country Club) straight to the sparkling shores of Lake Lalla Takerkoust at the foot of the High Atlas Mountains.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between a Beldi Country Club day pass and a day at Casa Lalla Takerkoust?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Beldi Country Club offers an enclosed, traditional country garden atmosphere with heated swimming pools nestled among 15,000 rose bushes, greenhouse dining, and artisan pottery workshops near the city. In contrast, Casa Lalla Takerkoust delivers an expansive, open-horizon nature getaway directly perched on Lake Lalla Takerkoust. Guests enjoy waterfront Mediterranean-Moroccan dining, sunbed relaxation by the water, thrilling motorized water sports (jet-skiing), Agafay quad trails, and vibrant golden hour sunset DJ vibes.",
        },
      },
      {
        "@type": "Question",
        name: "Can I combine a morning visit to Beldi Country Club with a late lunch and sunset at Casa Lalla Takerkoust?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, this is one of the most rewarding day itineraries in Marrakech. You can spend the morning exploring the botanical rose gardens, glasshouse, and ceramic souk at Beldi Country Club at Km 6, then hop back into your car or taxi and continue south along the Route du Barrage for 25 minutes to Casa Lalla Takerkoust for a long lakeside lunch, afternoon jet-skiing or desert buggy riding, and unforgettable sunset cocktails overlooking the High Atlas Mountains.",
        },
      },
    ],
  };

  return (
    <div className="relative bg-casa-background min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(businessSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
      {/* Navbar with direct reciprocal link to the French article */}
      <Navbar path="/fr/blog/beldi-country-club-day-pass-vs-casa-lalla-takerkoust/" />
      <Hero />
      <Content />
      <Footer />
      <div className="fixed bottom-7 right-6 text-casa-scarlet z-50">
        <ButtonWtsp />
      </div>
    </div>
  );
};

export default Loader;
