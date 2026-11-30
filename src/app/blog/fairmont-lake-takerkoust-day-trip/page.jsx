import React from "react";
import Loader from "./components/Loader";

export const metadata = {
  title:
    "Staying at Fairmont? The Ultimate Lake Lalla Takerkoust Day Trip",
  description:
    "Staying at Fairmont in Marrakech? Drive 20 minutes down the Route d'Amizmiz to Casa Lalla Takerkoust for lakeside lunch, water sports, Agafay quads & golden hour views.",
  keywords:
    "fairmont, restaurants near fairmont, things to do near fairmont, day trip from fairmont, fairmont marrakech, route d'amizmiz, casa lalla takerkoust",
  alternates: {
    canonical:
      "https://casalallatakerkoust.com/blog/fairmont-lake-takerkoust-day-trip/",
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
      "Staying at Fairmont? The Ultimate Lake Lalla Takerkoust Day Trip",
    description:
      "Staying at Fairmont in Marrakech? Drive 20 minutes down the Route d'Amizmiz to Casa Lalla Takerkoust for lakeside lunch, water sports, Agafay quads & golden hour views.",
    url: "https://casalallatakerkoust.com/blog/fairmont-lake-takerkoust-day-trip/",
    siteName: "Casa Lalla Takerkoust",
    locale: "en_US",
    type: "article",
    images: [
      {
        url: "https://casalallatakerkoust.com/images/waterfront-terrace-lunch-amizmiz-road-selman-marrakech.webp",
        width: 1200,
        height: 630,
        alt: "Casa Lalla Takerkoust waterfront dining terrace overlooking Lake Lalla Takerkoust, the ultimate 20-minute day trip from Fairmont Marrakech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Staying at Fairmont? The Ultimate Lake Lalla Takerkoust Day Trip",
    description:
      "Staying at Fairmont in Marrakech? Drive 20 minutes down the Route d'Amizmiz to Casa Lalla Takerkoust for lakeside lunch, water sports, Agafay quads & golden hour views.",
    images: [
      "https://casalallatakerkoust.com/images/waterfront-terrace-lunch-amizmiz-road-selman-marrakech.webp",
    ],
  },
};

const page = () => {
  return <Loader />;
};

export default page;
