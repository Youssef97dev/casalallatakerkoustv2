import React from "react";
import Loader from "./components/Loader";

export const metadata = {
  title:
    "Séjour au Beldi Country Club Marrakech ? Cap sur Casa Lalla Takerkoust",
  description:
    "Vous séjournez au Beldi Country Club Marrakech ? Suivez la route du Barrage jusqu'à Casa Lalla Takerkoust pour un déjeuner au bord du lac, du jet-ski et un coucher de soleil.",
  keywords:
    "beldi country club marrakech, excursion beldi country club, hôtel beldi country club, route du barrage marrakech, lac lalla takerkoust, casa lalla takerkoust",
  alternates: {
    canonical:
      "https://casalallatakerkoust.com/fr/blog/beldi-country-club-marrakech-excursion-lac-takerkoust/",
    languages: {
      en: "https://casalallatakerkoust.com/blog/beldi-country-club-marrakech-lake-takerkoust-day-trip/",
      fr: "https://casalallatakerkoust.com/fr/blog/beldi-country-club-marrakech-excursion-lac-takerkoust/",
      "x-default":
        "https://casalallatakerkoust.com/blog/beldi-country-club-marrakech-lake-takerkoust-day-trip/",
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
      "Séjour au Beldi Country Club Marrakech ? Cap sur Casa Lalla Takerkoust",
    description:
      "Vous séjournez au Beldi Country Club Marrakech ? Suivez la route du Barrage jusqu'à Casa Lalla Takerkoust pour un déjeuner au bord du lac, du jet-ski et un coucher de soleil.",
    url: "https://casalallatakerkoust.com/fr/blog/beldi-country-club-marrakech-excursion-lac-takerkoust/",
    siteName: "Casa Lalla Takerkoust",
    locale: "fr_FR",
    type: "article",
    images: [
      {
        url: "https://casalallatakerkoust.com/images/route-du-barrage-restaurant-casa-lalla-takerkoust-beldi-country-club-escape.webp",
        width: 1200,
        height: 630,
        alt: "Terrasse du restaurant Casa Lalla Takerkoust au coucher du soleil face au lac Lalla Takerkoust, excursion idéale depuis le Beldi Country Club Marrakech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Séjour au Beldi Country Club Marrakech ? Cap sur Casa Lalla Takerkoust",
    description:
      "Vous séjournez au Beldi Country Club Marrakech ? Suivez la route du Barrage jusqu'à Casa Lalla Takerkoust pour un déjeuner au bord du lac, du jet-ski et un coucher de soleil.",
    images: [
      "https://casalallatakerkoust.com/images/route-du-barrage-restaurant-casa-lalla-takerkoust-beldi-country-club-escape.webp",
    ],
  },
};

const page = () => {
  return <Loader />;
};

export default page;
