import React from "react";
import Loader from "./components/Loader";

export const metadata = {
  title: "Marrakech Lakeside Wedding Venue | Casa Lalla Takerkoust",
  description:
    "Host destination weddings, birthdays & corporate retreats overlooking Lake Lalla Takerkoust & the Atlas Mountains. Custom menus & exclusive venue hire.",
  alternates: {
    canonical: "https://casalallatakerkoust.com/private-events/",
    languages: {
      en: "https://casalallatakerkoust.com/private-events/",
      fr: "https://casalallatakerkoust.com/fr/private-events/",
      "x-default": "https://casalallatakerkoust.com/private-events/",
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
    title: "Marrakech Lakeside Wedding Venue | Casa Lalla Takerkoust",
    description:
      "Host destination weddings, birthdays & corporate retreats overlooking Lake Lalla Takerkoust & the Atlas Mountains. Custom menus & exclusive venue hire.",
    url: "https://casalallatakerkoust.com/private-events/",
    siteName: "Casa Lalla Takerkoust",
    locale: "en_US",
    alternateLocale: ["fr_FR"],
    type: "website",
    images: [
      {
        url: "https://casalallatakerkoust.com/images/private-event-wedding-setup-casa-lalla.webp",
        width: 1200,
        height: 630,
        alt: "Private event and wedding celebration setup at Casa Lalla Takerkoust",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marrakech Lakeside Wedding Venue | Casa Lalla Takerkoust",
    description:
      "Exclusive venue hire for weddings and private banquets by Lake Takerkoust near Marrakech.",
    images: [
      "https://casalallatakerkoust.com/images/private-event-wedding-setup-casa-lalla.webp",
    ],
  },
};

const page = () => {
  return <Loader />;
};

export default page;
