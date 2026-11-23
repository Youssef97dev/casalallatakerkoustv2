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
        <span className="inline-block px-4 py-1.5 rounded-full bg-casa-scarlet/10 backdrop-blur-[3px] border border-casa-scarlet/20 text-casa-scarlet uppercase tracking-[0.25em] text-xs sm:text-sm font-normal mb-4">
          Route du Barrage Insider Guide
        </span>
        <h1 className="font-cormorant italic font-normal text-3xl sm:text-4xl md:text-5xl text-casa-black leading-snug tracking-tight">
          Staying at Beldi Country Club Marrakech? Why Your Best Afternoon Is
          Straight Down the Route du Barrage
        </h1>
        <div className="w-12 h-px bg-casa-scarlet mx-auto mt-6 mb-4" />
        <p className="text-xs sm:text-sm text-casa-black/60 uppercase tracking-[0.2em] font-light">
          Curated by Casa Lalla Takerkoust Editorial • 8 min read • Published
          November 23, 2026
        </p>
      </header>

      {/* Introduction (First 100 Words Hook & Strategic Positioning) */}
      <div className="mb-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <p>
          Waking up at{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Beldi Country Club Marrakech
          </strong>{" "}
          is an experience wrapped in timeless romance. Sprawled across 15
          hectares of ancient olive groves, clay-walled paths, and thousands of
          fragrant roses, this storied country hotel offers an idyllic haven
          just minutes south of Marrakech&apos;s historic Medina. Guests spend
          slow mornings sipping fresh mint tea by heated swimming pools or
          watching local craftsmen shape blown glass and hand-thrown ceramics.
          Yet, even amid such peaceful seclusion, seasoned travelers inevitably
          ask: what are the most extraordinary{" "}
          <strong className="text-casa-scarlet italic font-normal">
            things to do near Beldi Country Club
          </strong>{" "}
          when the afternoon beckons for something grander?
        </p>
        <p>
          The answer lies directly outside the hotel&apos;s iron entrance gates
          in a geographic secret that few visitors realize before arriving. The
          very thoroughfare upon which the Beldi Country Club hotel sits is
          named the{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Route du Barrage (Route d&apos;Amizmiz / R212)
          </strong>
          —and it is literally named after the landmark at its destination:
          Barrage Lalla Takerkoust. In just 25 minutes of straight, effortless
          driving south along this scenic arterial road, the walled gardens and
          suburban estates yield to the sparkling open waters, wild arid
          foothills, and snow-dusted High Atlas peaks of{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Lake Lalla Takerkoust
          </strong>
          .
        </p>
        <p>
          Right on this panoramic shoreline stands{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Casa Lalla Takerkoust
          </strong>
          —a bohemian waterfront sanctuary uniting fresh Mediterranean-Moroccan
          gastronomy, private jet-skiing and lake water sports, Agafay Desert
          quad adventures, and an iconic golden hour sunset ritual. If you are
          staying at Beldi Country Club, there is no need to navigate central
          city traffic, negotiate complex itineraries, or cross crowded tourist
          hubs. You are already halfway there.
        </p>
      </div>

      {/* Featured Images Grid 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/beldi-country-club-marrakech-day-trip-waterfront-table-casa-lalla-takerkoust.webp"
            alt="Shaded wooden dining table with cushions overlooking golden reflections on Lake Lalla Takerkoust at Casa Lalla Takerkoust, a 25-minute day trip from Beldi Country Club Marrakech"
            title="Waterfront Table at Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-[50%_85%] group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            One straight road: trade enclosed rose gardens for waterfront dining
            right above the shimmering lake
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/mediterranean-seafood-lunch-casa-lalla-takerkoust-beldi-day-trip.webp"
            alt="Fresh grilled calamari with herbs, lemon, and cherry tomato salad served on a sunlit wooden table at Casa Lalla Takerkoust, the top lakeside lunch spot from Beldi Country Club Marrakech"
            title="Fresh Mediterranean Seafood Lunch at Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-[50%_75%] group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Fresh lakeside gastronomy: grilled Mediterranean calamari, crisp
            garden salads, and chilled wine in the mountain breeze
          </div>
        </div>
      </div>

      {/* Section 1: The Route du Barrage Drive */}
      <section className="my-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          The Route du Barrage Drive: From Rose Gardens to the High Atlas
        </h2>
        <p>
          One of the greatest luxuries of staying at{" "}
          <a
            href="https://beldicountryclub.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors"
          >
            Beldi Country Club Marrakech
          </a>{" "}
          is its southern positioning. Situated at Kilometre 6 on the Route du
          Barrage, Beldi already sits on the outbound shoulder of Marrakech.
          While travelers staying in Medina riads or the Hivernage hotel
          district must contend with bustling urban roundabouts, scooter swarms,
          and traffic lights, Beldi guests enjoy immediate, frictionless access
          to the open countryside.
        </p>
        <p>
          To reach Casa Lalla Takerkoust, you simply leave Beldi’s driveway and
          head south on the R212. Within three minutes, the suburban villas give
          way to open agricultural plains dotted with silver-leafed olive
          plantations, pastoral shepherd trails, and stands of eucalyptus. As
          you cruise along the smooth, well-paved tarmac, the silhouette of the
          High Atlas Mountains looms steadily larger, its snow-dusted summits
          forming a dramatic backdrop against the crystalline Moroccan sky.
        </p>
        <p>
          At approximately Kilometre 28, the road ascends gently through the
          first arid limestone hills marking the boundary of the Agafay Desert.
          Then, in an instant of visual drama, the horizon opens up to reveal
          the broad turquoise expanse of Lake Lalla Takerkoust. The entire
          journey takes barely 25 to 30 minutes, whether you drive your own
          rental car, request a private chauffeur through the Beldi Country Club
          concierge, or arrange a seamless pick-up with Casa Lalla&apos;s
          concierge team. It is without question the easiest, most rewarding day
          trip available from the property.
        </p>
      </section>

      {/* Section 2: Your Afternoon Itinerary at Casa Lalla Takerkoust */}
      <section className="my-16 space-y-8 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          Your Afternoon Itinerary at Casa Lalla Takerkoust
        </h2>
        <p>
          While Beldi provides the perfect pastoral setting for lazy morning
          walks among the rose beds, afternoons are meant for open water,
          refreshing lake breezes, and vibrant gastronomy. Here is how our Beldi
          guests experience the perfect afternoon down the Route du Barrage:
        </p>

        {/* Itinerary Timeline */}
        <div className="space-y-8 my-8">
          {/* Step 1: 12:30 PM */}
          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs transition-all duration-300 hover:border-casa-scarlet/35">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <span className="text-xs uppercase tracking-[0.25em] font-light text-casa-white bg-casa-scarlet px-3.5 py-1 rounded-full w-fit">
                12:30 PM • Lakeside Dining
              </span>
              <span className="text-sm font-light text-casa-black/60 italic">
                Waterfront Table &amp; Shaded Pergolas
              </span>
            </div>
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-scarlet mb-3">
              12:30 PM – Waterfront Lunch with Panoramic Lake Views
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal mb-4">
              Arrive at Casa Lalla Takerkoust and step onto the open-air wooden
              deck directly cantilevered over the water. Shaded by canvas sails
              and climbing pink bougainvillea, your table looks directly out
              over hundreds of hectares of glistening water to the majestic
              crests of Mount Toubkal and the High Atlas range.
            </p>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              Our culinary philosophy unites Mediterranean coastal vitality with
              rich Moroccan terroir. Feast on line-caught sea bass and royal sea
              bream grilled over open wood coals, tender slow-braised lamb
              tagines with honeyed figs, refreshing citrus-marinated octopus
              carpaccio, creamy burrata drizzled with local virgin olive oil,
              and colorful mezze platters. Accompanied by a crisp, chilled
              bottle of Guerrouane blanc or a bottle of Moroccan gris, lunch
              here is an unhurried ritual made for conversation and deep
              relaxation.
            </p>
          </div>

          {/* Step 2: 3:00 PM */}
          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs transition-all duration-300 hover:border-casa-scarlet/35">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <span className="text-xs uppercase tracking-[0.25em] font-light text-casa-white bg-casa-scarlet px-3.5 py-1 rounded-full w-fit">
                3:00 PM • Lake &amp; Desert Excursions
              </span>
              <span className="text-sm font-light text-casa-black/60 italic">
                Jet-Ski, Boat Cruises &amp; Agafay Quads
              </span>
            </div>
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-scarlet mb-3">
              3:00 PM – Lake &amp; Agafay Adventures
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal mb-4">
              After an indulgent meal, trade poolside lounging for exhilarating
              open-air excitement. As the afternoon warms, Casa Lalla puts the
              lake and the adjacent desert at your fingertips:
            </p>
            <ul className="space-y-3 text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal list-disc list-inside">
              <li>
                <strong className="text-casa-scarlet font-normal">
                  High-Speed Jet-Skiing:
                </strong>{" "}
                Take to the calm surface of Barrage Lalla Takerkoust on a
                premium jet-ski. Carve sweeping turns across wide turquoise bays
                with the High Atlas mountain wall reflected in your spray.
              </li>
              <li>
                <strong className="text-casa-scarlet font-normal">
                  Private Wooden Boat Cruise:
                </strong>{" "}
                For a serene escape, embark on a private pontoon or wooden boat
                ride across the lake to discover hidden coves, peaceful inlets,
                and birdlife along the wild southern shore.
              </li>
              <li>
                <strong className="text-casa-scarlet font-normal">
                  Agafay Desert Quad &amp; Buggy Safari:
                </strong>{" "}
                Because Casa Lalla directly borders the desert&apos;s edge, you
                can mount a high-performance quad bike or buggy and traverse the
                moon-like limestone ridges and dry riverbeds of Agafay,
                returning right back to the lakefront for afternoon
                refreshments.
              </li>
              <li>
                <strong className="text-casa-scarlet font-normal">
                  Waterfront Sunbeds:
                </strong>{" "}
                If relaxation is your sole agenda, retreat to our plush private
                sunbeds positioned right at the water’s edge with attentive
                cocktail and towel service.
              </li>
            </ul>
          </div>

          {/* Step 3: 5:30 PM */}
          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs transition-all duration-300 hover:border-casa-scarlet/35">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <span className="text-xs uppercase tracking-[0.25em] font-light text-casa-white bg-casa-scarlet px-3.5 py-1 rounded-full w-fit">
                5:30 PM • Sunset Ritual
              </span>
              <span className="text-sm font-light text-casa-black/60 italic">
                Signature Mixology &amp; Golden Hour Sounds
              </span>
            </div>
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-scarlet mb-3">
              5:30 PM – Golden Hour Sunset Ritual
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal mb-4">
              While city hotels begin closing their outdoor pool decks as the
              sun dips, Casa Lalla Takerkoust enters its most captivating hour.
              Between 5:30 PM and 7:00 PM, the harsh Moroccan light softens into
              a breathtaking tapestry of gold, amber, and deep rose. The calm
              surface of Lake Lalla Takerkoust transforms into a mirror,
              reflecting the glowing snow peaks of the High Atlas.
            </p>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              Our resident DJ selects gentle organic downtempo house rhythms,
              curating an effortless boho-chic beach club ambiance reminiscent
              of Mykonos and Ibiza. Gather around our artisanal wooden bar or on
              waterfront lounge sofas to savor handcrafted botanical cocktails
              infused with wild thyme, rosemary, Moroccan citrus, and
              pomegranate. As the stars begin to illuminate the African night
              sky, you can take the quick 25-minute cruise back north along the
              empty Route du Barrage, returning to Beldi Country Club refreshed,
              inspired, and deeply fulfilled.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Images Grid 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/beldi-country-club-marrakech-excursion-casa-lalla-takerkoust-sunlit-courtyard.webp"
            alt="Sunlit courtyard framed by a whitewashed arch with turquoise wrought-iron chairs, tall cacti, and flowering trees at Casa Lalla Takerkoust, a Route du Barrage day trip from Beldi Country Club"
            title="Sunlit Mediterranean Courtyard at Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Casa Lalla Takerkoust: whitewashed arches, towering cacti, and
            sunlit Mediterranean charm at the edge of the lake
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/casa-lalla-takerkoust-menu-route-du-barrage-lunch-beldi-country-club.webp"
            alt="Open wooden Casa Lalla Takerkoust restaurant menu beside wine glasses and ceramic plates in warm afternoon light, welcoming guests driving down the Route du Barrage from Beldi Country Club"
            title="Casa Lalla Takerkoust Restaurant Menu"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-[50%_80%] group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Curated flavors: from Moroccan classics to Mediterranean sharing
            plates, crafted for long afternoons by the water
          </div>
        </div>
      </div>

      {/* Section 3: Want to Stay Longer? Discover the Rural Hotel */}
      <section className="my-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          Want to Stay Longer? Discover the Casa Lalla Takerkoust Rural Hotel
        </h2>
        <p>
          For many travelers who make the afternoon drive from Beldi Country
          Club, a few hours on the lake are simply not enough. Once you
          experience the silence of the water, the crisp mountain breezes, and
          the unpolluted night skies where the Milky Way stretches overhead,
          leaving feels almost impossible.
        </p>
        <p>
          Fortunately, you do not have to leave. Positioned directly on the same
          waterfront property stands the{" "}
          <Link
            href="/rural-hotel"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors"
          >
            Casa Lalla Takerkoust Rural Hotel
          </Link>
          . Featuring an intimate collection of just nine boutique rooms and
          suites, our rural hotel was designed as an authentic bohemian oasis.
          Each room showcases whitewashed tadelakt walls, private sunlit
          balconies with direct lake panoramas, vintage Moroccan woven rugs, and
          deeply comfortable beds draped in crisp linens.
        </p>
        <p>
          An increasing number of discerning travelers are choosing to split
          their Marrakech holiday: spend two or three nights immersed in the
          refined rose gardens and boutique workshops of Beldi Country Club,
          then relocate just 25 minutes down the Route du Barrage to spend their
          final nights directly on the water at Casa Lalla Takerkoust. It is the
          definitive way to balance garden tranquility with open-horizon
          lakeside luxury.
        </p>
      </section>

      {/* Featured Images Grid 3 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/casa-lalla-takerkoust-twilight-dinner-route-du-barrage-beldi-country-club.webp"
            alt="Long wooden outdoor dining table glowing with warm lamps at twilight under whitewashed arches at Casa Lalla Takerkoust, an evening escape down the Route du Barrage from Beldi Country Club"
            title="Twilight Lakeside Dining at Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Twilight on the terrace: warm table lamps and unhurried lakeside
            dinners as the Atlas sky fades to dusk
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/romantic-evening-table-casa-lalla-takerkoust-near-beldi-country-club.webp"
            alt="Overhead view of an intimate candlelit wooden table for two with woven placemats and rattan chairs at Casa Lalla Takerkoust, a romantic dinner getaway near Beldi Country Club Marrakech"
            title="Intimate Night Dining at Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Intimate night ambiance: woven placemats, soft amber glow, and quiet
            lakeside romance under starry skies
          </div>
        </div>
      </div>

      {/* Section 4: Topical Silo Interlink */}
      <section className="my-14 bg-casa-white/80 p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs">
        <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-scarlet mb-3">
          Comparing Day Passes? Read Our Dedicated Guide
        </h3>
        <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal mb-4">
          Deciding between spending your entire day lounging at Beldi or heading
          out to the lake? Check out our in-depth side-by-side comparison:
        </p>
        <Link
          href="/blog/beldi-country-club-day-pass-vs-casa-lalla-takerkoust"
          className="inline-flex items-center gap-2 text-casa-scarlet font-medium text-lg underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors"
        >
          Beldi Country Club Day Pass vs. Casa Lalla Takerkoust: Best Marrakech
          Day Trip? &rarr;
        </Link>
      </section>

      {/* Section 5: Frequently Asked Questions */}
      <section className="my-16">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          Frequently Asked Questions (Beldi Country Club to Lake Lalla
          Takerkoust)
        </h2>
        <div className="space-y-4">
          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              How long is the drive from Beldi Country Club Marrakech to Casa
              Lalla Takerkoust?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              The drive takes approximately 25 to 30 minutes. Because Beldi
              Country Club is already positioned at Kilometre 6 on the Route du
              Barrage (R212), you are already south of the city center. You
              simply continue driving south on the exact same road without any
              turns, city traffic, or complicated navigation until you reach the
              shores of Lake Lalla Takerkoust at Casa Lalla.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              Can the Beldi Country Club concierge arrange a private transfer to
              Lake Lalla Takerkoust?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Yes, the concierge desk at Beldi Country Club can easily arrange a
              private car or reputable taxi for your transfer down the Route du
              Barrage. Alternatively, Casa Lalla Takerkoust’s dedicated guest
              relations team can coordinate a luxury private transfer to pick
              you up directly from the Beldi reception gate and return you at
              the end of the evening.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              Do we need to reserve our lakeside lunch table and water sports in
              advance?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Yes, advance reservations are strongly recommended—particularly
              for prime waterfront deck tables during peak lunch hours (12:30 PM
              to 3:00 PM) and on weekends. Motorized water sports like
              jet-skiing and guided Agafay quad/buggy safaris have limited slots
              per day to ensure personalized attention and safety, so booking
              ahead guarantees your preferred timing.
            </p>
          </div>
        </div>
      </section>

      {/* Conversion CTA Block */}
      <section className="my-16 bg-casa-scarlet rounded-3xl p-8 sm:p-12 text-casa-white shadow-md text-center font-cormorant">
        <span className="uppercase text-xs font-light tracking-[0.25em] text-casa-white/80 border border-casa-white/20 px-4 py-1.5 rounded-full inline-block mb-4 backdrop-blur-[3px] bg-casa-black/20">
          Route du Barrage Day Trip
        </span>
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-4xl text-casa-white mb-4 tracking-tight">
          Ready to Head Straight Down the Route du Barrage?
        </h2>
        <p className="text-base sm:text-lg font-light text-casa-white/90 max-w-2xl mx-auto mb-8 leading-relaxed tracking-wider">
          Elevate your stay at Beldi Country Club with an effortless 25-minute
          afternoon escape to Casa Lalla Takerkoust. Reserve your front-row
          waterfront lunch table, private jet-ski slot, or Agafay quad tour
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
            Explore Jet-Ski &amp; Quad Tours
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
            href="/blog/beldi-country-club-day-pass-vs-casa-lalla-takerkoust"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Beldi Day Pass Comparison &rarr;
          </Link>
          <Link
            href="/blog/selman-marrakech-day-trip-casa-lalla-takerkoust"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Selman Marrakech Day Trip &rarr;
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
