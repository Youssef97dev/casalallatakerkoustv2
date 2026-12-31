import React from "react";
import Loader from "./components/Loader";

export const metadata = {
  title: "Restaurant Lalla Takerkoust | Casa Lalla Lakefront Dining",
  description:
    "Dine overlooking Lake Lalla Takerkoust & the Atlas Mountains. Refined Moroccan & Mediterranean cuisine, wine & sunset cocktails 35 min from Marrakech. Book now.",
  alternates: {
    canonical: "https://casalallatakerkoust.com/restaurant-casa-lalla/",
    languages: {
      en: "https://casalallatakerkoust.com/restaurant-casa-lalla/",
      fr: "https://casalallatakerkoust.com/fr/restaurant-casa-lalla/",
      "x-default": "https://casalallatakerkoust.com/restaurant-casa-lalla/",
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
    title: "Restaurant Lalla Takerkoust | Casa Lalla Lakefront Dining",
    description:
      "Dine overlooking Lake Lalla Takerkoust & the Atlas Mountains. Refined Moroccan & Mediterranean cuisine, wine & sunset cocktails 35 min from Marrakech.",
    url: "https://casalallatakerkoust.com/restaurant-casa-lalla/",
    siteName: "Casa Lalla Takerkoust",
    locale: "en_US",
    alternateLocale: ["fr_FR"],
    type: "website",
    images: [
      {
        url: "https://casalallatakerkoust.com/images/restaurant-casa-lalla-takerkoust-terrace-lake-view.webp",
        width: 1200,
        height: 630,
        alt: "Restaurant Casa Lalla Takerkoust lake terrace dining",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Restaurant Lalla Takerkoust | Casa Lalla Lakefront Dining",
    description:
      "Fine dining by Lake Takerkoust near Marrakech. Enjoy refined Moroccan cuisine and sunset lake views.",
    images: [
      "https://casalallatakerkoust.com/images/restaurant-casa-lalla-takerkoust-terrace-lake-view.webp",
    ],
  },
};

const page = () => {
  return <Loader />;
};

export default page;
