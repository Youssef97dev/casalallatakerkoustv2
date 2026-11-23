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
      "Staying at Beldi Country Club? The Ultimate Lake Lalla Takerkoust Day Trip",
    description:
      "Staying at Beldi Country Club Marrakech? Follow the Route du Barrage straight to Casa Lalla Takerkoust for lakeside lunch, water sports, Agafay quads & golden hour views.",
    image: [
      "https://casalallatakerkoust.com/images/beldi-country-club-marrakech-day-trip-casa-lalla-takerkoust-atlas-view.webp",
      "https://casalallatakerkoust.com/images/beldi-country-club-marrakech-day-trip-waterfront-table-casa-lalla-takerkoust.webp",
      "https://casalallatakerkoust.com/images/mediterranean-seafood-lunch-casa-lalla-takerkoust-beldi-day-trip.webp",
      "https://casalallatakerkoust.com/images/beldi-country-club-marrakech-excursion-casa-lalla-takerkoust-sunlit-courtyard.webp",
      "https://casalallatakerkoust.com/images/casa-lalla-takerkoust-menu-route-du-barrage-lunch-beldi-country-club.webp",
      "https://casalallatakerkoust.com/images/casa-lalla-takerkoust-twilight-dinner-route-du-barrage-beldi-country-club.webp",
      "https://casalallatakerkoust.com/images/romantic-evening-table-casa-lalla-takerkoust-near-beldi-country-club.webp",
    ],
    inLanguage: "en-US",
    datePublished: "2026-11-23",
    dateModified: "2026-11-23",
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
      "beldi country club marrakech",
      "things to do near beldi country club",
      "beldi country club hotel",
      "route du barrage marrakech",
      "lalla takerkoust day trip",
      "casa lalla takerkoust",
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
        "https://casalallatakerkoust.com/blog/beldi-country-club-marrakech-lake-takerkoust-day-trip/",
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
        name: "How long is the drive from Beldi Country Club Marrakech to Casa Lalla Takerkoust?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The drive takes approximately 25 to 30 minutes. Because Beldi Country Club is already positioned at Kilometre 6 on the Route du Barrage (R212), you are already south of the city center. You simply continue driving south on the exact same road without any turns, city traffic, or complicated navigation until you reach the shores of Lake Lalla Takerkoust at Casa Lalla.",
        },
      },
      {
        "@type": "Question",
        name: "Can the Beldi Country Club concierge arrange a private transfer to Lake Lalla Takerkoust?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, the concierge desk at Beldi Country Club can easily arrange a private car or reputable taxi for your transfer down the Route du Barrage. Alternatively, Casa Lalla Takerkoust's dedicated guest relations team can coordinate a luxury private transfer to pick you up directly from the Beldi reception gate and return you at the end of the evening.",
        },
      },
      {
        "@type": "Question",
        name: "Do we need to reserve our lakeside lunch table and water sports in advance?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, advance reservations are strongly recommended—particularly for prime waterfront deck tables during peak lunch hours (12:30 PM to 3:00 PM) and on weekends. Motorized water sports like jet-skiing and guided Agafay quad/buggy safaris have limited slots per day to ensure personalized attention and safety, so booking ahead guarantees your preferred timing.",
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
      <Navbar path="/fr/blog/beldi-country-club-marrakech-excursion-lac-takerkoust/" />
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
