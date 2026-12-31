import PdfViewerClient from "./components/PdfClient";

export const metadata = {
  title: "Carte & Tarifs | Restaurant Casa Lalla Takerkoust",
  description:
    "Consultez la carte et les tarifs du restaurant Casa Lalla Takerkoust : cuisine marocaine, grillades, poissons frais, vins, cocktails et déjeuner au bord du lac.",
  alternates: {
    canonical: "https://casalallatakerkoust.com/fr/menu/",
    languages: {
      en: "https://casalallatakerkoust.com/menu/",
      fr: "https://casalallatakerkoust.com/fr/menu/",
      "x-default": "https://casalallatakerkoust.com/menu/",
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
    title: "Carte & Tarifs | Restaurant Casa Lalla Takerkoust",
    description:
      "Consultez la carte et les tarifs du restaurant Casa Lalla Takerkoust : cuisine marocaine, grillades, poissons frais, vins, cocktails et déjeuner au bord du lac.",
    url: "https://casalallatakerkoust.com/fr/menu/",
    siteName: "Casa Lalla Takerkoust",
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    type: "website",
  },
};

const page = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Accueil",
        item: "https://casalallatakerkoust.com/fr/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "La Carte",
        item: "https://casalallatakerkoust.com/fr/menu/",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PdfViewerClient file="/menu/menu-casalalla-francais.pdf" />
    </>
  );
};

export default page;
