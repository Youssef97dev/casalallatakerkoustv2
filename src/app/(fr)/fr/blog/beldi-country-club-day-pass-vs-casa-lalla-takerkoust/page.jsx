import React from "react";
import Loader from "./components/Loader";

export const metadata = {
  title:
    "Day Pass Beldi Country Club vs Casa Lalla Takerkoust : Lequel Choisir ?",
  description:
    "Vous hésitez entre le day pass du Beldi Country Club Marrakech et Casa Lalla Takerkoust ? Continuez sur la route du Barrage pour un déjeuner au bord du lac face à l'Atlas.",
  keywords:
    "beldi country club, beldi country club day pass, beldi country club marrakech, restaurant beldi country club, meilleur day pass marrakech, route du barrage, casa lalla takerkoust",
  alternates: {
    canonical:
      "https://casalallatakerkoust.com/fr/blog/beldi-country-club-day-pass-vs-casa-lalla-takerkoust/",
    languages: {
      en: "https://casalallatakerkoust.com/blog/beldi-country-club-day-pass-vs-casa-lalla-takerkoust/",
      fr: "https://casalallatakerkoust.com/fr/blog/beldi-country-club-day-pass-vs-casa-lalla-takerkoust/",
      "x-default":
        "https://casalallatakerkoust.com/blog/beldi-country-club-day-pass-vs-casa-lalla-takerkoust/",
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
      "Day Pass Beldi Country Club vs Casa Lalla Takerkoust : Lequel Choisir ?",
    description:
      "Vous hésitez entre le day pass du Beldi Country Club Marrakech et Casa Lalla Takerkoust ? Continuez sur la route du Barrage pour un déjeuner au bord du lac face à l'Atlas.",
    url: "https://casalallatakerkoust.com/fr/blog/beldi-country-club-day-pass-vs-casa-lalla-takerkoust/",
    siteName: "Casa Lalla Takerkoust",
    locale: "fr_FR",
    type: "article",
    images: [
      {
        url: "https://casalallatakerkoust.com/images/restaurant-casa-lalla-takerkoust-terrace-lake-view.webp",
        width: 1200,
        height: 630,
        alt: "Comparatif Day Pass Beldi Country Club et Casa Lalla Takerkoust au bord du lac Lalla Takerkoust",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Day Pass Beldi Country Club vs Casa Lalla Takerkoust : Lequel Choisir ?",
    description:
      "Vous hésitez entre le day pass du Beldi Country Club Marrakech et Casa Lalla Takerkoust ? Continuez sur la route du Barrage pour un déjeuner au bord du lac face à l'Atlas.",
    images: [
      "https://casalallatakerkoust.com/images/beldi-country-club-marrakech-sunset-drinks-casa-lalla-takerkoust-terrace.webp",
    ],
  },
};

const page = () => {
  return <Loader />;
};

export default page;
