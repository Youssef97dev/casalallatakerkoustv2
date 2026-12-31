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
      "SÃ©jour au Beldi Country Club Marrakech ? Cap sur Casa Lalla Takerkoust",
    description:
      "Vous sÃ©journez au Beldi Country Club Marrakech ? Suivez la route du Barrage jusqu'Ã  Casa Lalla Takerkoust pour un dÃ©jeuner au bord du lac, du jet-ski et un coucher de soleil.",
    image: [
      "https://casalallatakerkoust.com/images/beldi-country-club-marrakech-day-trip-casa-lalla-takerkoust-atlas-view.webp",
      "https://casalallatakerkoust.com/images/beldi-country-club-marrakech-day-trip-waterfront-table-casa-lalla-takerkoust.webp",
      "https://casalallatakerkoust.com/images/mediterranean-seafood-lunch-casa-lalla-takerkoust-beldi-day-trip.webp",
      "https://casalallatakerkoust.com/images/beldi-country-club-marrakech-excursion-casa-lalla-takerkoust-sunlit-courtyard.webp",
      "https://casalallatakerkoust.com/images/casa-lalla-takerkoust-menu-route-du-barrage-lunch-beldi-country-club.webp",
      "https://casalallatakerkoust.com/images/casa-lalla-takerkoust-twilight-dinner-route-du-barrage-beldi-country-club.webp",
      "https://casalallatakerkoust.com/images/romantic-evening-table-casa-lalla-takerkoust-near-beldi-country-club.webp",
    ],
    inLanguage: "fr-FR",
    datePublished: "2026-11-23",
    dateModified: "2026-11-23",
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
      "beldi country club marrakech",
      "excursion beldi country club",
      "hÃ´tel beldi country club",
      "route du barrage marrakech",
      "lac lalla takerkoust",
      "casa lalla takerkoust",
    ],
    about: [
      {
        "@type": "LodgingBusiness",
        name: "Beldi Country Club",
        description:
          "HÃ´tel de charme, roseraie, ateliers de poterie et destination de dÃ©tente situÃ© au Km 6 de la Route du Barrage au sud de Marrakech.",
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
        "https://casalallatakerkoust.com/fr/blog/beldi-country-club-marrakech-excursion-lac-takerkoust/",
    },
  };

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "LodgingBusiness"],
    "@id": "https://casalallatakerkoust.com/#casa-lalla-takerkoust",
    name: "Casa Lalla Takerkoust",
    alternateName: "Casa Lalla Restaurant & HÃ´tel Rural",
    description:
      "Restaurant mÃ©diterranÃ©en-marocain au bord de l'eau, day club et hÃ´tel rural de charme situÃ© directement sur le lac Lalla Takerkoust le long de la Route du Barrage, aux portes du dÃ©sert d'Agafay.",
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
        name: "Vue panoramique sur le lac et l'Atlas",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Day pass et transats les pieds dans l'eau",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Jet-ski et sports nautiques sur le lac",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Circuits en quad et buggy dans le dÃ©sert d'Agafay",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "DJ sets au coucher du soleil et bar Ã  cocktails artisanal",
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
        name: "Quelle est la durÃ©e du trajet entre le Beldi Country Club Marrakech et Casa Lalla Takerkoust ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Le trajet dure environ 25 Ã  30 minutes. Le Beldi Country Club Ã©tant dÃ©jÃ  situÃ© au KilomÃ¨tre 6 sur la Route du Barrage (R212), vous Ãªtes dÃ©jÃ  en dehors du trafic dense du centre-ville. Vous continuez simplement tout droit vers le sud sur la mÃªme route sans aucune bifurcation jusqu'Ã  apercevoir les rives du lac Lalla Takerkoust.",
        },
      },
      {
        "@type": "Question",
        name: "La conciergerie du Beldi Country Club peut-elle organiser un transfert privÃ© vers le lac Lalla Takerkoust ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oui, la conciergerie de l'hÃ´tel Beldi Country Club peut rÃ©server un vÃ©hicule avec chauffeur privÃ© ou un taxi de confiance pour vous conduire Ã  Casa Lalla Takerkoust. De mÃªme, le service de conciergerie de Casa Lalla peut coordonner votre prise en charge directement au portail du Beldi et assurer votre retour en fin de soirÃ©e.",
        },
      },
      {
        "@type": "Question",
        name: "Faut-il rÃ©server sa table au bord du lac et ses activitÃ©s nautiques Ã  l'avance ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oui, la rÃ©servation est fortement recommandÃ©e, tout particuliÃ¨rement pour les tables en premiÃ¨re ligne de terrasse durant le service du midi (12h30 Ã  15h00) et les week-ends. Les activitÃ©s nautiques telles que le jet-ski et les sorties guidÃ©es en quad dans le dÃ©sert d'Agafay disposent d'un nombre de places limitÃ© afin de garantir un encadrement personnalisÃ© et en toute sÃ©curitÃ©.",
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
      <Navbar path="/blog/beldi-country-club-marrakech-lake-takerkoust-day-trip/" />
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
