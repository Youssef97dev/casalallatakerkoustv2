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
      "Camp de Luxe Ã  Agafay ou HÃ´tel Rural Casa Lalla Takerkoust : OÃ¹ Dormir aux Portes du DÃ©sert ?",
    description:
      "Vous hÃ©sitez entre un camp de luxe Ã  Agafay et l'HÃ´tel Rural Casa Lalla Takerkoust ? DÃ©couvrez le confort d'un hÃ´tel de charme et restaurant au bord du lac aux portes d'Agafay.",
    image: [
      "https://casalallatakerkoust.com/images/casalalla-hotel-rural-lalla-takerkoust-living-room-lounge.webp",
      "https://casalallatakerkoust.com/images/boutique-hotel-lalla-takerkoust-lake-view.webp",
      "https://casalallatakerkoust.com/images/casalalla-hotel-rural-lalla-takerkoust-poolside-loungers.webp",
      "https://casalallatakerkoust.com/images/casalalla-hotel-rural-lalla-takerkoust-dining-courtyard-art.webp",
      "https://casalallatakerkoust.com/images/casalalla-hotel-rural-lalla-takerkoust-swimming-pool.webp",
      "https://casalallatakerkoust.com/images/casalallatakerkoust-restaurant-lake-view-terrace.webp",
    ],
    inLanguage: "fr-FR",
    datePublished: "2026-11-10",
    dateModified: "2026-11-10",
    author: {
      "@type": "LodgingBusiness",
      name: "HÃ´tel Rural Casa Lalla Takerkoust",
      url: "https://casalallatakerkoust.com/fr/rural-hotel/",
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
      "Camp de Luxe Agafay",
      "HÃ´tel Rural Casa Lalla Takerkoust",
      "HÃ´tel Lac Lalla Takerkoust",
      "OÃ¹ Dormir DÃ©sert Agafay",
      "HÃ´tel Charme Marrakech Lac",
      "Restaurant et HÃ´tel Casa Lalla Takerkoust",
      "Kasbah d'If",
    ],
    about: [
      {
        "@type": "LodgingBusiness",
        name: "HÃ´tel Rural Casa Lalla Takerkoust",
        description:
          "HÃ´tel rural de charme intimiste de 9 chambres rÃ©tro-bohÃ¨mes et oasis de piscine privÃ©e face au lac de Lalla Takerkoust et Ã  l'Atlas.",
        url: "https://casalallatakerkoust.com/fr/rural-hotel/",
      },
      {
        "@type": "Restaurant",
        name: "Restaurant Casa Lalla Takerkoust",
        servesCuisine: ["MÃ©diterranÃ©enne", "Marocaine"],
        url: "https://casalallatakerkoust.com/fr/",
      },
      {
        "@type": "Thing",
        name: "Camp de Luxe Agafay",
      },
      {
        "@type": "Place",
        name: "Lac Lalla Takerkoust",
      },
    ],
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        "https://casalallatakerkoust.com/fr/blog/camp-de-luxe-agafay-vs-hotel-rural-casa-lalla-takerkoust/",
    },
  };

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": ["LodgingBusiness", "Restaurant"],
    "@id": "https://casalallatakerkoust.com/fr/#rural-hotel-and-restaurant",
    name: "HÃ´tel Rural & Restaurant Casa Lalla Takerkoust",
    description:
      "HÃ´tel rural de charme de 9 chambres et restaurant emblÃ©matique au bord du lac Lalla Takerkoust, aux portes du dÃ©sert d'Agafay.",
    url: "https://casalallatakerkoust.com/fr/rural-hotel/",
    telephone: "+212675480103",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Barrage Lalla Takerkoust",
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
        name: "Vue Panoramique Directe sur le Lac",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Piscine Oasis & Transats PrivÃ©s",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Chambres MaÃ§onnÃ©es ClimatObject-CoveratisÃ©es",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Restaurant Gastronomique MÃ©diterranÃ©en & Marocain sur Place",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "AccÃ¨s Direct aux Pistes d'Agafay et ActivitÃ©s Nautiques",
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
        name: "L'Ã©tablissement Casa Lalla Takerkoust dispose-t-il d'un hÃ´tel sur le mÃªme domaine que le restaurant ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oui, absolument. Casa Lalla Takerkoust rÃ©unit sur un mÃªme domaine idyllique au bord de l'eau son cÃ©lÃ¨bre restaurant mÃ©diterranÃ©en-marocain et un HÃ´tel Rural de charme intimiste. L'hÃ´tel comprend 9 chambres d'inspiration rÃ©tro-bohÃ¨me, une oasis de piscine privÃ©e, ainsi que des jardins ombragÃ©s face au lac Lalla Takerkoust et aux sommets de l'Atlas.",
        },
      },
      {
        "@type": "Question",
        name: "Vaut-il mieux dormir dans un camp de luxe Ã  Agafay ou Ã  l'HÃ´tel Rural Casa Lalla Takerkoust ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Si une nuit sous la tente dans un camp de luxe Ã  Agafay offre un dÃ©paysement certain, l'HÃ´tel Rural Casa Lalla Takerkoust garantit un niveau de confort trÃ¨s supÃ©rieur pour un sÃ©jour de plusieurs nuits : murs maÃ§onnÃ©s isolants, climatisation rÃ©versible, brise fraÃ®che du lac, piscine privÃ©e, sports nautiques et gastronomie Ã  la carte au bord de l'eau, loin de la chaleur Ã©touffante des tentes en journÃ©e et des vents nocturnes du dÃ©sert.",
        },
      },
      {
        "@type": "Question",
        name: "Ã€ quelle distance se trouve l'HÃ´tel Rural Casa Lalla Takerkoust des camps d'Agafay et de la Kasbah d'If ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "L'HÃ´tel Rural Casa Lalla Takerkoust est situÃ© Ã  seulement 12 Ã  15 kilomÃ¨tres (environ 15 Ã  20 minutes en voiture ou en 4x4) des principaux camps de luxe d'Agafay et de la Kasbah d'If. Il se trouve au point de rencontre prÃ©cis oÃ¹ le dÃ©sert de pierres rejoint les rives du lac.",
        },
      },
      {
        "@type": "Question",
        name: "Comment rÃ©server une chambre Ã  l'HÃ´tel Rural ainsi qu'une table au restaurant ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Vous pouvez rÃ©server directement votre sÃ©jour via notre page de rÃ©servation de l'HÃ´tel Rural (/fr/rural-hotel/booking) ou contacter notre conciergerie via WhatsApp (+212 675 480 103). Lors de votre rÃ©servation de chambre, notre Ã©quipe rÃ©serve automatiquement vos tables privilÃ©giÃ©es face au lac pour le dÃ©jeuner et le dÃ®ner.",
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
      {/* French Navbar with direct reciprocal link to the English article */}
      <Navbar
        path={"/blog/agafay-luxury-camp-vs-casa-lalla-takerkoust-rural-hotel/"}
      />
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
