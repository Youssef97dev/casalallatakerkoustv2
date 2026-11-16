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
        <span className="text-casa-scarlet uppercase tracking-[0.25em] text-xs sm:text-sm font-light block mb-3">
          Luxury Day Trips &amp; Excursions
        </span>
        <h1 className="font-cormorant italic font-normal text-3xl sm:text-4xl md:text-5xl text-casa-black leading-snug tracking-tight">
          Trading the Palace for the Lake: The Ultimate Day Trip from Selman
          Marrakech
        </h1>
        <div className="w-12 h-px bg-casa-scarlet mx-auto mt-6 mb-4" />
        <p className="text-xs sm:text-sm text-casa-black/60 uppercase tracking-[0.2em] font-light">
          Curated by Casa Lalla Takerkoust Editorial • 8 min read
        </p>
      </header>

      {/* Introduction & The Pivot */}
      <div className="mb-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <p>
          There are few hospitality addresses in North Africa that command the
          prestige, romance, and architectural gravitas of{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Selman Marrakech
          </strong>
          . Designed by the visionary architect Jacques Garcia, the palace is a
          masterwork of Andalusian-Moorish splendor—from its monumental 80-meter
          central reflection pool and regal zellij mosaics to the legendary
          Jacques Garcia-designed stables housing world-champion Arabian
          thoroughbreds. For discerning travelers seeking the quintessence of
          secluded, palatial calm, staying at Selman Marrakech is a masterclass
          in classic Moroccan luxury.
        </p>
        <p>
          Yet, after a few days spent lounging beneath shaded porticos and
          soaking in the whispered tranquility of palace life, even the most
          devoted luxury connoisseur feels the pull of open horizons, untamed
          nature, and vibrant energy. The natural instinct when staying in
          Marrakech is to dread the logistics: navigating medina taxi stands,
          battling city ring-road congestion, or undertaking grueling three-hour
          mountain switchbacks.
        </p>
        <p>
          Here lies one of Marrakech’s most delightful geographical secrets:{" "}
          <strong className="text-casa-scarlet italic font-normal">
            you don’t even need to turn off the road.
          </strong>{" "}
          Selman Marrakech sits proudly at Kilometre 5 on the famed{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Route d&apos;Amizmiz (R212)
          </strong>
          —the exact arterial highway that leads directly south from the
          Palmeraie gateway toward the snow-dusted High Atlas Mountains and the
          shimmering turquoise expanse of{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Lake Lalla Takerkoust
          </strong>
          . At the water’s edge awaits{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Casa Lalla Takerkoust
          </strong>
          , the region’s premier bohemian waterfront restaurant, beach club
          oasis, and rural hotel retreat.
        </p>
      </div>

      {/* Featured Images Grid 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs">
          <Image
            src="https://casalallatakerkoust.com/images/casa-lalla-takerkoust-architecture-amizmiz-road-selman.webp"
            alt="Natural wood and white architecture at Casa Lalla Takerkoust, an easy nature escape straight down the road from Selman Marrakech"
            title="Nature Escape Architecture on Amizmiz Road"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/40 backdrop-blur-xs p-4 text-casa-white text-base font-light italic tracking-wide">
            Casa Lalla Takerkoust: breezy waterfront dining just 35 minutes down
            the Amizmiz road from Selman Marrakech
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs">
          <Image
            src="https://casalallatakerkoust.com/images/sunny-terrace-restaurant-route-amizmiz-selman-marrakech.webp"
            alt="Sunlit outdoor dining terrace at Casa Lalla Takerkoust, located directly down the Route d'Amizmiz from Selman Marrakech"
            title="Sunny Terrace on the Amizmiz Road"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-[50%_80%]"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/40 backdrop-blur-xs p-4 text-casa-white text-base font-light italic tracking-wide">
            Golden-hour cocktails overlooking Lake Takerkoust before your
            evening return to Selman Marrakech
          </div>
        </div>
      </div>

      {/* Internal Linking Silo Box */}
      <aside className="my-10 bg-casa-white/90 border-l-4 border-casa-scarlet p-6 rounded-r-2xl shadow-2xs font-cormorant space-y-3">
        <span className="text-xs uppercase tracking-[0.25em] text-casa-scarlet font-normal block">
          Curated Southern Marrakech Excursions
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div>
            <h4 className="font-cormorant italic font-normal text-lg sm:text-xl text-casa-black">
              <Link
                href="/blog/agafay-desert-vs-lake-takerkoust-the-complete-marrakech-day-trip-comparison"
                className="hover:text-casa-scarlet transition-colors underline decoration-casa-scarlet/30 underline-offset-4"
              >
                Agafay Desert vs Lake Takerkoust: Day Trip Guide &rarr;
              </Link>
            </h4>
            <p className="text-sm text-casa-black/70 mt-1 font-light">
              Compare the rocky mineral moonscape of Agafay with the cool
              freshwater breezes of Lake Takerkoust.
            </p>
          </div>
          <div>
            <h4 className="font-cormorant italic font-normal text-lg sm:text-xl text-casa-black">
              <Link
                href="/blog/agafay-luxury-camp-vs-casa-lalla-takerkoust-rural-hotel"
                className="hover:text-casa-scarlet transition-colors underline decoration-casa-scarlet/30 underline-offset-4"
              >
                Agafay Luxury Camp vs Casa Lalla Rural Hotel &rarr;
              </Link>
            </h4>
            <p className="text-sm text-casa-black/70 mt-1 font-light">
              Discover why staying lakeside offers acoustic privacy, private
              pool tranquility, and solid-wall comfort.
            </p>
          </div>
        </div>
      </aside>

      {/* Section 1: The Route d'Amizmiz Connection */}
      <section className="my-14 space-y-6">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black tracking-tight">
          The Route d&apos;Amizmiz Connection: An Effortless 35-Minute Drive
        </h2>
        <p className="text-lg sm:text-xl font-normal leading-relaxed text-casa-black/85">
          For guests staying at Selman Marrakech, convenience is the ultimate
          luxury. Many travelers residing within central Hivernage or the
          historic Medina face a 20-minute struggle just to clear city
          roundabouts before their day trip even begins. But because Selman is
          positioned strategically on the southern highway at Km 5 of the Route
          d&apos;Amizmiz, your journey to the lake is completely uninterrupted.
        </p>
        <p className="text-lg sm:text-xl font-normal leading-relaxed text-casa-black/85">
          As your private chauffeur pulls out from Selman’s palm-lined
          wrought-iron gates, you immediately head south along the smooth, wide
          tarmac of the R212. Within minutes, the low-rise terracotta villa
          estates of suburban Marrakech give way to centuries-old olive
          orchards, silvery eucalyptus groves, and sweeping panoramas of open
          countryside.
        </p>
        <p className="text-lg sm:text-xl font-normal leading-relaxed text-casa-black/85">
          With every passing kilometre, the dramatic peaks of Mount Toubkal and
          the High Atlas Mountains draw closer, their snow-dusted crests framed
          against the azure Moroccan sky. Exactly 32 kilometres and
          approximately 35 effortless minutes later, the stone road rounds a
          gentle ridge above the Barrage Lalla Takerkoust, unveiling a
          breathtaking sudden reveal: a vast, glittering sapphire reservoir
          framed by earthen bluffs. You have arrived at Casa Lalla Takerkoust.
        </p>
      </section>

      {/* Section 2: Palatial Elegance vs Waterfront Energy */}
      <section className="my-14 space-y-6">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black tracking-tight">
          The Contrast: Palatial Elegance vs. Waterfront Energy
        </h2>
        <p className="text-lg sm:text-xl font-normal leading-relaxed text-casa-black/85">
          The magic of a day trip from Selman Marrakech to Casa Lalla Takerkoust
          does not lie in choosing one luxury over another—it lies in the
          exhilarating contrast between two complementary worlds.
        </p>
        <p className="text-lg sm:text-xl font-normal leading-relaxed text-casa-black/85">
          Selman Marrakech is defined by reverent, aristocratic composure. Its
          architecture is grand, symmetrical, and sheltered; days are spent in
          quiet contemplation by Jacques Garcia’s reflection pool or watching
          majestic Arabian horses in private paddocks. It is a royal sanctuary
          in the finest Moroccan palace tradition.
        </p>
        <p className="text-lg sm:text-xl font-normal leading-relaxed text-casa-black/85">
          Casa Lalla Takerkoust, by contrast, is an open-air celebration of the
          senses. Here, the formal etiquette of city palace dining dissolves
          into carefree waterfront sophistication. The breeze off the freshwater
          lake carries the scent of wild rosemary, grilled Mediterranean
          seafood, and cedar embers. Upbeat bohemian deep-house grooves drift
          across sun-drenched timber terraces, while guests lounge on plush
          daybeds sipping passion-fruit spritzes with panoramic views of the
          water.
        </p>

        {/* Clean Responsive Tailwind Comparison Table */}
        <div className="my-10 overflow-x-auto rounded-2xl border border-casa-scarlet/20 bg-casa-white/95 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-casa-scarlet text-casa-white">
                <th className="p-4 sm:p-5 text-sm sm:text-base font-normal uppercase tracking-widest border-b border-casa-scarlet/30">
                  Experience Dimension
                </th>
                <th className="p-4 sm:p-5 text-sm sm:text-base font-normal uppercase tracking-widest border-b border-casa-scarlet/30">
                  Selman Marrakech (The City Palace Base)
                </th>
                <th className="p-4 sm:p-5 text-sm sm:text-base font-normal uppercase tracking-widest border-b border-casa-scarlet/30 bg-casa-scarlet/90">
                  Casa Lalla Takerkoust (The Lakeside Escape)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-casa-scarlet/10 text-sm sm:text-base">
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Setting &amp; Geography
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Km 5 Route d&apos;Amizmiz; enclosed 15-hectare private estate
                  of manicured gardens, palm groves, and Andalusian courtyards.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Km 37 Route d&apos;Amizmiz; open waterfront estate perched
                  right on the shoreline of Lake Lalla Takerkoust with raw High
                  Atlas views.
                </td>
              </tr>
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Atmosphere &amp; Energy
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Quiet, whispered palace seclusion; formal luxury, serene
                  reflection pools, and quiet thoroughbred paddocks.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Vibrant, barefoot-chic bohemian energy; sun-drenched terraces,
                  gentle lake breezes, and upbeat afternoon DJ sessions.
                </td>
              </tr>
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Culinary Concept
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Haute gastronomy, refined palace dining, and formal
                  white-glove service across specialized indoor restaurants.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Fresh Mediterranean-Moroccan sharing feasts, line-caught
                  grilled fish, artisan cocktails, burrata, and slow-cooked
                  tagines on open decks.
                </td>
              </tr>
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Daytime Activities
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Henri Chenot spa therapies, 80m swimming pool relaxation, and
                  private equestrian tours of the private Arabian stables.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  High-speed private jet-ski rentals on the lake, guided quad
                  buggy expeditions into neighboring Agafay Desert trails, and
                  lakefront daybeds.
                </td>
              </tr>
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Transit Distance
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Gateway departure point (5 minutes south of central
                  Marrakech).
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Exact same road: 32 km straight down Route d&apos;Amizmiz
                  (approx. 35 minutes door-to-door).
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Featured Images Grid 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs">
          <Image
            src="https://casalallatakerkoust.com/images/adrenaline-quad-biking-marrakech-desert.webp"
            alt="Quad buggy safari near Casa Lalla Takerkoust for Selman Marrakech guests exploring Agafay and Lake Takerkoust"
            title="Agafay Desert Quad Safari from Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/40 backdrop-blur-xs p-4 text-casa-white text-base font-light italic tracking-wide">
            Adrenaline excursions: quad biking from Casa Lalla into the nearby
            stone desert hills
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs">
          <Image
            src="https://casalallatakerkoust.com/images/lakeside-lunch-table-day-trip-selman-marrakech.webp"
            alt="Rustic dining table setting at Casa Lalla Takerkoust, the perfect lakeside lunch during a day trip from Selman Marrakech"
            title="Lakeside Lunch Excursion from Selman Marrakech"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/40 backdrop-blur-xs p-4 text-casa-white text-base font-light italic tracking-wide">
            Waterfront lunch: fresh seafood pasta and Mediterranean sharing
            dishes over the water
          </div>
        </div>
      </div>

      {/* Section 3: Lakeside Itinerary */}
      <section className="my-14 space-y-8">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black tracking-tight">
          Your Lakeside Itinerary: What to Do at Casa Lalla Takerkoust
        </h2>
        <p className="text-lg sm:text-xl font-normal leading-relaxed text-casa-black/85">
          To make the most of your excursion from Selman Marrakech, here is the
          curated day itinerary favored by our VIP guests:
        </p>

        <div className="space-y-6">
          {/* Step 1 */}
          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <span className="text-xs uppercase tracking-[0.25em] text-casa-scarlet font-normal block mb-2">
              12:30 PM • The Departure &amp; Scenic Cruise
            </span>
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-black mb-3">
              Gliding South Down the Route d&apos;Amizmiz
            </h3>
            <p className="text-base sm:text-lg text-casa-black/85 leading-relaxed font-normal">
              Have the Selman Marrakech concierge call up your private vehicle
              at 12:30 PM. Leaving the palace gates behind, sit back as you
              glide effortlessly down the Route d&apos;Amizmiz. Within 35
              minutes, you pass through the traditional village of Lalla
              Takerkoust and descend directly to the tranquil water’s edge at
              Casa Lalla Takerkoust, greeted with chilled floral towels and a
              welcoming Moroccan refreshment.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <span className="text-xs uppercase tracking-[0.25em] text-casa-scarlet font-normal block mb-2">
              1:15 PM – 3:30 PM • Waterfront Gastronomy
            </span>
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-black mb-3">
              Lunch on the Water: Mediterranean Indulgence &amp; Chilled Rosé
            </h3>
            <p className="text-base sm:text-lg text-casa-black/85 leading-relaxed font-normal">
              Take your reserved front-row table perched directly over Lake
              Lalla Takerkoust. Our kitchen fuses coastal Mediterranean vibrancy
              with time-honored Moroccan heritage. Feast on tender grilled
              octopus, freshly caught sea bass seasoned with local herbs, crisp
              burrata salads drizzled with extra virgin olive oil from
              surrounding groves, and fragrant slow-cooked lamb tagines. Pair
              your meal with an ice-cold bottle of Moroccan Gris or an artisan
              passion-fruit cocktail as gentle lake breezes keep temperatures
              noticeably cooler than central Marrakech.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <span className="text-xs uppercase tracking-[0.25em] text-casa-scarlet font-normal block mb-2">
              3:30 PM – 5:00 PM • Adrenaline &amp; Exploration
            </span>
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-black mb-3">
              Lake Jet-Skiing or Agafay Quad Buggy Trails
            </h3>
            <p className="text-base sm:text-lg text-casa-black/85 leading-relaxed font-normal">
              After an unhurried lunch, transition to pure adventure. Rent a
              private high-powered jet-ski directly from our shoreline pier and
              carve thrilling wakes across the mirror-like freshwater of Lake
              Takerkoust with the snow-capped Atlas towering in the background.
              If you prefer off-road excitement, our on-site team can arrange
              guided Can-Am or quad buggies that take you directly from the
              restaurant terrace up into the rolling stone dunes and canyon
              trails of the neighboring Agafay Desert.
            </p>
          </div>

          {/* Step 4 */}
          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <span className="text-xs uppercase tracking-[0.25em] text-casa-scarlet font-normal block mb-2">
              5:00 PM – 6:30 PM • The Golden Hour Ritual
            </span>
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-black mb-3">
              Sunset DJ Grooves Over the High Atlas
            </h3>
            <p className="text-base sm:text-lg text-casa-black/85 leading-relaxed font-normal">
              Never rush back to Marrakech before sunset. Golden hour at Casa
              Lalla Takerkoust is an iconic Moroccan spectacle. As the afternoon
              sun dips behind the Atlas crests, the lake reflects fiery hues of
              copper, amber, and violet. Our resident DJ elevates the tempo with
              melodic organic house beats, creating an infectious bohemian
              atmosphere. Sip a celebratory dusk cocktail on our daybeds before
              hopping into your chauffeur-driven car for a serene 35-minute
              cruise back to Selman Marrakech in time for your evening dinner or
              spa session.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Images Grid 3 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs">
          <Image
            src="https://casalallatakerkoust.com/images/romantic-lake-lunch-getaway-from-selman-marrakech.webp"
            alt="A cozy, romantic lunch table in dappled sunlight at Casa Lalla Takerkoust, a peaceful getaway from Selman Marrakech"
            title="Romantic Lunch Getaway at the Lake"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-[50%_80%]"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/40 backdrop-blur-xs p-4 text-casa-white text-base font-light italic tracking-wide">
            The magical golden hour: Atlas reflections and dusk cocktails at
            Casa Lalla Takerkoust
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs">
          <Image
            src="https://casalallatakerkoust.com/images/outdoor-dining-oasis-day-trip-selman-marrakech.webp"
            alt="Aerial view of the outdoor dining oasis and palm trees at Casa Lalla Takerkoust, the perfect luxury day trip for guests of Selman Marrakech"
            title="Outdoor Dining Oasis Day Trip from Selman Marrakech"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-[50%_80%]"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/40 backdrop-blur-xs p-4 text-casa-white text-base font-light italic tracking-wide">
            Barefoot luxury and sunbed day passes for Selman Marrakech guests
            seeking nature
          </div>
        </div>
      </div>

      {/* Section 4: Frequently Asked Questions */}
      <section className="my-16">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          Frequently Asked Questions (Selman Marrakech to Casa Lalla Takerkoust)
        </h2>
        <div className="space-y-4">
          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              How far is Casa Lalla Takerkoust from Selman Marrakech?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Casa Lalla Takerkoust is located approximately 32 kilometers
              (about 35 minutes) straight down the Route d&apos;Amizmiz (R212)
              south of Selman Marrakech. Since Selman sits at Km 5 on this exact
              highway, you avoid all city center traffic and roundabouts,
              enjoying an effortless, scenic drive through olive groves with
              stunning views of the approaching High Atlas Mountains.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              Can the concierge at Selman Marrakech arrange transport to the
              lake?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Yes, the private concierge at Selman Marrakech can easily arrange
              luxury private chauffeur transport (such as a Mercedes V-Class or
              Range Rover) directly from the hotel’s main entrance to Casa Lalla
              Takerkoust and back. Alternatively, you can contact our
              reservation concierge on WhatsApp ({siteConfig.phoneDisplay}) to
              arrange private round-trip transfers tailored to your schedule.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              Do I need to book a table or day pass in advance?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Yes, advance reservations are highly recommended, particularly for
              waterfront front-row tables, sunbed day passes, and weekend
              lunches. Guests visiting from luxury palaces like Selman Marrakech
              typically book their lunch table, day pass, and lake activities
              (such as private jet-ski sessions or Agafay buggy tours) in
              advance via our online booking system or directly through our
              WhatsApp concierge.
            </p>
          </div>
        </div>
      </section>

      {/* Conversion CTA Section */}
      <section className="my-16 bg-casa-scarlet rounded-3xl p-8 sm:p-12 text-casa-white shadow-md text-center font-cormorant">
        <span className="uppercase text-xs font-light tracking-[0.25em] text-casa-white/80 border border-casa-white/20 px-4 py-1.5 rounded-full inline-block mb-4 backdrop-blur-md bg-casa-black/20">
          Escape the City for the Afternoon
        </span>
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-4xl text-casa-white mb-4 tracking-tight">
          Ready to Trade Palatial Splendor for Lakeside Vibrance?
        </h2>
        <p className="text-base sm:text-lg font-light text-casa-white/90 max-w-2xl mx-auto mb-8 leading-relaxed tracking-wider">
          Experience the effortless 35-minute journey straight down the Route
          d&apos;Amizmiz from Selman Marrakech. Reserve your waterfront lunch
          table, lakefront daybed, or private jet-ski experience today.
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
            Explore Lake Activities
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
            href="/rural-hotel"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Rural Hotel &amp; Suites &rarr;
          </Link>
          <Link
            href="/blog/agafay-desert-vs-lake-takerkoust-the-complete-marrakech-day-trip-comparison"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Lake Takerkoust Guide &rarr;
          </Link>
        </div>

        <p className="text-xs text-casa-white/70 mt-6 font-light tracking-wider">
          Barrage Lalla Takerkoust, Marrakech • Direct 35-min drive down Route
          d&apos;Amizmiz from Selman Marrakech • Open Daily
        </p>
      </section>
    </article>
  );
};

export default Content;
