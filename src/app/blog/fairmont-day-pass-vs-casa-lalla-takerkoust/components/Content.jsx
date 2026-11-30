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
          Marrakech Day Pass &amp; Dining Guide
        </span>
        <h1 className="font-cormorant italic font-normal text-3xl sm:text-4xl md:text-5xl text-casa-black leading-snug tracking-tight">
          Fairmont Day Pass vs. Casa Lalla Takerkoust: Resort Pool or Waterfront
          Oasis?
        </h1>
        <div className="w-12 h-px bg-casa-scarlet mx-auto mt-6 mb-4" />
        <p className="text-xs sm:text-sm text-casa-black/60 uppercase tracking-[0.2em] font-light">
          Curated by Casa Lalla Takerkoust Editorial • 10 min read • Published
          November 27, 2026
        </p>
      </header>

      {/* Introduction (First 100 Words Hook & Route d'Amizmiz Connection) */}
      <div className="mb-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <p>
          If you are researching the most exclusive day pass experiences in
          Marrakech, the prestigious{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Fairmont day pass
          </strong>{" "}
          at the{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Fairmont Marrakech
          </strong>{" "}
          (Fairmont Royal Palm) frequently commands attention. With its
          celebrated 1,400 MAD luxury day package, travelers anticipate an
          afternoon of tranquil swimming in an expansive pool, refined
          Mediterranean fare at its garden restaurant, and the polished
          hospitality expected of an international golf resort. Yet many
          travelers seeking an extraordinary day escape question whether a
          traditional hotel pool fully satisfies their desire for dramatic
          natural scenery, uninhibited freedom, and authentic Moroccan
          adventure.
        </p>
        <p>
          Here lies the ultimate geographic revelation for discerning travelers:{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Fairmont
          </strong>{" "}
          sits at Kilometre 12 on the renowned{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Route d&apos;Amizmiz (R212)
          </strong>
          . If you simply stay on that exact same scenic roadway and continue
          driving just 20 minutes further south, the manicured fairways and
          enclosed villas give way to the wild, open expanse of the High Atlas
          foothills and the sparkling turquoise waters of Barrage Lalla
          Takerkoust. Directly along this picturesque shoreline stands{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Casa Lalla Takerkoust
          </strong>
          —a breathtaking bohemian waterfront restaurant, sunbed day club, and
          boutique rural hotel.
        </p>
        <p>
          Before committing your day to a traditional golf resort pool, it pays
          to understand what each destination delivers. Whether you are an
          adventurous couple looking for barefoot romance, a family seeking
          active water sports, or a group of friends yearning for sunset DJ
          sessions overlooking open water, here is our definitive editorial
          comparison between the classic Fairmont day pass and the vibrant
          waterfront escape of Casa Lalla Takerkoust.
        </p>
      </div>

      {/* Featured Images Grid 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/barefoot-luxury-lake-bar-casa-lalla-takerkoust-vs-fairmont-day-pass.webp"
            alt="Guest relaxing at the shaded outdoor wooden bar at Casa Lalla Takerkoust, showcasing barefoot lakeside luxury compared to a formal Fairmont day pass in Marrakech"
            title="Barefoot Luxury Bar at Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-[50%_85%] group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Trade a formal Fairmont day pass for barefoot lakeside luxury at
            Casa Lalla {"Takerkoust’s"} shaded wooden bar.
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/casa-lalla-takerkoust-moroccan-archway-dining-near-fairmont-marrakech.webp"
            alt="Round wooden dining table with patterned bistro chairs framed by greenery and a carved Moroccan archway at Casa Lalla Takerkoust, straight down the Route d'Amizmiz from Fairmont"
            title="Garden Archway Dining Near Fairmont Marrakech"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Garden archway dining at Casa Lalla Takerkoust: shaded bistro tables
            down from Fairmont Marrakech.
          </div>
        </div>
      </div>

      {/* Section 1: What to Expect with the Fairmont Day Pass */}
      <section className="my-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          What to Expect with the Fairmont Day Pass
        </h2>
        <p>
          There is no question that the{" "}
          <a
            href="https://www.fairmont.com/en/hotels/marrakech/fairmont-royal-palm-marrakech/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors"
          >
            Fairmont Royal Palm Marrakech
          </a>{" "}
          delivers one of the most prestigious resort environments in the
          Kingdom. Set across 231 hectares of manicured olive groves, palm
          trees, and an 18-hole championship golf course designed by Cabell B.
          Robinson, Fairmont Marrakech represents classic five-star luxury
          hospitality.
        </p>
        <p>
          The standard Fairmont day pass experience—customarily priced at 1,400
          MAD per adult—is structured to offer an indulgent, unhurried resort
          day. It grants guests access to the resort&apos;s centerpiece 2,000 m²
          swimming pool, flanked by manicured palm fronds and pristine poolside
          loungers. Included in the package is a 3-course Mediterranean lunch at
          the al fresco{" "}
          <strong className="font-normal italic text-casa-black">
            L&apos;Olivier restaurant
          </strong>
          , overlooking the pool and golf greens, as well as a 200 MAD voucher
          redeemable at the Fairmont Spa. The atmosphere is calm, hushed, and
          governed by refined five-star resort etiquette and dress codes.
        </p>
        <p>
          <strong className="text-casa-scarlet italic font-normal">
            The Pivot: The Boundaries of Enclosed Resort Luxury.
          </strong>{" "}
          While Fairmont provides a polished sanctuary for those who desire a
          serene hotel pool surrounded by manicured greens, it remains
          inherently an enclosed hotel property. The experience is centered
          entirely within a classic resort footprint: you swim in a chlorinated
          pool, dine within sight of luxury villas, and adhere to formal hotel
          boundaries. It does not offer real natural waterfront breezes, direct
          access to open water, motorized water sports, or the rugged grandeur
          of off-road desert adventure. For travelers seeking raw Moroccan soul,
          panoramic scale, and barefoot exhilaration, continuing just 20 minutes
          further down the Route d&apos;Amizmiz unlocks a completely different
          world.
        </p>
      </section>

      {/* Section 2: Why Casa Lalla Takerkoust Wins for a Full-Day Escape */}
      <section className="my-14 space-y-8 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          Why Casa Lalla Takerkoust Wins for a Full-Day Escape
        </h2>
        <p>
          When you continue driving past Fairmont at Km 12 and stay on the Route
          d&apos;Amizmiz, the flat suburbs quickly transform into rolling red
          foothills dotted with ancient olive groves. In just 20 minutes, the
          horizon suddenly opens up to reveal the vast turquoise expanse of Lake
          Lalla Takerkoust, bordered by the dramatic snow-crested peaks of the
          High Atlas. Perched right along the water&apos;s edge,{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Casa Lalla Takerkoust
          </strong>{" "}
          was created for travelers who believe that true luxury is defined by
          natural beauty, effortless freedom, and spirited hospitality. Here is
          why discerning guests choose Casa Lalla for an unforgettable full-day
          escape:
        </p>

        <div className="space-y-6">
          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs">
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-scarlet mb-3">
              1. Real Waterfront &amp; High Atlas Panoramas
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              Instead of looking at manicured golf fairways and hotel parasols,
              Casa Lalla places you directly on the natural shoreline of Lake
              Lalla Takerkoust. Enjoy uninterrupted 180-degree panoramas where
              shimmering azure water meets the imposing silhouettes of the High
              Atlas mountains. The crisp mountain air, expansive sky, and open
              water horizon evoke an immediate sense of wonder that no man-made
              hotel swimming pool can rival.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs">
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-scarlet mb-3">
              2. Barefoot Mediterranean-Moroccan Gastronomy
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              At Casa Lalla, dining is a joyful, relaxed celebration of
              authentic coastal flavors and local terroir. Our chefs craft
              generous Mediterranean sharing plates, fresh grilled sea bass,
              octopus carpaccio, creamy burrata with sun-ripened tomatoes, and
              slow-braised Moroccan tagines infused with fragrant saffron and
              preserved lemon. Enjoy your meal at sun-bleached timber tables
              just feet from the water, sipping chilled Provençal rosé or
              signature cocktails infused with fresh lake botanicals—completely
              free from stiff resort formality.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs">
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-scarlet mb-3">
              3. Adventure Meets Deep Relaxation
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              While a Fairmont day pass limits activities to swimming lengths in
              a pool, Casa Lalla transforms your afternoon into an unforgettable
              playground. Feel the adrenaline of high-speed jet-skiing across
              the open lake, embark on a peaceful wooden boat cruise, or explore
              the rugged trails of the neighboring Agafay Desert with guided
              quad biking and dune buggy expeditions. You can push your limits
              on the water and trails in the morning, then sink into plush
              sunbeds with attentive beach-club service all afternoon.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs">
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-scarlet mb-3">
              4. Unmatched Value &amp; Golden Hour Energy
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              As afternoon softens into evening, hotel pools generally wind down
              and close their loungers. At Casa Lalla, golden hour is when the
              magic truly begins. The setting sun paints the Atlas Mountains in
              shades of copper, amber, and dusky violet, reflected across the
              calm surface of the lake. Our resident DJ spins deep melodic house
              and organic downtempo tunes, creating a vibrant, bohemian-chic
              beach lounge atmosphere reminiscent of Mykonos and Ibiza. With
              flexible dining and day pass options, you receive vastly superior
              lifestyle value compared to rigid hotel packages.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Images Grid 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/fairmont-day-pass-vs-casa-lalla-takerkoust-golden-hour-lake-dining.webp"
            alt="Wooden dining tables with white wire chairs and colorful woven placemats right at the water's edge with golden reflections at Casa Lalla Takerkoust, 20 minutes from Fairmont"
            title="Golden Hour Waterfront Dining at Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Golden hour waterfront : glowing lake reflections just 20 minutes
            from Fairmont Marrakech.
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/casa-lalla-takerkoust-cactus-garden-restaurant-near-fairmont.webp"
            alt="Sunlit gravel courtyard with round wooden tables, woven chairs, and tall cacti at Casa Lalla Takerkoust restaurant, a breezy Route d'Amizmiz escape near Fairmont"
            title="Cactus Garden Restaurant at Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Sunlit cactus garden dining at Casa Lalla Takerkoust: a breezy Route
            {"d'Amizmiz"} restaurant escape near Fairmont.
          </div>
        </div>
      </div>

      {/* Section 3: Side-by-Side Comparison */}
      <section className="my-16">
        <div className="text-center mb-8">
          <span className="text-casa-scarlet uppercase tracking-[0.25em] text-xs sm:text-sm font-normal block mb-2">
            At-A-Glance Breakdown
          </span>
          <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black tracking-tight">
            Side-by-Side Comparison: Fairmont Day Pass vs. Casa Lalla Takerkoust
          </h2>
          <p className="text-base sm:text-lg text-casa-black/70 font-light mt-2 max-w-2xl mx-auto">
            A comprehensive, transparent comparison to help you choose the ideal
            day trip along the Route d&apos;Amizmiz.
          </p>
        </div>

        {/* Clean Responsive Tailwind Comparison Table */}
        <div className="overflow-x-auto rounded-2xl border border-casa-scarlet/20 bg-casa-white/95 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-casa-scarlet text-casa-white">
                <th className="p-4 sm:p-5 text-sm sm:text-base font-normal uppercase tracking-widest border-b border-casa-scarlet/30 w-1/4">
                  Feature / Criteria
                </th>
                <th className="p-4 sm:p-5 text-sm sm:text-base font-normal uppercase tracking-widest border-b border-casa-scarlet/30 w-3/8">
                  Fairmont Day Pass (Resort Pool)
                </th>
                <th className="p-4 sm:p-5 text-sm sm:text-base font-normal uppercase tracking-widest border-b border-casa-scarlet/30 bg-casa-scarlet/90 w-3/8">
                  Casa Lalla Takerkoust (Waterfront Oasis)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-casa-scarlet/10 text-sm sm:text-base">
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Setting &amp; Views
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Enclosed 231-hectare golf resort; manicured olive groves, palm
                  trees, and fairways. Views centered on the 2,000 m² swimming
                  pool and golf greens.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Direct natural lakefront on Lake Lalla Takerkoust.
                  Unobstructed 180-degree panoramic vistas across turquoise open
                  water to snow-capped High Atlas peaks.
                </td>
              </tr>
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Atmosphere &amp; Dress Code
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Formal, hushed five-star hotel ambiance. Polished resort-chic
                  dress code with quiet poolside relaxation.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Vibrant, bohemian-chic waterfront energy. Barefoot luxury,
                  sunbeds, lake breezes, and melodic sunset DJ sessions as
                  evening sets in.
                </td>
              </tr>
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Dining Experience
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Fixed 3-course Mediterranean menu at L&apos;Olivier restaurant
                  overlooking the pool. Elegant and classic hotel dining.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Generous Mediterranean-Moroccan sharing gastronomy:
                  line-caught grilled fish, burrata, octopus, slow-cooked
                  tagines, and signature botanical cocktails by the water.
                </td>
              </tr>
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Activities
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Lounging by the 2,000 m² pool, golf access (additional fee),
                  200 MAD spa credit toward treatments.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  High-speed jet-ski rentals, scenic boat cruises, Agafay Desert
                  quad biking and buggy safaris, waterfront sunbed relaxation,
                  and sunset DJ sessions.
                </td>
              </tr>
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Location on Route d&apos;Amizmiz
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Kilometre 12 on the Route d&apos;Amizmiz (R212). Approximately
                  20 minutes from Marrakech city center.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Kilometre 37 on the exact same Route d&apos;Amizmiz. Just 20
                  minutes further south along an open, fluid scenic road with
                  zero city traffic.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Featured Images Grid 3 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/fairmont-marrakech-day-pass-vs-casa-lalla-takerkoust-lake-pergola.webp"
            alt="Shaded wooden pergola dining deck and bar overlooking the golden-hour waters of Lake Lalla Takerkoust at Casa Lalla Takerkoust, 20 minutes south of Fairmont on the Route d'Amizmiz"
            title="Golden Hour Pergola Overlooking Lake Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Golden hour drinks under Casa Lalla {"Takerkoust’s"} shaded lake
            pergola, just 20 minutes south of Fairmont Marrakech.
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/lakeside-lunch-table-route-amizmiz-fairmont-day-pass-alternative.webp"
            alt="Intimate wooden lunch table shaded by green scalloped umbrellas looking through whitewashed arches toward Lake Lalla Takerkoust at Casa Lalla Takerkoust, an alternative to the Fairmont day pass"
            title="Shaded Lakeside Lunch Table at Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Shaded lakeside lunch tables under green umbrellas at Casa Lalla
            Takerkoust, the breezy Fairmont day pass alternative.
          </div>
        </div>
      </div>

      {/* Section 4: Connecting the Route d'Amizmiz Luxury Corridor */}
      <section className="my-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          The Route d&apos;Amizmiz Luxury Corridor: How to Plan Your Excursion
        </h2>
        <p>
          The Route d&apos;Amizmiz is celebrated as Marrakech&apos;s premier
          southern luxury corridor. Starting just outside the Menara gardens,
          this smoothly paved road links the city&apos;s most iconic palace
          hotels—such as{" "}
          <Link
            href="/blog/selman-marrakech-day-trip-casa-lalla-takerkoust"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors"
          >
            Selman Marrakech
          </Link>{" "}
          at Km 5 and the botanical sanctuary of{" "}
          <Link
            href="/blog/beldi-country-club-day-pass-vs-casa-lalla-takerkoust"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors"
          >
            Beldi Country Club
          </Link>{" "}
          at Km 6—past Fairmont at Km 12, before reaching its breathtaking
          natural climax at Barrage Lalla Takerkoust.
        </p>
        <p>
          For travelers staying at Fairmont Royal Palm Marrakech or booking an
          extended city stay, heading down the Route d&apos;Amizmiz to Casa
          Lalla Takerkoust represents the quintessential day trip. You
          don&apos;t have to navigate mountain passes or rugged roads; the
          entire drive takes just 20 minutes from Fairmont through picturesque,
          wide-open country. You can also easily pair your lakeside lunch with a
          desert excursion to nearby sanctuaries like{" "}
          <Link
            href="/blog/kasbah-dif-agafay-guide-casa-lalla-takerkoust"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors"
          >
            Kasbah d&apos;If in the Agafay Desert
          </Link>
          , creating a rich itinerary that seamlessly combines royal
          hospitality, open-water relaxation, and stone desert magic.
        </p>
        <p>
          Staying overnight at Fairmont Marrakech? Check out our dedicated afternoon itinerary:{" "}
          <Link
            href="/blog/fairmont-lake-takerkoust-day-trip"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors font-semibold"
          >
            Staying at Fairmont? The Ultimate Lake Lalla Takerkoust Day Trip &rarr;
          </Link>
        </p>
      </section>

      {/* Section 5: Frequently Asked Questions */}
      <section className="my-16">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          Frequently Asked Questions (Fairmont &amp; Lake Lalla Takerkoust)
        </h2>
        <div className="space-y-4">
          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              How far is Casa Lalla Takerkoust from Fairmont?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Casa Lalla Takerkoust is situated just 25 kilometers further south
              along the exact same road—the Route d&apos;Amizmiz (R212). The
              drive from Fairmont Royal Palm Marrakech (at Km 12) takes
              approximately 20 minutes through open foothill scenery without
              traffic lights or congestion.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              What is the difference between a Fairmont day pass and a day at
              Casa Lalla Takerkoust?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              The Fairmont day pass (1,400 MAD) provides access to an enclosed
              2,000 m² swimming pool, 3-course lunch at L&apos;Olivier, and a
              200 MAD spa voucher in a formal five-star hotel setting. In
              contrast, Casa Lalla Takerkoust offers an unconfined, bohemian
              waterfront experience directly on Lake Lalla Takerkoust, featuring
              direct water views, motorized water sports (jet-skiing), Agafay
              quad trails, sunbeds, and sunset DJ sessions without hotel dress
              codes or rigidity.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              Do I need to book a table or water sports in advance at Casa Lalla
              Takerkoust?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Yes, advance reservations are highly recommended, especially on
              sunny weekends and during peak travel periods. Reserving ensures
              front-row waterfront dining seating and secures dedicated
              equipment for jet-ski sessions, boat rides, or Agafay quad safaris
              upon arrival.
            </p>
          </div>
        </div>
      </section>

      {/* Conversion CTA Block */}
      <section className="my-16 bg-casa-scarlet rounded-3xl p-8 sm:p-12 text-casa-white shadow-md text-center font-cormorant">
        <span className="uppercase text-xs font-light tracking-[0.25em] text-casa-white/80 border border-casa-white/20 px-4 py-1.5 rounded-full inline-block mb-4 backdrop-blur-md bg-casa-black/20">
          Escape Beyond the Resort Walls
        </span>
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-4xl text-casa-white mb-4 tracking-tight">
          Ready to Trade Hotel Pools for Waterfront Freedom?
        </h2>
        <p className="text-base sm:text-lg font-light text-casa-white/90 max-w-2xl mx-auto mb-8 leading-relaxed tracking-wider">
          Drive just 20 minutes past Fairmont Marrakech down the Route
          d&apos;Amizmiz to Lake Lalla Takerkoust. Reserve your front-row
          waterfront lunch table, sunbed day pass, or private jet-ski adventure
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
            Explore Water Sports &amp; Activities
          </Link>
        </div>

        {/* Silo Navigation Links */}
        <div className="mt-8 pt-6 border-t border-casa-white/20 flex flex-wrap justify-center gap-6 text-xs uppercase tracking-widest font-light text-casa-white/80">
          <Link
            href="/blog/fairmont-lake-takerkoust-day-trip"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Fairmont Lake Day Trip &rarr;
          </Link>
          <Link
            href="/restaurant-casa-lalla"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            The Restaurant &rarr;
          </Link>
          <Link
            href="/blog/beldi-country-club-day-pass-vs-casa-lalla-takerkoust"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Beldi Country Club Comparison &rarr;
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
            href="/blog/kasbah-dif-agafay-guide-casa-lalla-takerkoust"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Kasbah d&apos;If &amp; Agafay Guide &rarr;
          </Link>
        </div>

        <p className="text-xs text-casa-white/70 mt-6 font-light tracking-wider">
          Barrage Lalla Takerkoust, Marrakech • Straight 20-min drive south from
          Fairmont Marrakech down Route d&apos;Amizmiz • Open Daily
        </p>
      </section>
    </article>
  );
};

export default Content;
