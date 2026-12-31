import React from "react";
import Loader from "./components/Loader";

export const metadata = {
  title:
    "Séjour au Fairmont ? L'Excursion Parfaite à Casa Lalla Takerkoust",
  description:
    "Vous séjournez au Fairmont à Marrakech ? Suivez la route d'Amizmiz pendant 20 minutes jusqu'à Casa Lalla Takerkoust pour un déjeuner au bord du lac, du jet-ski et un coucher de soleil.",
  keywords:
    "fairmont, restaurant près du fairmont, excursion fairmont, fairmont marrakech, route d'amizmiz, lac lalla takerkoust, casa lalla takerkoust",
  alternates: {
    canonical:
      "https://casalallatakerkoust.com/fr/blog/fairmont-excursion-lac-takerkoust/",
    languages: {
      en: "https://casalallatakerkoust.com/blog/fairmont-lake-takerkoust-day-trip/",
      fr: "https://casalallatakerkoust.com/fr/blog/fairmont-excursion-lac-takerkoust/",
      "x-default":
        "https://casalallatakerkoust.com/blog/fairmont-lake-takerkoust-day-trip/",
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
      "Séjour au Fairmont ? L'Excursion Parfaite à Casa Lalla Takerkoust",
    description:
      "Vous séjournez au Fairmont à Marrakech ? Suivez la route d'Amizmiz pendant 20 minutes jusqu'à Casa Lalla Takerkoust pour un déjeuner au bord du lac, du jet-ski et un coucher de soleil.",
    url: "https://casalallatakerkoust.com/fr/blog/fairmont-excursion-lac-takerkoust/",
    siteName: "Casa Lalla Takerkoust",
    locale: "fr_FR",
    type: "article",
    images: [
      {
        url: "https://casalallatakerkoust.com/images/waterfront-terrace-lunch-amizmiz-road-selman-marrakech.webp",
        width: 1200,
        height: 630,
        alt: "Terrasse du restaurant Casa Lalla Takerkoust au bord du lac Lalla Takerkoust, excursion idéale depuis le Fairmont Marrakech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Séjour au Fairmont ? L'Excursion Parfaite à Casa Lalla Takerkoust",
    description:
      "Vous séjournez au Fairmont à Marrakech ? Suivez la route d'Amizmiz pendant 20 minutes jusqu'à Casa Lalla Takerkoust pour un déjeuner au bord du lac, du jet-ski et un coucher de soleil.",
    images: [
      "https://casalallatakerkoust.com/images/waterfront-terrace-lunch-amizmiz-road-selman-marrakech.webp",
    ],
  },
};

const page = () => {
  return <Loader />;
};

export default page;
