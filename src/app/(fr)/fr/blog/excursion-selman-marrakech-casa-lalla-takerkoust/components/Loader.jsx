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
      "Du Palais au Lac : L'Excursion Incontournable depuis le Selman Marrakech",
    description:
      "Vous sÃ©journez au Selman Marrakech ? Suivez la route d'Amizmiz pour un dÃ©jeuner les pieds dans l'eau et un day pass au bord du lac Ã  Casa Lalla Takerkoust.",
    image: [
      "https://casalallatakerkoust.com/images/elegant-dining-room-lake-lalla-takerkoust-selman-excursion.webp",
      "https://casalallatakerkoust.com/images/casa-lalla-takerkoust-architecture-amizmiz-road-selman.webp",
      "https://casalallatakerkoust.com/images/sunny-terrace-restaurant-route-amizmiz-selman-marrakech.webp",
      "https://casalallatakerkoust.com/images/adrenaline-quad-biking-marrakech-desert.webp",
      "https://casalallatakerkoust.com/images/lakeside-lunch-table-day-trip-selman-marrakech.webp",
      "https://casalallatakerkoust.com/images/romantic-lake-lunch-getaway-from-selman-marrakech.webp",
      "https://casalallatakerkoust.com/images/outdoor-dining-oasis-day-trip-selman-marrakech.webp",
    ],
    inLanguage: "fr-FR",
    datePublished: "2026-11-16",
    dateModified: "2026-11-16",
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
      "Selman Marrakech",
      "Day pass Selman Marrakech",
      "Excursion Selman Marrakech",
      "Route d'Amizmiz",
      "Casa Lalla Takerkoust",
      "Restaurant lac Marrakech",
    ],
    about: [
      {
        "@type": "Hotel",
        name: "Selman Marrakech",
        description:
          "Palace 5 Ã©toiles d'exception Ã  Marrakech situÃ© au Km 5 Route d'Amizmiz, rÃ©putÃ© pour son architecture signÃ©e Jacques Garcia et ses pur-sang arabes.",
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
        name: "Restaurant Casa Lalla Takerkoust",
        servesCuisine: ["MÃ©diterranÃ©enne", "Marocaine"],
        url: "https://casalallatakerkoust.com/fr/restaurant-casa-lalla/",
      },
      {
        "@type": "Place",
        name: "Lac Lalla Takerkoust",
      },
      {
        "@type": "Place",
        name: "Route d'Amizmiz",
      },
    ],
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        "https://casalallatakerkoust.com/fr/blog/excursion-selman-marrakech-casa-lalla-takerkoust/",
    },
  };

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "LodgingBusiness"],
    "@id": "https://casalallatakerkoust.com/#casa-lalla-takerkoust",
    name: "Casa Lalla Takerkoust",
    alternateName: "Restaurant & HÃ´tel Rural Casa Lalla Takerkoust",
    description:
      "Restaurant mÃ©diterranÃ©en et marocain au bord de l'eau, day pass et hÃ´tel rural de 9 chambres situÃ© sur les rives du lac de Lalla Takerkoust.",
    url: "https://casalallatakerkoust.com/fr/",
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
        name: "Terrasse panoramique sur le lac",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Location de jet-ski et activitÃ©s nautiques",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Excursions en quad et buggy Ã  Agafay",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Lounge coucher de soleil avec DJ rÃ©sident",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "AccÃ¨s direct en 35 minutes depuis le Selman Marrakech",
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
        name: "Quelle est la distance entre le Selman Marrakech et Casa Lalla Takerkoust ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Casa Lalla Takerkoust est situÃ© Ã  environ 32 kilomÃ¨tres (environ 35 minutes) en ligne directe sur la Route d'Amizmiz (R212) au sud du Selman Marrakech. Ã‰tant donnÃ© que le Selman se trouve au Km 5 de la Route d'Amizmiz, vous Ã©vitez tous les embouteillages du centre de Marrakech et profitez d'une route panoramique fluide et spectaculaire vers les rives du lac.",
        },
      },
      {
        "@type": "Question",
        name: "Le concierge du Selman Marrakech peut-il organiser le transport vers le lac ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Absolument. La conciergerie privÃ©e du Selman Marrakech peut organiser votre transfert privÃ© avec chauffeur (Mercedes Classe V, Range Rover) directement depuis le perron du palace jusqu'Ã  Casa Lalla Takerkoust. Vous pouvez Ã©galement solliciter notre propre service conciergerie par WhatsApp (+212 675 480 103) pour organiser un aller-retour sur mesure avec nos partenaires agrÃ©Ã©s.",
        },
      },
      {
        "@type": "Question",
        name: "Faut-il rÃ©server une table ou un day pass Ã  l'avance ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oui, la rÃ©servation prÃ©alable est vivement conseillÃ©e, en particulier pour les tables en premiÃ¨re ligne face au lac, les transats day pass au bord de l'eau et les week-ends. Les hÃ´tes sÃ©journant dans des palaces comme le Selman Marrakech rÃ©servent gÃ©nÃ©ralement leur dÃ©jeuner, leur formule day pass et leurs loisirs (jet-ski, quads vers Agafay) en amont via notre module en ligne ou par WhatsApp.",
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
      <Navbar path="/blog/selman-marrakech-day-trip-casa-lalla-takerkoust/" />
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
