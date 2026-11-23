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
      "Séjour au Beldi Country Club Marrakech ? Cap sur Casa Lalla Takerkoust",
    description:
      "Vous séjournez au Beldi Country Club Marrakech ? Suivez la route du Barrage jusqu'à Casa Lalla Takerkoust pour un déjeuner au bord du lac, du jet-ski et un coucher de soleil.",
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
      "hôtel beldi country club",
      "route du barrage marrakech",
      "lac lalla takerkoust",
      "casa lalla takerkoust",
    ],
    about: [
      {
        "@type": "LodgingBusiness",
        name: "Beldi Country Club",
        description:
          "Hôtel de charme, roseraie, ateliers de poterie et destination de détente situé au Km 6 de la Route du Barrage au sud de Marrakech.",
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
        servesCuisine: ["Méditerranéenne", "Marocaine"],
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
    alternateName: "Casa Lalla Restaurant & Hôtel Rural",
    description:
      "Restaurant méditerranéen-marocain au bord de l'eau, day club et hôtel rural de charme situé directement sur le lac Lalla Takerkoust le long de la Route du Barrage, aux portes du désert d'Agafay.",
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
        name: "Circuits en quad et buggy dans le désert d'Agafay",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "DJ sets au coucher du soleil et bar à cocktails artisanal",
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
        name: "Quelle est la durée du trajet entre le Beldi Country Club Marrakech et Casa Lalla Takerkoust ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Le trajet dure environ 25 à 30 minutes. Le Beldi Country Club étant déjà situé au Kilomètre 6 sur la Route du Barrage (R212), vous êtes déjà en dehors du trafic dense du centre-ville. Vous continuez simplement tout droit vers le sud sur la même route sans aucune bifurcation jusqu'à apercevoir les rives du lac Lalla Takerkoust.",
        },
      },
      {
        "@type": "Question",
        name: "La conciergerie du Beldi Country Club peut-elle organiser un transfert privé vers le lac Lalla Takerkoust ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oui, la conciergerie de l'hôtel Beldi Country Club peut réserver un véhicule avec chauffeur privé ou un taxi de confiance pour vous conduire à Casa Lalla Takerkoust. De même, le service de conciergerie de Casa Lalla peut coordonner votre prise en charge directement au portail du Beldi et assurer votre retour en fin de soirée.",
        },
      },
      {
        "@type": "Question",
        name: "Faut-il réserver sa table au bord du lac et ses activités nautiques à l'avance ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oui, la réservation est fortement recommandée, tout particulièrement pour les tables en première ligne de terrasse durant le service du midi (12h30 à 15h00) et les week-ends. Les activités nautiques telles que le jet-ski et les sorties guidées en quad dans le désert d'Agafay disposent d'un nombre de places limité afin de garantir un encadrement personnalisé et en toute sécurité.",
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
