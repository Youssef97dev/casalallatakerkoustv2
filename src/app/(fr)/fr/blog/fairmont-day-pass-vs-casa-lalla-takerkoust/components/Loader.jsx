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
      "Day Pass au Fairmont ou Casa Lalla Takerkoust : Piscine de Resort ou Oasis au Bord du Lac ?",
    description:
      "Vous comparez le day pass du Fairmont avec Casa Lalla Takerkoust ? Poursuivez 20 min sur la route d'Amizmiz pour un dÃ©jeuner au bord du lac face Ã  l'Atlas.",
    image: [
      "https://casalallatakerkoust.com/images/fairmont-day-pass-alternative-casa-lalla-takerkoust-waterfront-terrace.webp",
      "https://casalallatakerkoust.com/images/barefoot-luxury-lake-bar-casa-lalla-takerkoust-vs-fairmont-day-pass.webp",
      "https://casalallatakerkoust.com/images/casa-lalla-takerkoust-moroccan-archway-dining-near-fairmont-marrakech.webp",
      "https://casalallatakerkoust.com/images/fairmont-day-pass-vs-casa-lalla-takerkoust-golden-hour-lake-dining.webp",
      "https://casalallatakerkoust.com/images/casa-lalla-takerkoust-cactus-garden-restaurant-near-fairmont.webp",
      "https://casalallatakerkoust.com/images/fairmont-marrakech-day-pass-vs-casa-lalla-takerkoust-lake-pergola.webp",
      "https://casalallatakerkoust.com/images/lakeside-lunch-table-route-amizmiz-fairmont-day-pass-alternative.webp",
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
      "fairmont day pass",
      "day pass fairmont",
      "fairmont marrakech",
      "restaurant fairmont",
      "route d'amizmiz",
      "casa lalla takerkoust",
    ],
    about: [
      {
        "@type": "LodgingBusiness",
        name: "Fairmont Royal Palm Marrakech",
        alternateName: "Fairmont Marrakech",
        description:
          "Resort de luxe 5 Ã©toiles avec golf et spa situÃ© au Km 12 de la Route d'Amizmiz au sud de Marrakech, disposant d'une piscine de 2 000 mÂ² et du restaurant mÃ©diterranÃ©en L'Olivier.",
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
        servesCuisine: ["MÃ©diterranÃ©enne", "Marocaine"],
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
        "https://casalallatakerkoust.com/fr/blog/fairmont-day-pass-vs-casa-lalla-takerkoust/",
    },
  };

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "LodgingBusiness"],
    "@id": "https://casalallatakerkoust.com/#casa-lalla-takerkoust",
    name: "Casa Lalla Takerkoust",
    alternateName: "Casa Lalla Restaurant & HÃ´tel Rural",
    description:
      "Restaurant mÃ©diterranÃ©en-marocain au bord de l'eau, day club et hÃ´tel rural de charme situÃ© directement sur les rives du lac Lalla Takerkoust le long de la Route d'Amizmiz aux portes du dÃ©sert d'Agafay.",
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
        name: "Excursions Quad & Buggy dans le DÃ©sert d'Agafay",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "DJ Sets au Coucher de Soleil & Bar Ã  Cocktails",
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
        name: "Ã€ quelle distance se trouve Casa Lalla Takerkoust du Fairmont Marrakech ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Casa Lalla Takerkoust est situÃ©e Ã  seulement 25 kilomÃ¨tres plus au sud sur le mÃªme axe direct : la Route d'Amizmiz (R212). Le trajet depuis le Fairmont Royal Palm Marrakech (au Km 12) ne prend qu'environ 20 minutes Ã  travers des paysages de contreforts dÃ©gagÃ©s, sans aucun feu tricolore ni embouteillage urbain.",
        },
      },
      {
        "@type": "Question",
        name: "Quelle est la diffÃ©rence entre un day pass au Fairmont et une journÃ©e Ã  Casa Lalla Takerkoust ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Le Day Pass Fairmont (1 400 MAD) propose l'accÃ¨s Ã  une piscine de 2 000 mÂ², un dÃ©jeuner 3 plats au restaurant L'Olivier et un crÃ©dit spa de 200 MAD dans un cadre hÃ´telier 5 Ã©toiles feutrÃ© et traditionnel. En comparaison, Casa Lalla Takerkoust offre une escapade bohÃ¨me les pieds dans l'eau directement sur le lac Lalla Takerkoust : gastronomie mÃ©diterranÃ©enne et marocaine au bord de l'eau, sports nautiques motorisÃ©s (jet-ski), pistes de quad vers le dÃ©sert d'Agafay, transats au bord du lac et ambiance festive au coucher du soleil au son des DJ sets, sans formalisme hÃ´telier.",
        },
      },
      {
        "@type": "Question",
        name: "Faut-il rÃ©server Ã  l'avance pour le dÃ©jeuner ou les activitÃ©s nautiques Ã  Casa Lalla Takerkoust ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oui, la rÃ©servation prÃ©alable est vivement conseillÃ©e, particuliÃ¨rement lors des week-ends ensoleillÃ©s et en haute saison touristique. RÃ©server votre table vous assure un emplacement privilÃ©giÃ© en premiÃ¨re ligne face au lac, et planifier votre session de jet-ski ou votre balade en quad dans le dÃ©sert d'Agafay garantit la disponibilitÃ© immÃ©diate du matÃ©riel et des guides Ã  votre arrivÃ©e.",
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
      <Navbar path="/blog/fairmont-day-pass-vs-casa-lalla-takerkoust/" />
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
