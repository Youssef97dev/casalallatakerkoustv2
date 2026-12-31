import React from "react";
import Loader from "./components/Loader";

export const metadata = {
  title:
    "Beldi Country Club Day Pass vs. Casa Lalla Takerkoust: Best Marrakech Day Trip?",
  description:
    "Comparing the Beldi Country Club day pass with Casa Lalla Takerkoust? Drive down the Route du Barrage to trade enclosed pools for lakefront dining, jet-skis & Atlas views.",
  keywords:
    "beldi country club, beldi country club day pass, beldi country club marrakech, beldi country club restaurant, best day pass marrakech, route du barrage marrakech, casa lalla takerkoust",
  alternates: {
    canonical:
      "https://casalallatakerkoust.com/blog/beldi-country-club-day-pass-vs-casa-lalla-takerkoust/",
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
      "Beldi Country Club Day Pass vs. Casa Lalla Takerkoust: Best Marrakech Day Trip?",
    description:
      "Comparing the Beldi Country Club day pass with Casa Lalla Takerkoust? Drive down the Route du Barrage to trade enclosed pools for lakefront dining, jet-skis & Atlas views.",
    url: "https://casalallatakerkoust.com/blog/beldi-country-club-day-pass-vs-casa-lalla-takerkoust/",
    siteName: "Casa Lalla Takerkoust",
    locale: "en_US",
    type: "article",
    images: [
      {
        url: "https://casalallatakerkoust.com/images/restaurant-casa-lalla-takerkoust-terrace-lake-view.webp",
        width: 1200,
        height: 630,
        alt: "Beldi Country Club day pass vs Casa Lalla Takerkoust luxury day trip overlooking Lake Lalla Takerkoust and the Atlas Mountains",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Beldi Country Club Day Pass vs. Casa Lalla Takerkoust: Best Marrakech Day Trip?",
    description:
      "Comparing the Beldi Country Club day pass with Casa Lalla Takerkoust? Drive down the Route du Barrage to trade enclosed pools for lakefront dining, jet-skis & Atlas views.",
    images: [
      "https://casalallatakerkoust.com/images/beldi-country-club-marrakech-sunset-drinks-casa-lalla-takerkoust-terrace.webp",
    ],
  },
};

const page = () => {
  return <Loader />;
};

export default page;
