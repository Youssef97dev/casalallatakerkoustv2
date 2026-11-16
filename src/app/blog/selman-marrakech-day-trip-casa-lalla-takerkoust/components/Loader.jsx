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
      "Trading the Palace for the Lake: The Ultimate Day Trip from Selman Marrakech",
    description:
      "Guests at Selman Marrakech love our lakeside oasis. Drive straight down the Amizmiz road for a luxury day pass, waterfront lunch, and sunset at Casa Lalla Takerkoust.",
    image: [
      "https://casalallatakerkoust.com/images/elegant-dining-room-lake-lalla-takerkoust-selman-excursion.webp",
      "https://casalallatakerkoust.com/images/casa-lalla-takerkoust-architecture-amizmiz-road-selman.webp",
      "https://casalallatakerkoust.com/images/sunny-terrace-restaurant-route-amizmiz-selman-marrakech.webp",
      "https://casalallatakerkoust.com/images/adrenaline-quad-biking-marrakech-desert.webp",
      "https://casalallatakerkoust.com/images/lakeside-lunch-table-day-trip-selman-marrakech.webp",
      "https://casalallatakerkoust.com/images/romantic-lake-lunch-getaway-from-selman-marrakech.webp",
      "https://casalallatakerkoust.com/images/outdoor-dining-oasis-day-trip-selman-marrakech.webp",
    ],
    datePublished: "2026-11-16",
    dateModified: "2026-11-16",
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
      "Selman Marrakech",
      "Selman Marrakech Day Pass",
      "Day Trip from Selman Marrakech",
      "Route d'Amizmiz",
      "Casa Lalla Takerkoust",
      "Lalla Takerkoust Restaurant",
      "Marrakech Luxury Day Trip",
    ],
    about: [
      {
        "@type": "Hotel",
        name: "Selman Marrakech",
        description:
          "Iconic 5-star palace hotel in Marrakech located at Km 5 Route d'Amizmiz, famed for Jacques Garcia Moorish design and purebred Arabian horses.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Km 5, Route d'Amizmiz",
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
        "https://casalallatakerkoust.com/blog/selman-marrakech-day-trip-casa-lalla-takerkoust/",
    },
  };

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "LodgingBusiness"],
    "@id": "https://casalallatakerkoust.com/#casa-lalla-takerkoust",
    name: "Casa Lalla Takerkoust",
    alternateName: "Casa Lalla Restaurant & Rural Hotel",
    description:
      "Waterfront Mediterranean-Moroccan restaurant, day club, and boutique 9-room rural hotel located directly on Lake Lalla Takerkoust at the edge of the Agafay Desert.",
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
        name: "Direct Lakeside Terrace Dining",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Lake Jet-Ski Rentals & Water Sports",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Agafay Desert Quad & Buggy Safaris",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Sunset DJ Lounge & Daybed Sunbathing",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Direct 35-Minute Scenic Drive from Selman Marrakech",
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
        name: "How far is Casa Lalla Takerkoust from Selman Marrakech?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Casa Lalla Takerkoust is located approximately 32 kilometers (about 35 minutes) straight down the Route d'Amizmiz (R212) south of Selman Marrakech. Since Selman sits at Km 5 on this exact highway, you avoid all city center traffic and roundabouts, enjoying an effortless, scenic drive through olive groves with stunning views of the approaching High Atlas Mountains.",
        },
      },
      {
        "@type": "Question",
        name: "Can the concierge at Selman Marrakech arrange transport to the lake?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, the private concierge at Selman Marrakech can easily arrange luxury private chauffeur transport (such as a Mercedes V-Class or Range Rover) directly from the hotel’s main entrance to Casa Lalla Takerkoust and back. Alternatively, you can contact our reservation concierge on WhatsApp (+212 675 480 103) to arrange private round-trip transfers tailored to your schedule.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need to book a table or day pass in advance?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, advance reservations are highly recommended, particularly for waterfront front-row tables, sunbed day passes, and weekend lunches. Guests visiting from luxury palaces like Selman Marrakech typically book their lunch table, day pass, and lake activities (such as private jet-ski sessions or Agafay buggy tours) in advance via our online booking system or directly through our WhatsApp concierge.",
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
      <Navbar path="/fr/blog/excursion-selman-marrakech-casa-lalla-takerkoust/" />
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
