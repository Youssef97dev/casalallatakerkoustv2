import Footer from "@/app/fr/components/Footer";
import Navbar from "@/app/fr/components/Navbar";
import React from "react";
import Hero from "./Hero";
import Content from "./Content";
import ButtonWtsp from "@/components/ButtonWtsp";

const Loader = () => {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "Séjour au Fairmont ? Votre Plus Bel Après-Midi Vous Attend à 20 Minutes sur la Route d'Amizmiz",
    description:
      "Vous séjournez au Fairmont à Marrakech ? Suivez la route d'Amizmiz pendant 20 minutes jusqu'à Casa Lalla Takerkoust pour un déjeuner au bord du lac, du jet-ski et un coucher de soleil.",
    image: [
      "https://casalallatakerkoust.com/images/fairmont-lake-takerkoust-day-trip-casa-lalla-atlas-terrace.webp",
      "https://casalallatakerkoust.com/images/fairmont-lake-takerkoust-day-trip-whitewashed-courtyard-casa-lalla.webp",
      "https://casalallatakerkoust.com/images/fairmont-marrakech-excursion-turquoise-lake-terrace-casa-lalla-takerkoust.webp",
      "https://casalallatakerkoust.com/images/casa-lalla-takerkoust-bougainvillea-veranda-lunch-from-fairmont.webp",
      "https://casalallatakerkoust.com/images/candlelit-evening-dining-casa-lalla-takerkoust-fairmont-day-trip.webp",
    ],
    inLanguage: "fr-FR",
    datePublished: "2026-11-27",
    dateModified: "2026-11-27",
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
      "fairmont",
      "restaurant près du fairmont",
      "excursion fairmont",
      "fairmont marrakech",
      "route d'amizmiz",
      "lac lalla takerkoust",
      "casa lalla takerkoust",
    ],
    about: [
      {
        "@type": "LodgingBusiness",
        name: "Fairmont Royal Palm Marrakech",
        alternateName: "Fairmont Marrakech",
        description:
          "Resort de luxe 5 étoiles avec golf et spa situé au Km 12 de la Route d'Amizmiz au sud de Marrakech.",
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
        name: "Restaurant Casa Lalla Takerkoust",
        servesCuisine: ["Méditerranéenne", "Marocaine"],
        url: "https://casalallatakerkoust.com/fr/restaurant-casa-lalla/",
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
        "https://casalallatakerkoust.com/fr/blog/fairmont-excursion-lac-takerkoust/",
    },
  };

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "LodgingBusiness"],
    "@id": "https://casalallatakerkoust.com/#casa-lalla-takerkoust",
    name: "Casa Lalla Takerkoust",
    alternateName: "Casa Lalla Restaurant & Hôtel Rural",
    description:
      "Restaurant méditerranéen-marocain au bord de l'eau, day club et hôtel rural de charme situé directement sur les rives du lac Lalla Takerkoust le long de la Route d'Amizmiz aux portes du désert d'Agafay.",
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
        name: "Vue Panoramique sur le Lac et l'Atlas",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Day Pass au Bord de l'Eau & Transats",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Jet-Ski & Sports Nautiques",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Excursions Quad & Buggy dans le Désert d'Agafay",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "DJ Sets au Coucher de Soleil & Bar à Cocktails",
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
        name: "Combien de temps faut-il pour rejoindre Casa Lalla Takerkoust depuis le Fairmont ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Le trajet ne prend que 20 minutes. Le Fairmont Royal Palm Marrakech étant situé au Km 12 de la Route d'Amizmiz (R212), vous êtes déjà au sud du centre-ville. Il suffit d'emprunter cette même route droite et fluide sur environ 25 kilomètres pour arriver directement aux rives du lac Lalla Takerkoust, en évitant les feux de circulation et les ronds-points encombrés.",
        },
      },
      {
        "@type": "Question",
        name: "Le concierge du Fairmont peut-il organiser un transfert privé vers le lac Lalla Takerkoust ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oui, la conciergerie du Fairmont réserve quotidiennement des transferts avec chauffeur privé vers Casa Lalla Takerkoust. Vous pouvez également contacter la conciergerie WhatsApp de Casa Lalla pour coordonner un aller-retour porte-à-porte depuis le portail du Fairmont.",
        },
      },
      {
        "@type": "Question",
        name: "Faut-il réserver notre table de déjeuner et les activités nautiques/quad à l'avance ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "La réservation préalable est vivement recommandée, en particulier les week-ends ensoleillés et en haute saison. Cela vous garantit les tables ombragées de premier rang en bordure d'eau et assure que les jet-skis, bateaux et guides de quad à Agafay soient préparés et disponibles dès votre arrivée.",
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
      {/* Navbar avec lien réciproque vers l'article en anglais */}
      <Navbar path="/blog/fairmont-lake-takerkoust-day-trip/" />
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
