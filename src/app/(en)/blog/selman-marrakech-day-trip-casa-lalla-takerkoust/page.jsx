import React from "react";
import Loader from "./components/Loader";

export const metadata = {
  title: "Staying at Selman Marrakech? The Perfect Lakeside Day Trip",
  description:
    "Guests at Selman Marrakech love our lakeside oasis. Drive straight down the Amizmiz road for a luxury day pass, waterfront lunch, and sunset at Casa Lalla Takerkoust.",
  keywords:
    "selman marrakech, selman marrakech day pass, day trip from selman marrakech, route d'amizmiz, casa lalla takerkoust, lalla takerkoust restaurant, marrakech luxury day trip",
  alternates: {
    canonical:
      "https://casalallatakerkoust.com/blog/selman-marrakech-day-trip-casa-lalla-takerkoust/",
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
    title: "Staying at Selman Marrakech? The Perfect Lakeside Day Trip",
    description:
      "Guests at Selman Marrakech love our lakeside oasis. Drive straight down the Amizmiz road for a luxury day pass, waterfront lunch, and sunset at Casa Lalla Takerkoust.",
    url: "https://casalallatakerkoust.com/blog/selman-marrakech-day-trip-casa-lalla-takerkoust/",
    siteName: "Casa Lalla Takerkoust",
    locale: "en_US",
    type: "article",
    images: [
      {
        url: "https://casalallatakerkoust.com/images/restaurant-casa-lalla-takerkoust-terrace-lake-view.webp",
        width: 1200,
        height: 630,
        alt: "Casa Lalla Takerkoust day trip from Selman Marrakech overlooking Lake Lalla Takerkoust",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Staying at Selman Marrakech? The Perfect Lakeside Day Trip",
    description:
      "Guests at Selman Marrakech love our lakeside oasis. Drive straight down the Amizmiz road for a luxury day pass, waterfront lunch, and sunset at Casa Lalla Takerkoust.",
    images: [
      "https://casalallatakerkoust.com/images/restaurant-casa-lalla-takerkoust-terrace-lake-view.webp",
    ],
  },
};

const page = () => {
  return <Loader />;
};

export default page;
