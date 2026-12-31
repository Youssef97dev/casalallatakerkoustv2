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
      "Fairmont Day Pass vs. Casa Lalla Takerkoust: Resort Pool or Waterfront Oasis?",
    description:
      "Comparing the Fairmont day pass with Casa Lalla Takerkoust? Drive 20 min down the Route d'Amizmiz for lakefront lunch, jet-skis & Atlas Mountain views.",
    image: [
      "https://casalallatakerkoust.com/images/fairmont-day-pass-alternative-casa-lalla-takerkoust-waterfront-terrace.webp",
      "https://casalallatakerkoust.com/images/barefoot-luxury-lake-bar-casa-lalla-takerkoust-vs-fairmont-day-pass.webp",
      "https://casalallatakerkoust.com/images/casa-lalla-takerkoust-moroccan-archway-dining-near-fairmont-marrakech.webp",
      "https://casalallatakerkoust.com/images/fairmont-day-pass-vs-casa-lalla-takerkoust-golden-hour-lake-dining.webp",
      "https://casalallatakerkoust.com/images/casa-lalla-takerkoust-cactus-garden-restaurant-near-fairmont.webp",
      "https://casalallatakerkoust.com/images/fairmont-marrakech-day-pass-vs-casa-lalla-takerkoust-lake-pergola.webp",
      "https://casalallatakerkoust.com/images/lakeside-lunch-table-route-amizmiz-fairmont-day-pass-alternative.webp",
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
      "fairmont day pass",
      "fairmont marrakech",
      "fairmont restaurant",
      "best day pass marrakech",
      "route d'amizmiz",
      "casa lalla takerkoust",
    ],
    about: [
      {
        "@type": "LodgingBusiness",
        name: "Fairmont Royal Palm Marrakech",
        alternateName: "Fairmont Marrakech",
        description:
          "5-star luxury golf and spa resort located at Km 12 on the Route d'Amizmiz south of Marrakech, featuring a 2,000 m² swimming pool and Mediterranean dining at L'Olivier.",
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
        "https://casalallatakerkoust.com/blog/fairmont-day-pass-vs-casa-lalla-takerkoust/",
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
        name: "How far is Casa Lalla Takerkoust from Fairmont Marrakech?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Casa Lalla Takerkoust is situated just 25 kilometers further south along the exact same arterial road—the Route d'Amizmiz (R212). The drive from Fairmont Royal Palm Marrakech (at Km 12) to Casa Lalla Takerkoust takes roughly 20 minutes through gentle foothill scenery without roundabouts, traffic signals, or city congestion.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between a Fairmont day pass and a day at Casa Lalla Takerkoust?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The Fairmont Day Pass (typically priced at 1,400 MAD) provides access to a 2,000 m² swimming pool, manicured golf estate grounds, a 3-course Mediterranean lunch at L'Olivier, and a 200 MAD spa credit in a formal 5-star hotel setting. In contrast, Casa Lalla Takerkoust offers an unconfined, bohemian waterfront paradise directly on the shoreline of Lake Lalla Takerkoust. Guests enjoy fresh Mediterranean-Moroccan dining right by the water, thrilling motorized water sports like jet-skiing, immediate access to Agafay Desert quad trails, and vibrant golden hour sunset DJ sessions with zero hotel formality.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need to book a table or water sports in advance at Casa Lalla Takerkoust?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, advance reservations are strongly recommended—particularly on weekends and during peak holiday seasons. Reserving your lunch table guarantees prime front-row panoramic seating overlooking the lake, and scheduling your jet-ski, boat cruise, or Agafay quad bike excursion ensures dedicated equipment and bilingual guide readiness upon your arrival.",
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
      <Navbar path="/fr/blog/fairmont-day-pass-vs-casa-lalla-takerkoust/" />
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
