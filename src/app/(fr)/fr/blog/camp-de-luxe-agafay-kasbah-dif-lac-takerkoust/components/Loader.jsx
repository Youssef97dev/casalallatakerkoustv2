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
      "Camp de Luxe Agafay & Kasbah d'If : L'Escapade IdÃ©ale au Lac Lalla Takerkoust",
    description:
      "Vous rÃ©servez un camp de luxe Ã  Agafay ou un sÃ©jour Ã  la Kasbah d'If (Kasbah Dif) ? ComplÃ©tez votre expÃ©rience dÃ©sert par un dÃ©jeuner au bord de l'eau Ã  Casa Lalla Takerkoust.",
    image: [
      "https://casalallatakerkoust.com/images/casalallatakerkoust-restaurant-lake-view-terrace.webp",
      "https://casalallatakerkoust.com/images/lalla-takerkoust-lake-sunset-agafay-desert.webp",
      "https://casalallatakerkoust.com/images/casalallatakerkoust-restaurant-arched-patio-dining.webp",
      "https://casalallatakerkoust.com/images/agafay-luxury-camp-poolside-lalla-takerkoust.webp",
      "https://casalallatakerkoust.com/images/kasbah-dif-rooftop-terrace-lake-views.webp",
    ],
    inLanguage: "fr-FR",
    author: {
      "@type": "Restaurant",
      name: "Casa Lalla Takerkoust",
      url: "https://casalallatakerkoust.com/fr/",
    },
    publisher: {
      "@type": "Restaurant",
      name: "Casa Lalla Takerkoust",
      logo: {
        "@type": "ImageObject",
        url: "https://casalallatakerkoust.com/casa-lalla-scarlet.png",
      },
    },
    keywords: [
      "Camp de Luxe Agafay",
      "Kasbah d'If",
      "Kasbah Dif",
      "Casa Lalla Takerkoust",
    ],
    about: [
      {
        "@type": "Thing",
        name: "Camp de Luxe Agafay",
      },
      {
        "@type": "Thing",
        name: "Kasbah d'If",
        sameAs: "https://www.kasbahdif.com",
      },
      {
        "@type": "Restaurant",
        name: "Casa Lalla Takerkoust",
        url: "https://casalallatakerkoust.com/fr/",
      },
      {
        "@type": "Place",
        name: "Lac Lalla Takerkoust",
      },
    ],
    datePublished: "2026-11-10",
    dateModified: "2026-11-10",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        "https://casalallatakerkoust.com/fr/blog/camp-de-luxe-agafay-kasbah-dif-lac-takerkoust/",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Ã€ quelle distance se trouve Casa Lalla Takerkoust de la Kasbah d'If et des principaux camps de luxe d'Agafay ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Casa Lalla Takerkoust est situÃ©e Ã  seulement 12 Ã  15 kilomÃ¨tres (soit 15 Ã  20 minutes de route panoramique) de la Kasbah d'If (Kasbah Dif) et des grands camps de luxe d'Agafay, reliant directement le plateau minÃ©ral aux berges rafraÃ®chissantes du lac Lalla Takerkoust.",
        },
      },
      {
        "@type": "Question",
        name: "Peut-on venir dÃ©jeuner et faire du jet-ski Ã  Casa Lalla Takerkoust sans passer la nuit au lac ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oui, parfaitement. De nombreux voyageurs rÃ©sidant en camp de luxe Ã  Agafay ou Ã  la Kasbah d'If viennent passer l'aprÃ¨s-midi Ã  Casa Lalla Takerkoust pour dÃ©jeuner au bord de l'eau (service de 13h00 Ã  17h00), profiter de la piscine et s'adonner au jet-ski avant de regagner leur camp sous les Ã©toiles.",
        },
      },
      {
        "@type": "Question",
        name: "Quel est le meilleur moyen de transport pour relier un camp de luxe d'Agafay, la Kasbah Dif et le lac Lalla Takerkoust ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Vous pouvez rÃ©server un chauffeur privÃ© en 4x4 ou SUV climatisÃ© via votre conciergerie (15 Ã  20 minutes de trajet), ou opter pour une excitante randonnÃ©e guidÃ©e en quad ou buggy qui traverse les collines lunaires d'Agafay pour dÃ©boucher directement sur la terrasse de Casa Lalla Takerkoust.",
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
          __html: JSON.stringify(faqSchema),
        }}
      />
      {/* French Navbar with direct reciprocal link to the English article */}
      <Navbar
        path={"/blog/agafay-luxury-camp-kasbah-dif-lake-takerkoust-itinerary/"}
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
