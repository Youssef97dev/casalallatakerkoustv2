import { GoogleAnalytics } from "@next/third-parties/google";
import { fontVariables } from "../fonts";
import "../globals.css";

export const metadata = {
  metadataBase: new URL("https://casalallatakerkoust.com"),
  title: {
    default: "Casa Lalla Takerkoust | Lake Restaurant, Pool & Hotel",
  },
  description:
    "Lakeside Moroccan-Mediterranean restaurant, pool day pass & 9-room rural hotel at Lake Lalla Takerkoust, 35 min from Marrakech. Menu, prices & direct booking.",
  openGraph: {
    title: "Casa Lalla Takerkoust | Lake Restaurant, Pool & Hotel",
    description:
      "Lakeside Moroccan-Mediterranean restaurant, pool day pass & 9-room rural hotel at Lake Lalla Takerkoust, 35 min from Marrakech.",
    url: "https://casalallatakerkoust.com/",
    siteName: "Casa Lalla Takerkoust",
    images: [
      {
        url: "https://casalallatakerkoust.com/casalalla-takerkoust-agafay-vibes.jpg",
        width: 1200,
        height: 630,
        alt: "Casa Lalla Takerkoust",
      },
    ],
    locale: "en_US",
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

export default function EnglishRootLayout({ children }) {
  return (
    <html
      lang="en"
      className={fontVariables}
      data-scroll-behavior="smooth"
    >
      <body>{children}</body>
      <GoogleAnalytics gaId="G-1GSVC5EJ1N" />
    </html>
  );
}
