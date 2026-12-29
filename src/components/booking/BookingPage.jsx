"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaClock,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
  FaShieldAlt,
} from "react-icons/fa";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import ButtonWtsp from "@/components/home/ButtonWtsp";
import BookingForm from "@/components/booking/BookingForm";
import { BOOKING_PATHS } from "@/content/booking";
import { siteConfig } from "@/data/siteConfig";

const GeoDetailsCard = ({ editorial }) => {
  const { details } = editorial;

  return (
    <aside className="rounded-2xl border border-[#DFD5C7] bg-[#EDE5D9]/55 p-5 sm:p-6 space-y-5">
      <h2 className="font-canela text-xl text-casa-black">
        {editorial.geoTitle}
      </h2>

      <ul className="space-y-4 text-sm font-light text-casa-black/90">
        <li className="flex items-start gap-3">
          <FaMapMarkerAlt
            className="text-casa-scarlet mt-1 shrink-0"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <p className="text-[11px] uppercase tracking-[0.18em] font-medium text-casa-black/60">
              {details.locationLabel}
            </p>
            <p className="leading-relaxed">{details.locationValue}</p>
            <a
              href={siteConfig.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xs text-casa-scarlet underline underline-offset-4 hover:opacity-80"
            >
              {details.mapsCta}
            </a>
          </div>
        </li>

        <li className="flex items-start gap-3">
          <FaClock
            className="text-casa-scarlet mt-1 shrink-0"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <p className="text-[11px] uppercase tracking-[0.18em] font-medium text-casa-black/60">
              {details.hoursLabel}
            </p>
            <p className="font-normal">{details.hoursValue}</p>
            <p className="text-xs text-casa-black/70 leading-relaxed">
              {details.hoursSubnote}
            </p>
          </div>
        </li>

        <li className="flex items-start gap-3">
          <FaPhoneAlt
            className="text-casa-scarlet mt-1 shrink-0"
            aria-hidden="true"
          />
          <div className="space-y-2 w-full">
            <p className="text-[11px] uppercase tracking-[0.18em] font-medium text-casa-black/60">
              {details.contactLabel}
            </p>
            <div className="flex flex-col gap-1 text-sm">
              <a
                href={`tel:${siteConfig.phone}`}
                className="hover:text-casa-scarlet transition-colors"
              >
                {siteConfig.phoneDisplay}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-1.5 text-casa-black/80 hover:text-casa-scarlet transition-colors break-all"
              >
                <FaEnvelope className="text-xs shrink-0" aria-hidden="true" />
                {siteConfig.email}
              </a>
            </div>
            <div className="pt-1">
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[40px] rounded-full border border-casa-scarlet px-4 py-2 text-[11px] uppercase tracking-[0.18em] font-medium text-casa-scarlet hover:bg-casa-scarlet hover:text-casa-background transition-colors"
              >
                <FaWhatsapp className="text-sm" aria-hidden="true" />
                {details.whatsappCta}
              </a>
            </div>
          </div>
        </li>
      </ul>

      <div className="pt-4 border-t border-[#DED3C3] flex items-start gap-2.5 text-xs font-light text-casa-black/80 leading-relaxed">
        <FaShieldAlt
          className="text-casa-scarlet mt-0.5 shrink-0"
          aria-hidden="true"
        />
        <p>{details.confirmationNote}</p>
      </div>
    </aside>
  );
};

const SecondaryGalleryPair = ({ photos }) => (
  <div className="grid grid-cols-2 gap-3.5">
    {photos.map((photo) => (
      <figure
        key={photo.src}
        className="group overflow-hidden rounded-xl border border-[#E4DACB] bg-[#FAF7F2]"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src={photo.src}
            alt={photo.alt}
            title={photo.title}
            width={640}
            height={480}
            loading="lazy"
            sizes="(max-width: 1023px) 48vw, 22vw"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <figcaption className="px-3 py-2 text-[11px] font-lora italic text-casa-black/75">
          {photo.caption}
        </figcaption>
      </figure>
    ))}
  </div>
);

const BookingPage = ({ locale, bookingData, chromeContent }) => {
  const { editorial, form, jsonLd } = bookingData;
  const heroPhoto = editorial.gallery[0];
  const secondaryPhotos = editorial.gallery.slice(1);
  const [showMobileBar, setShowMobileBar] = useState(false);

  // Enforce html[lang] for French route in static export
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  // Show the mobile sticky bottom CTA only while #booking-form is out of view
  useEffect(() => {
    if (typeof window === "undefined") return;
    const formEl = document.getElementById("booking-form");
    if (!formEl || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setShowMobileBar(!entry.isIntersecting);
      },
      { threshold: 0.12 }
    );

    observer.observe(formEl);
    return () => observer.disconnect();
  }, []);

  const scrollToBookingForm = () => {
    const formEl = document.getElementById("booking-form");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative min-h-screen bg-casa-background text-casa-black font-aktiv antialiased selection:bg-casa-scarlet selection:text-white overflow-x-clip">
      {/* Synchronous lang sync before paint */}
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.lang = "${locale}";`,
        }}
      />

      {/* JSON-LD Structured Data: Restaurant + Resort + ReserveAction + BreadcrumbList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      <Navbar
        content={chromeContent}
        change={true}
        langUrls={BOOKING_PATHS}
      />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-24">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-xs font-light tracking-wider text-casa-black/65"
        >
          <Link
            href={locale === "fr" ? "/fr/" : "/"}
            className="hover:text-casa-scarlet transition-colors"
          >
            {locale === "fr" ? "Accueil" : "Home"}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-casa-scarlet">
            {locale === "fr" ? "Réservation" : "Booking"}
          </span>
        </nav>

        {/* 2-Column Split Layout on Desktop, Compact Editorial + Inline Form on Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 items-start">
          {/* LEFT COLUMN: Sticky on Desktop */}
          <section className="lg:col-span-5 lg:sticky lg:top-28 space-y-5 lg:space-y-6">
            {/* Top Hero Photo (Priority for LCP) */}
            <figure className="overflow-hidden rounded-2xl border border-[#DFD5C7] bg-[#FAF7F2] shadow-xs">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={heroPhoto.src}
                  alt={heroPhoto.alt}
                  title={heroPhoto.title}
                  width={1200}
                  height={750}
                  priority
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="hidden lg:block px-4 py-2.5 text-xs font-lora italic text-casa-black/75">
                {heroPhoto.caption}
              </figcaption>
            </figure>

            {/* Editorial Headline & Reassurance Copy */}
            <div className="space-y-3">
              <p className="text-[11px] uppercase tracking-[0.22em] font-medium text-casa-scarlet">
                {editorial.eyebrow}
              </p>
              <h1 className="font-canela text-3xl sm:text-4xl lg:text-[40px] leading-[1.15] text-casa-black">
                {editorial.h1}
              </h1>
              <p className="text-sm sm:text-base font-light text-casa-black/80 leading-relaxed">
                {editorial.lead}
              </p>
              <p className="font-lora italic text-xs sm:text-sm text-casa-scarlet/95 pt-0.5">
                {editorial.reassuranceBadge}
              </p>
            </div>

            {/* Curated Gallery + GEO Details (Desktop Sticky Column) */}
            <div className="hidden lg:block space-y-6">
              <SecondaryGalleryPair photos={secondaryPhotos} />
              <GeoDetailsCard editorial={editorial} />
            </div>
          </section>

          {/* RIGHT COLUMN: Inline Booking Form Card */}
          <section
            aria-label={form.cardEyebrow}
            className="lg:col-span-7 w-full"
          >
            <BookingForm content={bookingData} locale={locale} />

            {/* Curated Gallery + GEO Details on Mobile (below the form so mobile reaches inputs immediately) */}
            <div className="lg:hidden mt-10 space-y-6">
              <SecondaryGalleryPair photos={secondaryPhotos} />
              <GeoDetailsCard editorial={editorial} />
            </div>
          </section>
        </div>
      </main>

      <Footer content={chromeContent} />

      {/* Floating WhatsApp Button (elevated above mobile sticky bar when visible) */}
      <div
        className={`fixed right-5 z-40 transition-all duration-300 ${
          showMobileBar ? "bottom-22 lg:bottom-6" : "bottom-6"
        }`}
      >
        <ButtonWtsp content={chromeContent} />
      </div>

      {/* Subtle Mobile Sticky Bottom Bar (shown only while #booking-form is out of view) */}
      <div
        className={`lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-[#DFD5C7] bg-casa-background/95 backdrop-blur-md px-4 py-3 shadow-[0_-8px_24px_rgba(66,65,68,0.08)] transition-transform duration-300 ${
          showMobileBar
            ? "translate-y-0"
            : "translate-y-full pointer-events-none"
        }`}
        aria-hidden={!showMobileBar}
      >
        <div className="flex items-center justify-between gap-3 max-w-lg mx-auto">
          <div className="min-w-0">
            <p className="font-canela text-base text-casa-black truncate">
              {siteConfig.name}
            </p>
            <p className="text-[11px] font-light text-casa-black/70 truncate">
              {form.mobileStickySub}
            </p>
          </div>
          <button
            type="button"
            onClick={scrollToBookingForm}
            className="shrink-0 min-h-[44px] rounded-full bg-casa-scarlet px-6 py-2.5 text-xs uppercase tracking-[0.18em] font-medium text-casa-background hover:bg-[#822f1c] transition-colors cursor-pointer"
          >
            {form.mobileStickyCta}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
