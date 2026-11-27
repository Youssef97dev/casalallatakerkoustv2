import React from "react";
import Loader from "./components/Loader";

export const metadata = {
  title: "Fairmont Day Pass vs. Casa Lalla Takerkoust: Best Marrakech Day Out?",
  description:
    "Comparing the Fairmont day pass with Casa Lalla Takerkoust? Drive 20 min down the Route d'Amizmiz for lakefront lunch, jet-skis & Atlas Mountain views.",
  keywords:
    "fairmont, fairmont day pass, fairmont marrakech, fairmont restaurant, best day pass marrakech, route d'amizmiz, casa lalla takerkoust",
  alternates: {
    canonical:
      "https://casalallatakerkoust.com/blog/fairmont-day-pass-vs-casa-lalla-takerkoust/",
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
      "Fairmont Day Pass vs. Casa Lalla Takerkoust: Best Marrakech Day Out?",
    description:
      "Comparing the Fairmont day pass with Casa Lalla Takerkoust? Drive 20 min down the Route d'Amizmiz for lakefront lunch, jet-skis & Atlas Mountain views.",
    url: "https://casalallatakerkoust.com/blog/fairmont-day-pass-vs-casa-lalla-takerkoust/",
    siteName: "Casa Lalla Takerkoust",
    locale: "en_US",
    type: "article",
    images: [
      {
        url: "https://casalallatakerkoust.com/images/fairmont-day-pass-alternative-casa-lalla-takerkoust-waterfront-terrace.webp",
        width: 1200,
        height: 630,
        alt: "Fairmont day pass vs Casa Lalla Takerkoust luxury day trip overlooking Lake Lalla Takerkoust and the Atlas Mountains",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Fairmont Day Pass vs. Casa Lalla Takerkoust: Best Marrakech Day Out?",
    description:
      "Comparing the Fairmont day pass with Casa Lalla Takerkoust? Drive 20 min down the Route d'Amizmiz for lakefront lunch, jet-skis & Atlas Mountain views.",
    images: [
      "https://casalallatakerkoust.com/images/fairmont-day-pass-alternative-casa-lalla-takerkoust-waterfront-terrace.webp",
    ],
  },
};

const page = () => {
  return <Loader />;
};

export default page;
