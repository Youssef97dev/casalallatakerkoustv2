import Footer from "@/app/(fr)/fr/components/Footer";
import Navbar from "@/app/(fr)/fr/components/Navbar";
import React from "react";
import Hero from "./Hero";
import Content from "./Content";
import ButtonWtsp from "@/components/ButtonWtsp";

const Loader = () => {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "Day Pass au Beldi Country Club ou Casa Lalla Takerkoust : Jardins de Roses ou Oasis au Bord du Lac ?",
    description:
      "Vous hÃ©sitez entre le day pass du Beldi Country Club Marrakech et Casa Lalla Takerkoust ? Continuez sur la route du Barrage pour un dÃ©jeuner au bord du lac face Ã  l'Atlas.",
    image: [
      "https://casalallatakerkoust.com/images/beldi-country-club-marrakech-sunset-drinks-casa-lalla-takerkoust-terrace.webp",
      "https://casalallatakerkoust.com/images/beldi-country-club-day-pass-alternative-casa-lalla-takerkoust-lake-dining.webp",
      "https://casalallatakerkoust.com/images/route-du-barrage-restaurant-casa-lalla-takerkoust-beldi-country-club-escape.webp",
      "https://casalallatakerkoust.com/images/casa-lalla-takerkoust-restaurant-bougainvillea-terrace-beldi-day-trip.webp",
      "https://casalallatakerkoust.com/images/candlelit-dinner-casa-lalla-takerkoust-rural-hotel-route-du-barrage.webp",
      "https://casalallatakerkoust.com/images/casa-lalla-takerkoust-rural-hotel-suite-balcony-near-beldi-country-club.webp",
      "https://casalallatakerkoust.com/images/adrenaline-quad-biking-marrakech-desert.webp",
    ],
    inLanguage: "fr-FR",
    datePublished: "2026-11-22",
    dateModified: "2026-11-22",
    author: {
      "@type": "Organization",
      name: "Casa Lalla Takerkoust",
      url: "https://casalallatakerkoust.com/fr/",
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
      "Restaurant Beldi Country Club",
      "Meilleur Day Pass Marrakech",
      "Route du Barrage",
      "Casa Lalla Takerkoust",
    ],
    about: [
      {
        "@type": "LodgingBusiness",
        name: "Beldi Country Club",
        description:
          "HÃ´tel de charme, roseraie, ateliers de poterie et destination de day pass situÃ© au Km 6 de la Route du Barrage au sud de Marrakech.",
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
        name: "Restaurant Casa Lalla Takerkoust",
        servesCuisine: ["MÃ©diterranÃ©enne", "Marocaine"],
        url: "https://casalallatakerkoust.com/fr/restaurant-casa-lalla/",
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
        name: "Lac Lalla Takerkoust",
      },
      {
        "@type": "Place",
        name: "Route du Barrage",
      },
    ],
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        "https://casalallatakerkoust.com/fr/blog/beldi-country-club-day-pass-vs-casa-lalla-takerkoust/",
    },
  };

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "LodgingBusiness"],
    "@id": "https://casalallatakerkoust.com/#casa-lalla-takerkoust",
    name: "Casa Lalla Takerkoust",
    alternateName: "Casa Lalla Restaurant & HÃ´tel Rural",
    description:
      "Restaurant panoramique mÃ©diterranÃ©o-marocain, day pass les pieds dans l'eau et hÃ´tel rural de charme situÃ© directement sur le lac Lalla Takerkoust, sur la route du Barrage aux portes du dÃ©sert d'Agafay.",
    url: "https://casalallatakerkoust.com/fr/",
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
        name: "Vue Panoramique Directe sur le Lac et l'Atlas",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Day Pass et Transats au Bord de l'Eau",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Location de Jet-Ski et Sports Nautiques",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Circuits Quads et Buggies dans le DÃ©sert d'Agafay",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "DJ Sessions au Coucher du Soleil et Bar Ã  Cocktails",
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
        name: "Quelle est la distance entre le Beldi Country Club Marrakech et Casa Lalla Takerkoust ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Casa Lalla Takerkoust se situe Ã  seulement 26 kilomÃ¨tres plus au sud sur la mÃªme route directeâ€”la Route du Barrage (Route d'Amizmiz / R212). Le trajet dure environ 25 Ã  30 minutes sans virages serrÃ©s ni feux rouges, vous menant directement du Km 6 (Beldi Country Club) aux rives turquoise du lac Lalla Takerkoust au pied du Haut Atlas.",
        },
      },
      {
        "@type": "Question",
        name: "Quelle est la diffÃ©rence entre un day pass au Beldi Country Club et une journÃ©e Ã  Casa Lalla Takerkoust ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Le Beldi Country Club propose une ambiance champÃªtre et bucolique dans un domaine clos aux portes de la ville, avec des piscines chauffÃ©es entourÃ©es de roseraies, une orangerie en verre et des ateliers d'artisanat. Casa Lalla Takerkoust offre une escapade nature spectaculaire en plein air, directement au bord de l'eau. Vous y profitez d'une cuisine mÃ©diterranÃ©o-marocaine de partage, de transats face au lac, de sports nautiques comme le jet-ski, d'excursions en quad dans le dÃ©sert d'Agafay et d'une ambiance musicale festive au coucher du soleil.",
        },
      },
      {
        "@type": "Question",
        name: "Peut-on combiner une visite matinale du Beldi Country Club avec un dÃ©jeuner et un coucher de soleil Ã  Casa Lalla Takerkoust ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Absolument, c'est l'un des itinÃ©raires Ã  la journÃ©e les plus plÃ©biscitÃ©s de Marrakech. Vous pouvez consacrer votre matinÃ©e Ã  flÃ¢ner dans la roseraie, la serre et les ateliers de cÃ©ramique du Beldi Country Club au Km 6, puis reprendre la route du Barrage pendant 25 minutes vers le sud pour savourer un dÃ©jeuner les pieds dans l'eau, une session de jet-ski ou de quad Ã  Agafay, et un apÃ©ritif inoubliable face au coucher de soleil sur l'Atlas Ã  Casa Lalla Takerkoust.",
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
      {/* Navbar avec lien rÃ©ciproque vers l'article en anglais */}
      <Navbar path="/blog/beldi-country-club-day-pass-vs-casa-lalla-takerkoust/" />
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
