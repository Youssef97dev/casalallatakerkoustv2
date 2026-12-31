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
      "SÃ©jour Ã  la Kasbah d'If (Kasbah Dif) : Escapade & DÃ©jeuner au Bord du Lac Ã  Casa Lalla Takerkoust",
    description:
      "Vous sÃ©journez ou visitez la Kasbah d'If (Kasbah Dif) Ã  Agafay ? DÃ©couvrez Casa Lalla Takerkoust, le restaurant et day-pass incontournable au bord du lac Ã  quelques minutes.",
    image: [
      "https://casalallatakerkoust.com/images/restaurant-lake-view-casa-lalla-takerkoust.webp",
      "https://casalallatakerkoust.com/images/chic-desert-oasis-design-mykonos-inspiration.webp",
      "https://casalallatakerkoust.com/images/luxury-dining-takerkoust-mykonos-style.webp",
      "https://casalallatakerkoust.com/images/sunset-cocktails-lalla-takerkoust-lounge.webp",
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
    about: [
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
    ],
    datePublished: "2026-11-07",
    dateModified: "2026-11-07",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        "https://casalallatakerkoust.com/fr/blog/guide-kasbah-dif-agafay-casa-lalla-takerkoust/",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Ã€ quelle distance se trouve Casa Lalla Takerkoust de la Kasbah d'If (Kasbah Dif) ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Casa Lalla Takerkoust est situÃ©e Ã  environ 12 Ã  15 kilomÃ¨tres de la Kasbah d'If (Kasbah Dif), soit un court trajet panoramique de 15 Ã  20 minutes reliant le dÃ©sert d'Agafay aux berges du lac Lalla Takerkoust.",
        },
      },
      {
        "@type": "Question",
        name: "Peut-on venir dÃ©jeuner ou passer la journÃ©e (day pass) Ã  Casa Lalla Takerkoust lors d'un sÃ©jour dans le dÃ©sert d'Agafay ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oui, de nombreux voyageurs sÃ©journant Ã  la Kasbah d'If rejoignent Casa Lalla pour le dÃ©jeuner (13h00 Ã  17h00), pour un day-pass piscine ou pour des activitÃ©s nautiques avant de retourner au dÃ©sert d'Agafay en soirÃ©e.",
        },
      },
      {
        "@type": "Question",
        name: "Peut-on rÃ©server une excursion en quad reliant le lac et les pistes du dÃ©sert d'Agafay prÃ¨s de la Kasbah d'If ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oui, des circuits guidÃ©s en quad ou buggy peuvent Ãªtre facilement programmÃ©s entre les rives du lac Lalla Takerkoust et les pistes dÃ©sertiques autour de la Kasbah d'If.",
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
      <Navbar path={"/blog/kasbah-dif-agafay-guide-casa-lalla-takerkoust/"} />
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
