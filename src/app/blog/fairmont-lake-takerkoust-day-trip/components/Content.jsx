import Image from "next/image";
import Link from "next/link";
import React from "react";
import { siteConfig } from "@/data/siteConfig";

const Content = () => {
  return (
    <article
      id="article-content"
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-casa-black font-cormorant font-normal"
    >
      {/* Article Header & Editorial Intro */}
      <header className="text-center mb-16">
        <span className="inline-block px-4 py-1.5 rounded-full bg-casa-scarlet/10 backdrop-blur-md border border-casa-scarlet/20 text-casa-scarlet uppercase tracking-[0.25em] text-xs sm:text-sm font-normal mb-4">
          Route d&apos;Amizmiz Insider Guide
        </span>
        <h1 className="font-cormorant italic font-normal text-3xl sm:text-4xl md:text-5xl text-casa-black leading-snug tracking-tight">
          Staying at Fairmont? Your Best Afternoon Is 20 Minutes Down the Route
          d&apos;Amizmiz
        </h1>
        <div className="w-12 h-px bg-casa-scarlet mx-auto mt-6 mb-4" />
        <p className="text-xs sm:text-sm text-casa-black/60 uppercase tracking-[0.2em] font-light">
          Curated by Casa Lalla Takerkoust Editorial • 9 min read • Published
          November 27, 2026
        </p>
      </header>

      {/* Introduction (First 100 Words Hook & Geographic Advantage) */}
      <div className="mb-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <p>
          Staying at the world-renowned{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Fairmont Marrakech
          </strong>{" "}
          (Fairmont Royal Palm) is one of the most serene luxury experiences in
          Morocco. With its immaculate 18-hole championship golf course,
          fragrant olive groves, expansive swimming pools, and signature spa
          treatments, it is tempting to spend your entire holiday cocooned
          within the resort&apos;s manicured gates. Yet discerning guests often
          search for authentic{" "}
          <strong className="text-casa-scarlet italic font-normal">
            restaurants near Fairmont
          </strong>{" "}
          and exciting{" "}
          <strong className="text-casa-scarlet italic font-normal">
            things to do near Fairmont
          </strong>{" "}
          that break the hotel routine without forcing them to endure long,
          exhausting drives into congested city centers.
        </p>
        <p>
          Here is the ultimate insider advantage: guests staying at{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Fairmont
          </strong>{" "}
          are already located at Kilometre 12 on the legendary{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Route d&apos;Amizmiz (R212)
          </strong>
          . You are already past the city traffic lights and congested
          boulevards. If you simply turn right out of the resort gates and drive
          straight south for just 20 minutes, the manicured golf greens melt
          into the rugged foothills of the High Atlas and reveal the dazzling
          turquoise waters of Lake Lalla Takerkoust. Directly along the
          shoreline sits{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Casa Lalla Takerkoust
          </strong>
          —a breathtaking bohemian waterfront restaurant, sunbed day club, and
          boutique rural hotel that offers the premier{" "}
          <strong className="text-casa-scarlet italic font-normal">
            day trip from Fairmont
          </strong>
          .
        </p>
        <p>
          Whether you want to trade resort dining for line-caught grilled fish
          right at the water&apos;s edge, feel the rush of jet-skiing across
          open mountain waters, or explore the rocky canyons of the Agafay
          Desert before returning to your suite for bedtime, here is your
          curated guide to the perfect 20-minute afternoon escape.
        </p>
      </div>

      {/* Featured Images Grid 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/fairmont-lake-takerkoust-day-trip-whitewashed-courtyard-casa-lalla.webp"
            alt="Whitewashed courtyard with a wooden dining table, woven rattan chairs, palm trees, and green umbrellas at Casa Lalla Takerkoust, a 20-minute day trip from Fairmont"
            title="Whitewashed Courtyard Dining at Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Whitewashed courtyard dining under palm trees and green umbrellas at
            Casa Lalla Takerkoust, 20 minutes from Fairmont
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/fairmont-marrakech-excursion-turquoise-lake-terrace-casa-lalla-takerkoust.webp"
            alt="Sunlit gravel terrace with wooden tables and white wire chairs overlooking turquoise Lake Lalla Takerkoust and Atlas foothills, 20 minutes down the Route d'Amizmiz from Fairmont"
            title="Turquoise Lake Terrace Near Fairmont Marrakech"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Sun-drenched lakeside tables facing turquoise water and Atlas views
            at Casa Lalla Takerkoust, straight from Fairmont Marrakech
          </div>
        </div>
      </div>

      {/* Section 1: The 20-Minute Route d'Amizmiz Drive */}
      <section className="my-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          The 20-Minute Route d&apos;Amizmiz Drive: From Fairmont to the Lake
          Shore
        </h2>
        <p>
          One of the greatest luxuries of staying at{" "}
          <a
            href="https://www.fairmont.com/en/hotels/marrakech/fairmont-royal-palm-marrakech/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors"
          >
            Fairmont Royal Palm Marrakech
          </a>{" "}
          is its southern position. While travelers staying inside the Medina or
          the Palmeraie must spend 45 to 60 minutes navigating city roundabouts
          to reach nature, guests at Fairmont sit directly on the gateway road:
          Route d&apos;Amizmiz (R212).
        </p>
        <p>
          Leaving the gates of Fairmont at Km 12, the drive south is completely
          effortless. The road is broad, smoothly paved, and lined with ancient
          olive orchards and sleepy Berber hamlets. Within 10 minutes, the
          terrain begins to gently roll, offering ever-closer views of the High
          Atlas mountain wall. At Km 37, the road crests a gentle rise and
          reveals the stunning blue surface of Barrage Lalla Takerkoust gleaming
          in the sunlight.
        </p>
        <p>Getting here could not be simpler:</p>
        <ul className="list-disc pl-6 space-y-3 text-lg sm:text-xl text-casa-black/85">
          <li>
            <strong className="font-semibold text-casa-black">
              Hotel Concierge Chauffeur:
            </strong>{" "}
            The Fairmont concierge can arrange a private Mercedes transfer on
            demand, waiting on standby while you lunch and explore.
          </li>
          <li>
            <strong className="font-semibold text-casa-black">
              Casa Lalla Dedicated Transfer:
            </strong>{" "}
            Contact our WhatsApp concierge ahead of time to have a professional
            private driver meet you directly at Fairmont&apos;s entrance.
          </li>
          <li>
            <strong className="font-semibold text-casa-black">
              Self-Drive Rental:
            </strong>{" "}
            An easy, picturesque 20-minute cruise with zero turns or confusing
            forks; free private parking is available right on site at Casa
            Lalla.
          </li>
        </ul>
      </section>

      {/* Section 2: Your Perfect Afternoon Itinerary */}
      <section className="my-14 space-y-8 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          Your Perfect Afternoon Itinerary at Casa Lalla Takerkoust
        </h2>
        <p>
          To make the most of your half-day excursion from Fairmont, here is our
          recommended step-by-step afternoon itinerary designed to balance
          culinary indulgence, outdoor exhilaration, and blissful lakeside
          relaxation:
        </p>

        <div className="space-y-6">
          {/* Step 1 */}
          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs">
            <span className="text-casa-scarlet uppercase tracking-widest text-xs font-semibold block mb-1">
              1:00 PM – Arrival &amp; Dining
            </span>
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-black mb-3">
              1:00 PM – Waterfront Lunch Under Shaded Pergolas
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              Arrive at Casa Lalla Takerkoust and take your seat at a front-row
              shaded terrace table set right against the water. Unlike the
              formal dining rooms of hotel resorts, lunch here is breezy,
              celebratory, and unhurried. Start with fresh Mediterranean mezze,
              citrus-marinated octopus carpaccio, and creamy burrata with vine
              tomatoes. For mains, savor wild line-caught sea bass grilled to
              perfection with local sea salt, or fragrant slow-simmered lamb
              tagines infused with preserved lemons and toasted almonds. Pair
              your feast with crisp Moroccan white wine or chilled rosé while
              cool breezes drift off the lake.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs">
            <span className="text-casa-scarlet uppercase tracking-widest text-xs font-semibold block mb-1">
              3:00 PM – Adventure &amp; Thrills
            </span>
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-black mb-3">
              3:00 PM – Lake Water Sports &amp; Agafay Desert Trails
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              After lunch, swap resort loungers for high-octane thrills. Head
              directly to the dock for a private jet-ski session across the
              expansive waters of Lake Lalla Takerkoust, cutting spray against
              the dramatic backdrop of the High Atlas. If you prefer a gentler
              pace, charter an intimate wooden boat cruise to explore hidden
              coves. For land-based adventurers, Casa Lalla sits right at the
              intersection of the lake and the stony dunes of the Agafay Desert.
              Hop onto a private quad bike or dune buggy with our expert guides
              to explore canyon trails, arid moonscapes, and panoramic desert
              ridges before heading back to the lake club.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs">
            <span className="text-casa-scarlet uppercase tracking-widest text-xs font-semibold block mb-1">
              5:00 PM – Sunset &amp; Cocktails
            </span>
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-black mb-3">
              5:00 PM – Golden Hour Sunset Ritual &amp; Signature Mixology
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              As the afternoon winds down, recline on plush waterfront sunbeds
              for Casa Lalla&apos;s celebrated sunset ritual. Watch the
              afternoon light soften into shades of honey gold and amber over
              the water, while the resident DJ curates an infectious downtempo
              and organic house soundtrack. Order signature cocktails crafted
              with rosemary, cucumber, and Moroccan spices. By 6:30 PM, you can
              hop back into your transfer and arrive back at Fairmont in time
              for evening drinks or an intimate dinner in your suite.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Images Grid 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/casa-lalla-takerkoust-bougainvillea-veranda-lunch-from-fairmont.webp"
            alt="Covered whitewashed veranda framed by pink bougainvillea with sunlit wooden lunch tables at Casa Lalla Takerkoust, a scenic Route d'Amizmiz escape for Fairmont guests"
            title="Bougainvillea Veranda Lunch at Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Bougainvillea-framed veranda dining at Casa Lalla Takerkoust: a
            breezy Route {"d'Amizmiz"} lunch escape for Fairmont guests
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/candlelit-evening-dining-casa-lalla-takerkoust-fairmont-day-trip.webp"
            alt="Wooden dinner tables glowing with warm table lamps under scalloped umbrellas at Casa Lalla Takerkoust, an intimate evening atmosphere near Fairmont Marrakech"
            title="Candlelit Evening Dining at Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Warm candlelit lakeside tables at Casa Lalla Takerkoust: linger for
            twilight drinks before returning to Fairmont Marrakech
          </div>
        </div>
      </div>

      {/* Section 3: Discover the Rural Hotel */}
      <section className="my-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          Want to Wake Up by the Water? Discover the Casa Lalla Takerkoust Rural
          Hotel
        </h2>
        <p>
          While an afternoon day trip is the ideal introduction to Lake Lalla
          Takerkoust, many guests at Fairmont find themselves captivated by the
          silence of the lake and the majesty of the Atlas after dark. For
          travelers planning a multi-day stay in Marrakech, splitting your
          holiday between Fairmont&apos;s championship golf resort and the
          intimate waterfront charm of the{" "}
          <Link
            href="/rural-hotel"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors font-semibold"
          >
            Casa Lalla Takerkoust Rural Hotel
          </Link>{" "}
          offers the ultimate Moroccan contrast.
        </p>
        <p>
          Featuring just 9 boutique suites with private balconies overlooking
          the water, handcrafted cedar furnishings, and candlelit lakeside
          dinners, the Rural Hotel allows you to experience the stillness of
          morning mist rising off the lake while listening to songbirds. It is
          the perfect 1- or 2-night romantic detour to complete your Fairmont
          stay.
        </p>
      </section>

      {/* Section 4: Silo Cross-Link Box */}
      <section className="my-12 bg-casa-white/90 p-8 rounded-2xl border border-casa-scarlet/20 shadow-xs">
        <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-black mb-3">
          Comparing Day Passes Along Route d&apos;Amizmiz?
        </h3>
        <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal mb-4">
          Deciding between spending your afternoon at a luxury hotel swimming
          pool or heading down to the lake? Check out our comprehensive
          side-by-side comparison:
        </p>
        <Link
          href="/blog/fairmont-day-pass-vs-casa-lalla-takerkoust"
          className="text-casa-scarlet font-semibold underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors text-lg"
        >
          Fairmont Day Pass vs. Casa Lalla Takerkoust: Resort Pool or Waterfront
          Oasis? &rarr;
        </Link>
      </section>

      {/* Section 5: Frequently Asked Questions */}
      <section className="my-16">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          Frequently Asked Questions (Fairmont to Lake Lalla Takerkoust)
        </h2>
        <div className="space-y-4">
          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              How long is the drive from Fairmont to Casa Lalla Takerkoust?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              The drive takes just 20 minutes. Because Fairmont Royal Palm
              Marrakech is located at Km 12 on the Route d&apos;Amizmiz (R212),
              you are already positioned south of the city center. You simply
              follow the same open, scenic two-lane road south for approximately
              25 kilometers directly to the shores of Lake Lalla Takerkoust,
              avoiding all city traffic and roundabouts.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              Can the Fairmont concierge arrange a private transfer to Lake
              Lalla Takerkoust?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Yes, the Fairmont concierge desk arranges private Mercedes
              chauffeur transfers directly to Casa Lalla Takerkoust upon
              request. Alternatively, Casa Lalla&apos;s private WhatsApp
              concierge can coordinate trusted door-to-door roundtrip driver
              transfers from Fairmont&apos;s front gates.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              Do we need to reserve our lakeside lunch table and jet-ski/quad
              activities in advance?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Advance booking is strongly recommended, especially for weekend
              afternoons and sunny holidays. Pre-booking guarantees front-row
              shaded lakefront table seating and ensures that private
              high-powered jet-skis, boat pilots, and Agafay quad instructors
              are prepped and waiting exclusively for your party upon arrival.
            </p>
          </div>
        </div>
      </section>

      {/* Conversion CTA Block */}
      <section className="my-16 bg-casa-scarlet rounded-3xl p-8 sm:p-12 text-casa-white shadow-md text-center font-cormorant">
        <span className="uppercase text-xs font-light tracking-[0.25em] text-casa-white/80 border border-casa-white/20 px-4 py-1.5 rounded-full inline-block mb-4 backdrop-blur-md bg-casa-black/20">
          Your 20-Minute Lake Escape
        </span>
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-4xl text-casa-white mb-4 tracking-tight">
          Ready for the Best Afternoon of Your Fairmont Stay?
        </h2>
        <p className="text-base sm:text-lg font-light text-casa-white/90 max-w-2xl mx-auto mb-8 leading-relaxed tracking-wider">
          Turn right out of Fairmont Marrakech and drive 20 minutes down the
          Route d&apos;Amizmiz to Lake Lalla Takerkoust. Reserve your front-row
          lunch table, sunbed day pass, or private jet-ski &amp; quad safari
          today.
        </p>

        {/* Primary CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/reservation"
            className="w-full sm:w-auto px-8 py-3.5 bg-casa-background text-casa-scarlet font-normal text-sm tracking-widest uppercase rounded-full hover:bg-casa-white transition-colors duration-200 shadow-sm"
          >
            Reserve Your Lakeside Table
          </Link>
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3.5 bg-casa-black text-casa-white font-normal text-sm tracking-widest uppercase rounded-full hover:bg-casa-background hover:text-casa-black transition-colors duration-200 shadow-sm"
          >
            WhatsApp Concierge Booking
          </a>
          <Link
            href="/lalla-takerkoust-activities"
            className="w-full sm:w-auto px-8 py-3.5 bg-transparent border border-casa-white text-casa-white font-normal text-sm tracking-widest uppercase rounded-full hover:bg-casa-white hover:text-casa-scarlet transition-colors duration-200"
          >
            Explore Jet-Ski &amp; Quad Safaris
          </Link>
        </div>

        {/* Silo Navigation Links */}
        <div className="mt-8 pt-6 border-t border-casa-white/20 flex flex-wrap justify-center gap-6 text-xs uppercase tracking-widest font-light text-casa-white/80">
          <Link
            href="/blog/fairmont-day-pass-vs-casa-lalla-takerkoust"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Fairmont Day Pass Comparison &rarr;
          </Link>
          <Link
            href="/restaurant-casa-lalla"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            The Restaurant &rarr;
          </Link>
          <Link
            href="/rural-hotel"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Rural Hotel &amp; Suites &rarr;
          </Link>
          <Link
            href="/blog/selman-marrakech-day-trip-casa-lalla-takerkoust"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Selman Marrakech Day Trip &rarr;
          </Link>
          <Link
            href="/blog/beldi-country-club-marrakech-lake-takerkoust-day-trip"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Beldi Country Club Day Trip &rarr;
          </Link>
        </div>

        <p className="text-xs text-casa-white/70 mt-6 font-light tracking-wider">
          Barrage Lalla Takerkoust, Marrakech • Direct 20-minute drive south
          from Fairmont Marrakech down Route d&apos;Amizmiz • Open Daily
        </p>
      </section>
    </article>
  );
};

export default Content;
