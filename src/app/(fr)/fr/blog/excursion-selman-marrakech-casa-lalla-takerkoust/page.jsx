import React from "react";
import Loader from "./components/Loader";

export const metadata = {
  title: "Séjour au Selman Marrakech ? L'Excursion Parfaite au Bord du Lac",
  description:
    "Vous séjournez au Selman Marrakech ? Suivez la route d'Amizmiz pour un déjeuner les pieds dans l'eau et un day pass au bord du lac à Casa Lalla Takerkoust.",
  keywords:
    "selman marrakech, day pass selman marrakech, excursion selman marrakech, route d'amizmiz, casa lalla takerkoust, restaurant lac marrakech",
  alternates: {
    canonical:
      "https://casalallatakerkoust.com/fr/blog/excursion-selman-marrakech-casa-lalla-takerkoust/",
    languages: {
      en: "https://casalallatakerkoust.com/blog/selman-marrakech-day-trip-casa-lalla-takerkoust/",
      fr: "https://casalallatakerkoust.com/fr/blog/excursion-selman-marrakech-casa-lalla-takerkoust/",
      "x-default":
        "https://casalallatakerkoust.com/blog/selman-marrakech-day-trip-casa-lalla-takerkoust/",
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
    title: "Séjour au Selman Marrakech ? L'Excursion Parfaite au Bord du Lac",
    description:
      "Vous séjournez au Selman Marrakech ? Suivez la route d'Amizmiz pour un déjeuner les pieds dans l'eau et un day pass au bord du lac à Casa Lalla Takerkoust.",
    url: "https://casalallatakerkoust.com/fr/blog/excursion-selman-marrakech-casa-lalla-takerkoust/",
    siteName: "Casa Lalla Takerkoust",
    locale: "fr_FR",
    type: "article",
    images: [
      {
        url: "https://casalallatakerkoust.com/images/restaurant-casa-lalla-takerkoust-terrace-lake-view.webp",
        width: 1200,
        height: 630,
        alt: "Excursion à Casa Lalla Takerkoust depuis le Selman Marrakech avec vue sur le lac Lalla Takerkoust",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Séjour au Selman Marrakech ? L'Excursion Parfaite au Bord du Lac",
    description:
      "Vous séjournez au Selman Marrakech ? Suivez la route d'Amizmiz pour un déjeuner les pieds dans l'eau et un day pass au bord du lac à Casa Lalla Takerkoust.",
    images: [
      "https://casalallatakerkoust.com/images/restaurant-casa-lalla-takerkoust-terrace-lake-view.webp",
    ],
  },
};

const page = () => {
  return <Loader />;
};

export default page;
