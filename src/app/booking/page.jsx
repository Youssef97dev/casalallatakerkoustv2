import React from "react";
import BookingPage from "@/components/booking/BookingPage";
import { BOOKING_URLS, bookingContent } from "@/content/booking";
import { homeContentEn } from "@/content/home.en";

const data = bookingContent.en;

export const metadata = {
  title: {
    absolute: data.meta.title,
  },
  description: data.meta.description,
  alternates: {
    canonical: BOOKING_URLS.en,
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
    url: BOOKING_URLS.en,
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

const chromeContentEn = {
  locale: homeContentEn.locale,
  nav: homeContentEn.nav,
  footer: homeContentEn.footer,
  whatsappButton: homeContentEn.whatsappButton,
};

export default function EnglishBookingPage() {
  return (
    <BookingPage
      locale="en"
      bookingData={data}
      chromeContent={chromeContentEn}
    />
  );
}
