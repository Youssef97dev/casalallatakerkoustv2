import React from "react";
import BookingPage from "@/components/booking/BookingPage";
import { BOOKING_URLS, bookingContent } from "@/content/booking";
import { homeContentFr } from "@/content/home.fr";

const data = bookingContent.fr;

export const metadata = {
  title: {
    absolute: data.meta.title,
  },
  description: data.meta.description,
  alternates: {
    canonical: BOOKING_URLS.fr,
    languages: {
      en: BOOKING_URLS.en,
      fr: BOOKING_URLS.fr,
      "x-default": BOOKING_URLS.en,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: data.meta.title,
    description: data.meta.description,
    url: BOOKING_URLS.fr,
    siteName: "Casa Lalla Takerkoust",
    locale: data.meta.ogLocale,
    alternateLocale: [data.meta.ogLocaleAlternate],
    type: "website",
    images: [
      {
        url: data.meta.ogImage,
        width: 1200,
        height: 630,
        alt: data.meta.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: data.meta.title,
    description: data.meta.description,
    images: [data.meta.ogImage],
  },
};

const chromeContentFr = {
  locale: homeContentFr.locale,
  nav: homeContentFr.nav,
  footer: homeContentFr.footer,
  whatsappButton: homeContentFr.whatsappButton,
};

export default function FrenchReservationPage() {
  return (
    <BookingPage
      locale="fr"
      bookingData={data}
      chromeContent={chromeContentFr}
    />
  );
}
