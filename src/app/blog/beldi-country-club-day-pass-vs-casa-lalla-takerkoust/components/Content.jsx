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
          Beldi Country Club Day Pass vs. Casa Lalla Takerkoust: Rose Gardens or
          Waterfront Oasis?
        </h1>
        <div className="w-12 h-px bg-casa-scarlet mx-auto mt-6 mb-4" />
        <p className="text-xs sm:text-sm text-casa-black/60 uppercase tracking-[0.2em] font-light">
          Curated by Casa Lalla Takerkoust Editorial • 9 min read • Published
          November 22, 2026
        </p>
      </header>

      {/* Introduction (First 100 Words Hook & Route du Barrage Connection) */}
      <div className="mb-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <p>
          If you are researching the quintessential Marrakech day pass, chances
          are{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Beldi Country Club
          </strong>{" "}
          sits near the top of your shortlist. Famed for its fragrant rose
          gardens, heated swimming pools, and artisanal pottery workshops, Beldi
          has long been a beloved retreat for visitors seeking respite from the
          frenetic energy of the Medina. Yet discerning travelers often find
          themselves asking whether a walled garden day pass satisfies their
          craving for authentic Moroccan landscape and outdoor drama.
        </p>
        <p>
          Here lies one of Marrakech’s most compelling travel secrets: Beldi
          Country Club sits at Kilometre 6 on the legendary{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Route du Barrage (Route d&apos;Amizmiz / R212)
          </strong>
          . If you simply stay on that exact same road and drive just 25 minutes
          further south, the suburban villas melt away, the horizon expands, and
          the desert plains yield to the sparkling turquoise waters and majestic
          snow-dusted High Atlas peaks of{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Lake Lalla Takerkoust
          </strong>
          . Right at the water’s edge stands{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Casa Lalla Takerkoust
          </strong>
          —an extraordinary bohemian waterfront restaurant, sunbed day club, and
          boutique rural hotel.
        </p>
        <p>
          Before booking your day bed, it pays to understand what each
          experience delivers. Whether you are traveling as a couple looking for
          intimate romance, a group of friends eager for water sports and
          vibrant music, or an adventurous soul charting an excursion toward the
          neighboring stone hills of Agafay, here is the definitive, honest
          comparison between the classic Beldi Country Club day pass and a
          transformative lakeside day at Casa Lalla Takerkoust.
        </p>
      </div>

      {/* Featured Images Grid 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/beldi-country-club-day-pass-alternative-casa-lalla-takerkoust-lake-dining.webp"
            alt="Outdoor wooden dining tables overlooking the turquoise waters of Lake Lalla Takerkoust at Casa Lalla Takerkoust, a scenic Route du Barrage alternative to the Beldi Country Club day pass"
            title="Lakeside Dining Alternative to Beldi Country Club Day Pass"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-[50%_85%] group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Casa Lalla Takerkoust: breezy waterfront dining just 25 minutes past
            Beldi Country Club down the Route du Barrage
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/casa-lalla-takerkoust-restaurant-bougainvillea-terrace-beldi-day-trip.webp"
            alt="Warmly lit dining room and outdoor tables framed by pink bougainvillea at Casa Lalla Takerkoust, a top lakeside restaurant excursion from Beldi Country Club"
            title="Bougainvillea Dining Terrace at Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Uninterrupted water horizons: panoramic views that walled city
            gardens cannot replicate
          </div>
        </div>
      </div>

      {/* Section 1: What to Expect at Beldi Country Club Marrakech */}
      <section className="my-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          What to Expect at Beldi Country Club Marrakech
        </h2>
        <p>
          There is no denying the nostalgic romanticism of{" "}
          <a
            href="https://beldicountryclub.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors"
          >
            Beldi Country Club
          </a>
          . Established across 15 hectares just 10 minutes south of Marrakech’s
          historic ramparts on the Route du Barrage, Beldi feels like a gentle,
          timeless Moroccan village built with traditional earth-colored pisé
          architecture. Its botanical grounds boast over 15,000 rose bushes,
          towering olive trees, and winding bougainvillea-draped pathways.
        </p>
        <p>
          For a gentle half-day morning, Beldi provides a tranquil, manicured
          environment. Visitors can book a day pass that includes access to its
          large swimming pools—including a heated 35-meter pool nestled among
          orange groves—alongside lunch in its celebrated glass greenhouse
          restaurant, L&apos;Orangerie. The property also features a craft
          village with glassblowers, carpet weavers, and an artisanal pottery
          souk where guests can purchase hand-thrown ceramics crafted on site.
        </p>
        <p>
          <strong className="text-casa-scarlet italic font-normal">
            The Pivot: The Boundaries of Enclosed Charm.
          </strong>{" "}
          Because Beldi Country Club is located so close to the city center at
          Kilometre 6, it functions essentially as an urban sanctuary. The
          atmosphere is intentionally sheltered and enclosed behind high garden
          walls. While idyllic for lounging with a book, it lacks panoramic
          scale. There are no dramatic vistas of the High Atlas mountains, no
          open water horizons, and no direct access to outdoor adventure or
          nature trails. Furthermore, because of its widespread fame on social
          media, Beldi frequently experiences dense daytime tourist traffic and
          rigid booking windows that can make pool areas feel crowded during
          peak season.
        </p>
      </section>

      {/* Section 2: Why Casa Lalla Takerkoust Wins for a Full-Day Escape */}
      <section className="my-14 space-y-8 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          Why Casa Lalla Takerkoust Wins for a Full-Day Escape
        </h2>
        <p>
          When you continue just 25 minutes further south along the Route du
          Barrage, the landscape undergoes a dramatic metamorphosis. The urban
          perimeter dissolves into rolling foothills, dry olive orchards, and
          finally the breathtaking turquoise basin of Lake Lalla Takerkoust.
          Perched directly along the tranquil lakefront,{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Casa Lalla Takerkoust
          </strong>{" "}
          was conceived for travelers who believe a day out of Marrakech should
          be a true sensory liberation. Here is why discerning guests choose the
          open lake over city gardens:
        </p>

        <div className="space-y-6">
          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs">
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-scarlet mb-3">
              1. Uninterrupted Lake &amp; High Atlas Panoramas
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              Instead of gazing at garden hedges or decorative courtyard walls,
              Casa Lalla opens entirely to hundreds of hectares of serene,
              sun-glistening water backed by the dramatic snow-crested ridges of
              the High Atlas Mountains. The sense of openness, fresh mountain
              air, and boundless sky creates an immediate feeling of freedom
              that no walled garden near the city can offer.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs">
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-scarlet mb-3">
              2. Mediterranean-Moroccan Gastronomy by the Water
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              Dining at Casa Lalla Takerkoust is an unhurried, celebratory
              affair. Our chefs celebrate the best of Mediterranean coastal
              cuisine and Moroccan terroir. Enjoy line-caught grilled sea bass,
              wood-fired slow-cooked tagines, fresh burrata with heirloom
              tomatoes, zesty octopus carpaccio, and colorful mezze designed for
              sharing across sun-bleached timber tables right at the
              water&apos;s edge. Pair your lunch with chilled rosé or bespoke
              botanical cocktails crafted with fresh local herbs.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs">
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-scarlet mb-3">
              3. Adventure Meets Deep Relaxation
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              A day pass at Casa Lalla is never confined to just lounging by a
              pool. For high-energy thrills, take to the water on a private
              high-speed jet-ski or enjoy an intimate wooden boat cruise across
              the lake. For desert explorers, Casa Lalla borders the rocky
              canyons of the Agafay Desert—allowing you to combine a morning
              quad bike or buggy expedition with a decadent waterfront lunch and
              afternoon sunbed relaxation.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs">
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-scarlet mb-3">
              4. The Golden Hour Vibe &amp; Sunset Magic
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              While city hotel day passes wind down by late afternoon, Casa
              Lalla reaches its crescendo during golden hour. As the African sun
              descends behind the Atlas foothills, the lake surface ignites in
              shades of amber, bronze, and soft violet. Our resident DJ curates
              deep melodic house and organic downtempo rhythms, transforming the
              waterfront terrace into an irresistible boho-chic lounge
              reminiscent of Mykonos and Ibiza.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Images Grid 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/adrenaline-quad-biking-marrakech-desert.webp"
            alt="Quad biking adventure near Lake Lalla Takerkoust and Agafay Desert trails"
            title="Agafay Desert Quad Biking Adventure"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Thrilling outdoor adventures: pair lakefront dining with Agafay quad
            expeditions and water sports
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/candlelit-dinner-casa-lalla-takerkoust-rural-hotel-route-du-barrage.webp"
            alt="Romantic candlelit wooden dinner tables outdoors at Casa Lalla Takerkoust restaurant and rural hotel, an unforgettable evening escape near Beldi Country Club Marrakech"
            title="Candlelit Lakeside Dinner at Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Lively boho-chic atmosphere: handcrafted cocktails, sunbeds, and
            curated sunset music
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
            Side-by-Side Comparison: Beldi Country Club vs. Casa Lalla
            Takerkoust
          </h2>
          <p className="text-base sm:text-lg text-casa-black/70 font-light mt-2 max-w-2xl mx-auto">
            A transparent overview to help you choose the ideal day pass for
            your Marrakech holiday itinerary.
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
                  Beldi Country Club (City Gardens)
                </th>
                <th className="p-4 sm:p-5 text-sm sm:text-base font-normal uppercase tracking-widest border-b border-casa-scarlet/30 bg-casa-scarlet/90 w-3/8">
                  Casa Lalla Takerkoust (Lakefront Oasis)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-casa-scarlet/10 text-sm sm:text-base">
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Setting &amp; Views
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Manicured 15-hectare enclosed estate; rose gardens, olive
                  groves, and traditional earth pisé architecture. Sheltered
                  garden views without expansive horizons.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Direct waterfront estate on Lake Lalla Takerkoust. 180-degree
                  unobstructed panoramas across turquoise water to the
                  snow-capped High Atlas mountain range.
                </td>
              </tr>
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Atmosphere &amp; Energy
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Quiet, family-friendly, and pastoral. Ideal for gentle
                  strolls, reading by the pool, and afternoon tea in the
                  greenhouse. Can feel busy during peak tour hours.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Vibrant, bohemian-chic beach club energy. Fresh lake breezes,
                  barefoot luxury, stylish daybeds, and uplifting sunset DJ
                  sessions as golden hour arrives.
                </td>
              </tr>
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Daytime Activities
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Swimming in heated pool, browsing the on-site ceramic souk,
                  pottery-making workshops, and garden strolls.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Private jet-ski sessions, serene lake boat rides, guided
                  Agafay Desert quad and buggy safaris, waterfront sunbed
                  lounging, and sunset cocktails.
                </td>
              </tr>
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Dining Style &amp; Menu
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Classic Moroccan &amp; French bistro cuisine served in the
                  greenhouse L&apos;Orangerie or garden patio. Structured,
                  traditional set menus.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Contemporary Mediterranean-Moroccan sharing gastronomy:
                  line-caught fresh fish, burrata, octopus, lamb tagines, tapas,
                  and signature craft cocktails by the water.
                </td>
              </tr>
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Location on Route du Barrage
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Kilometre 6 on the Route du Barrage (Route d&apos;Amizmiz). 10
                  to 15 minutes from central Marrakech.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Kilometre 37 on the exact same Route du Barrage. 25 minutes
                  further south, effortlessly avoiding all traffic lights and
                  roundabouts.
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
            src="/images/route-du-barrage-restaurant-casa-lalla-takerkoust-beldi-country-club-escape.webp"
            alt="Whitewashed arches, wooden bar, and open-air dining tables at Casa Lalla Takerkoust at sunset, the ideal afternoon escape for guests staying at Beldi Country Club Marrakech"
            title="Sunset Terrace at Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Golden hour magic: watch the High Atlas ignite in crimson and amber
            tones over the lake
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/casa-lalla-takerkoust-rural-hotel-suite-balcony-near-beldi-country-club.webp"
            alt="Bright boutique suite with crisp white linens, traditional artwork, and a private sunlit balcony at Casa Lalla Takerkoust Rural Hotel, an overnight lakeside escape down the Route du Barrage from Beldi Country Club Marrakech"
            title="Suite with Balcony at Casa Lalla Takerkoust Rural Hotel"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Extend the escape: boutique 9-room rural hotel suites right on the
            lakefront
          </div>
        </div>
      </div>

      {/* Section 4: Deep Dive - How to Plan the Ultimate Marrakech Day Trip */}
      <section className="my-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          Crafting Your Day: Can You Combine Both?
        </h2>
        <p>
          One of the greatest advantages of both properties sharing the exact
          same arterial road—the{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Route du Barrage
          </strong>
          —is that you do not necessarily have to make an exclusive choice. For
          travelers who love both artisanal culture and dramatic wild scenery,
          pairing the two makes for an unforgettable full-day itinerary.
        </p>
        <p>
          Start your morning around 10:00 AM at Beldi Country Club: stroll
          through the blooming rose gardens while the morning air is crisp,
          visit the glassblowers and ceramic workshops, and pick up authentic
          handcrafted souvenirs. Around 12:30 PM, instead of lingering for an
          enclosed lunch, get into your private car or hire a taxi and head
          south down the Route du Barrage. Within 25 minutes of smooth driving
          through open foothills, you will arrive at{" "}
          <Link
            href="/restaurant-casa-lalla"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors"
          >
            Casa Lalla Takerkoust Restaurant
          </Link>
          .
        </p>
        <p>
          Spend the afternoon indulging in a vibrant waterfront lunch, reclining
          on lakefront sunbeds, taking out a jet-ski, or embarking on a
          thrilling Agafay Desert quad safari. Wrap up the day sipping artisan
          cocktails as the resident DJ plays to the setting sun behind the Atlas
          Mountains. For guests staying at iconic palace resorts like{" "}
          <Link
            href="/blog/selman-marrakech-day-trip-casa-lalla-takerkoust"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors"
          >
            Selman Marrakech
          </Link>{" "}
          or retreat sanctuaries like{" "}
          <Link
            href="/blog/kasbah-dif-agafay-guide-casa-lalla-takerkoust"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors"
          >
            Kasbah d&apos;If in Agafay
          </Link>
          , Casa Lalla represents the ultimate natural counterpart to royal city
          hospitality.
        </p>
        <p>
          Planning an overnight stay at Beldi Country Club? Check out our dedicated itinerary:{" "}
          <Link
            href="/blog/beldi-country-club-marrakech-lake-takerkoust-day-trip"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors font-semibold"
          >
            Staying at Beldi Country Club? The Ultimate Route du Barrage Day Trip Itinerary &rarr;
          </Link>
        </p>
      </section>

      {/* Section 5: Frequently Asked Questions */}
      <section className="my-16">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          Frequently Asked Questions (Beldi Country Club &amp; Lalla Takerkoust)
        </h2>
        <div className="space-y-4">
          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              How far is Casa Lalla Takerkoust from Beldi Country Club
              Marrakech?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Casa Lalla Takerkoust is located approximately 26 kilometers
              further south down the exact same road—the Route du Barrage (Route
              d&apos;Amizmiz / R212). The drive takes only about 25 to 30
              minutes without turns or city congestion, taking you smoothly from
              Km 6 (Beldi Country Club) straight to the sparkling shores of Lake
              Lalla Takerkoust at the foot of the High Atlas Mountains.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              What is the difference between a Beldi Country Club day pass and a
              day at Casa Lalla Takerkoust?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Beldi Country Club offers an enclosed, traditional country garden
              atmosphere with heated swimming pools nestled among 15,000 rose
              bushes, greenhouse dining, and artisan pottery workshops near the
              city. In contrast, Casa Lalla Takerkoust delivers an expansive,
              open-horizon nature getaway directly perched on Lake Lalla
              Takerkoust. Guests enjoy waterfront Mediterranean-Moroccan dining,
              sunbed relaxation by the water, thrilling motorized water sports
              (jet-skiing), Agafay quad trails, and vibrant golden hour sunset
              DJ vibes.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              Can I combine a morning visit to Beldi Country Club with a late
              lunch and sunset at Casa Lalla Takerkoust?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Yes, this is one of the most rewarding day itineraries in
              Marrakech. You can spend the morning exploring the botanical rose
              gardens, glasshouse, and ceramic souk at Beldi Country Club at Km
              6, then hop back into your car or taxi and continue south along
              the Route du Barrage for 25 minutes to Casa Lalla Takerkoust for a
              long lakeside lunch, afternoon jet-skiing or desert buggy riding,
              and unforgettable sunset cocktails overlooking the High Atlas
              Mountains.
            </p>
          </div>
        </div>
      </section>

      {/* Conversion CTA Block */}
      <section className="my-16 bg-casa-scarlet rounded-3xl p-8 sm:p-12 text-casa-white shadow-md text-center font-cormorant">
        <span className="uppercase text-xs font-light tracking-[0.25em] text-casa-white/80 border border-casa-white/20 px-4 py-1.5 rounded-full inline-block mb-4 backdrop-blur-md bg-casa-black/20">
          Escape the City Walls
        </span>
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-4xl text-casa-white mb-4 tracking-tight">
          Ready to Trade Walled Gardens for Waterfront Freedom?
        </h2>
        <p className="text-base sm:text-lg font-light text-casa-white/90 max-w-2xl mx-auto mb-8 leading-relaxed tracking-wider">
          Continue 25 minutes past Beldi Country Club down the Route du Barrage
          to Lake Lalla Takerkoust. Reserve your front-row waterfront lunch
          table, sunbed day pass, or private jet-ski experience today.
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
            href="/restaurant-casa-lalla"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            The Restaurant &rarr;
          </Link>
          <Link
            href="/blog/beldi-country-club-marrakech-lake-takerkoust-day-trip"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Beldi Lake Day Trip Guide &rarr;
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
          Barrage Lalla Takerkoust, Marrakech • Straight 25-min drive south from
          Beldi Country Club down Route du Barrage • Open Daily
        </p>
      </section>
    </article>
  );
};

export default Content;
