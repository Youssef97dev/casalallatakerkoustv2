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
      "Staying at Fairmont? Your Best Afternoon Is 20 Minutes Down the Route d'Amizmiz",
    description:
      "Staying at Fairmont in Marrakech? Drive 20 minutes down the Route d'Amizmiz to Casa Lalla Takerkoust for lakeside lunch, water sports, Agafay quads & golden hour views.",
    image: [
      "https://casalallatakerkoust.com/images/fairmont-lake-takerkoust-day-trip-casa-lalla-atlas-terrace.webp",
      "https://casalallatakerkoust.com/images/fairmont-lake-takerkoust-day-trip-whitewashed-courtyard-casa-lalla.webp",
      "https://casalallatakerkoust.com/images/fairmont-marrakech-excursion-turquoise-lake-terrace-casa-lalla-takerkoust.webp",
      "https://casalallatakerkoust.com/images/casa-lalla-takerkoust-bougainvillea-veranda-lunch-from-fairmont.webp",
      "https://casalallatakerkoust.com/images/candlelit-evening-dining-casa-lalla-takerkoust-fairmont-day-trip.webp",
    ],
    inLanguage: "en-US",
    datePublished: "2026-11-27",
    dateModified: "2026-11-27",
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
      "fairmont",
      "restaurants near fairmont",
      "things to do near fairmont",
      "day trip from fairmont",
      "fairmont marrakech",
      "route d'amizmiz",
      "casa lalla takerkoust",
    ],
    about: [
      {
        "@type": "LodgingBusiness",
        name: "Fairmont Royal Palm Marrakech",
        alternateName: "Fairmont Marrakech",
        description:
          "5-star luxury golf and spa resort located at Km 12 on the Route d'Amizmiz south of Marrakech.",
        url: "https://www.fairmont.com/en/hotels/marrakech/fairmont-royal-palm-marrakech/",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Km 12, Route d'Amizmiz",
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
          streetAddress: "Barrage Lalla Takerkoust, Route d'Amizmiz",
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
        name: "Route d'Amizmiz",
      },
    ],
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        "https://casalallatakerkoust.com/blog/fairmont-lake-takerkoust-day-trip/",
    },
  };

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "LodgingBusiness"],
    "@id": "https://casalallatakerkoust.com/#casa-lalla-takerkoust",
    name: "Casa Lalla Takerkoust",
    alternateName: "Casa Lalla Restaurant & Rural Hotel",
    description:
      "Waterfront Mediterranean-Moroccan restaurant, day club, and boutique rural hotel located directly on Lake Lalla Takerkoust along the Route d'Amizmiz at the edge of the Agafay Desert.",
    url: "https://casalallatakerkoust.com/",
    telephone: "+212675480103",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Barrage Lalla Takerkoust, Route d'Amizmiz",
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
        name: "How long is the drive from Fairmont to Casa Lalla Takerkoust?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The drive takes just 20 minutes. Because Fairmont Royal Palm Marrakech is located at Km 12 on the Route d'Amizmiz (R212), you are already positioned south of the city center. You simply follow the same open, scenic two-lane road south for approximately 25 kilometers directly to the shores of Lake Lalla Takerkoust, avoiding all city traffic and roundabouts.",
        },
      },
      {
        "@type": "Question",
        name: "Can the Fairmont concierge arrange a private transfer to Lake Lalla Takerkoust?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, the Fairmont concierge desk arranges private Mercedes chauffeur transfers directly to Casa Lalla Takerkoust upon request. Alternatively, Casa Lalla's private WhatsApp concierge can coordinate trusted door-to-door roundtrip driver transfers from Fairmont's front gates.",
        },
      },
      {
        "@type": "Question",
        name: "Do we need to reserve our lakeside lunch table and jet-ski/quad activities in advance?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Advance booking is strongly recommended, especially for weekend afternoons and sunny holidays. Pre-booking guarantees front-row shaded lakefront table seating and ensures that private high-powered jet-skis, boat pilots, and Agafay quad instructors are prepped and waiting exclusively for your party upon arrival.",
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
      <Navbar path="/fr/blog/fairmont-excursion-lac-takerkoust/" />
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
