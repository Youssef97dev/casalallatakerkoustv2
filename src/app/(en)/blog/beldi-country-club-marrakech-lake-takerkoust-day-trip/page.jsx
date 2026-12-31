import React from "react";
import Loader from "./components/Loader";

export const metadata = {
  title:
    "Staying at Beldi Country Club? The Ultimate Lake Lalla Takerkoust Day Trip",
  description:
    "Staying at Beldi Country Club Marrakech? Follow the Route du Barrage straight to Casa Lalla Takerkoust for lakeside lunch, water sports, Agafay quads & golden hour views.",
  keywords:
    "beldi country club marrakech, things to do near beldi country club, beldi country club hotel, route du barrage marrakech, lalla takerkoust day trip, casa lalla takerkoust",
  alternates: {
    canonical:
      "https://casalallatakerkoust.com/blog/beldi-country-club-marrakech-lake-takerkoust-day-trip/",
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
      "Staying at Beldi Country Club? The Ultimate Lake Lalla Takerkoust Day Trip",
    description:
      "Staying at Beldi Country Club Marrakech? Follow the Route du Barrage straight to Casa Lalla Takerkoust for lakeside lunch, water sports, Agafay quads & golden hour views.",
    url: "https://casalallatakerkoust.com/blog/beldi-country-club-marrakech-lake-takerkoust-day-trip/",
    siteName: "Casa Lalla Takerkoust",
    locale: "en_US",
    type: "article",
    images: [
      {
        url: "https://casalallatakerkoust.com/images/route-du-barrage-restaurant-casa-lalla-takerkoust-beldi-country-club-escape.webp",
        width: 1200,
        height: 630,
        alt: "Casa Lalla Takerkoust waterfront restaurant and sunset terrace overlooking Lake Lalla Takerkoust, a scenic day trip down the Route du Barrage from Beldi Country Club Marrakech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Staying at Beldi Country Club? The Ultimate Lake Lalla Takerkoust Day Trip",
    description:
      "Staying at Beldi Country Club Marrakech? Follow the Route du Barrage straight to Casa Lalla Takerkoust for lakeside lunch, water sports, Agafay quads & golden hour views.",
    images: [
      "https://casalallatakerkoust.com/images/route-du-barrage-restaurant-casa-lalla-takerkoust-beldi-country-club-escape.webp",
    ],
  },
};

const page = () => {
  return <Loader />;
};

export default page;
