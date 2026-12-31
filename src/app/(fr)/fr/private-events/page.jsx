import React from "react";
import Loader from "./components/Loader";

export const metadata = {
  title: "Mariage & Événement Privé Marrakech | Casa Lalla Takerkoust",
  description:
    "Privatisez Casa Lalla au bord du lac Lalla Takerkoust pour votre mariage, anniversaire ou séminaire près de Marrakech. Menus sur mesure et vue sur l’Atlas.",
  alternates: {
    canonical: "https://casalallatakerkoust.com/fr/private-events/",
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
    title: "Mariage & Événement Privé Marrakech | Casa Lalla Takerkoust",
    description:
      "Privatisez Casa Lalla au bord du lac Lalla Takerkoust pour votre mariage, anniversaire ou séminaire près de Marrakech. Menus sur mesure et vue sur l’Atlas.",
    url: "https://casalallatakerkoust.com/fr/private-events/",
    siteName: "Casa Lalla Takerkoust",
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "https://casalallatakerkoust.com/images/private-event-wedding-setup-casa-lalla.webp",
        width: 1200,
        height: 630,
        alt: "Réceptions et mariages d'exception à Casa Lalla Takerkoust",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mariage & Événement Privé Marrakech | Casa Lalla Takerkoust",
    description:
      "Privatisation exclusive pour mariages et réceptions au lac de Takerkoust.",
    images: [
      "https://casalallatakerkoust.com/images/private-event-wedding-setup-casa-lalla.webp",
    ],
  },
};

const page = () => {
  return <Loader />;
};

export default page;
