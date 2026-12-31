import { GoogleAnalytics } from "@next/third-parties/google";
import { fontVariables } from "../fonts";
import "../globals.css";

export const metadata = {
  metadataBase: new URL("https://casalallatakerkoust.com"),
  title: {
    default: "Casa Lalla Takerkoust | Restaurant, Piscine & Hôtel au Lac",
  },
  description:
    "Restaurant au bord du lac Lalla Takerkoust (35 min de Marrakech), day pass piscine, hôtel rural 9 chambres et activités Agafay. Carte, tarifs et réservation.",
  openGraph: {
    title: "Casa Lalla Takerkoust | Restaurant, Piscine & Hôtel au Lac",
    description:
      "Restaurant au bord du lac Lalla Takerkoust (35 min de Marrakech), day pass piscine, hôtel rural 9 chambres et activités Agafay.",
    url: "https://casalallatakerkoust.com/fr/",
    siteName: "Casa Lalla Takerkoust",
    images: [
      {
        url: "https://casalallatakerkoust.com/casalalla-takerkoust-agafay-vibes.jpg",
        width: 1200,
        height: 630,
        alt: "Casa Lalla Takerkoust vue sur le lac près de Marrakech",
      },
    ],
    locale: "fr_FR",
    type: "website",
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
};

export default function FrenchRootLayout({ children }) {
  return (
    <html
      lang="fr"
      className={fontVariables}
      data-scroll-behavior="smooth"
    >
      <body>{children}</body>
      <GoogleAnalytics gaId="G-1GSVC5EJ1N" />
    </html>
  );
}
