import React from "react";
import Loader from "./components/Loader";

export const metadata = {
  title:
    "Day Pass Fairmont vs Casa Lalla Takerkoust : Lequel Choisir à Marrakech ?",
  description:
    "Vous comparez le day pass du Fairmont avec Casa Lalla Takerkoust ? Poursuivez 20 min sur la route d'Amizmiz pour un déjeuner au bord du lac face à l'Atlas.",
  keywords:
    "fairmont, fairmont day pass, day pass fairmont, fairmont marrakech, restaurant fairmont, route d'amizmiz, casa lalla takerkoust",
  alternates: {
    canonical:
      "https://casalallatakerkoust.com/fr/blog/fairmont-day-pass-vs-casa-lalla-takerkoust/",
    languages: {
      en: "https://casalallatakerkoust.com/blog/fairmont-day-pass-vs-casa-lalla-takerkoust/",
      fr: "https://casalallatakerkoust.com/fr/blog/fairmont-day-pass-vs-casa-lalla-takerkoust/",
      "x-default":
        "https://casalallatakerkoust.com/blog/fairmont-day-pass-vs-casa-lalla-takerkoust/",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title:
      "Day Pass Fairmont vs Casa Lalla Takerkoust : Lequel Choisir à Marrakech ?",
    description:
      "Vous comparez le day pass du Fairmont avec Casa Lalla Takerkoust ? Poursuivez 20 min sur la route d'Amizmiz pour un déjeuner au bord du lac face à l'Atlas.",
    url: "https://casalallatakerkoust.com/fr/blog/fairmont-day-pass-vs-casa-lalla-takerkoust/",
    siteName: "Casa Lalla Takerkoust",
    locale: "fr_FR",
    type: "article",
    images: [
      {
        url: "https://casalallatakerkoust.com/images/fairmont-day-pass-alternative-casa-lalla-takerkoust-waterfront-terrace.webp",
        width: 1200,
        height: 630,
        alt: "Comparatif Day Pass Fairmont et Casa Lalla Takerkoust au bord du lac Lalla Takerkoust",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Day Pass Fairmont vs Casa Lalla Takerkoust : Lequel Choisir à Marrakech ?",
    description:
      "Vous comparez le day pass du Fairmont avec Casa Lalla Takerkoust ? Poursuivez 20 min sur la route d'Amizmiz pour un déjeuner au bord du lac face à l'Atlas.",
    images: [
      "https://casalallatakerkoust.com/images/fairmont-day-pass-alternative-casa-lalla-takerkoust-waterfront-terrace.webp",
    ],
  },
};

const page = () => {
  return <Loader />;
};

export default page;
