import Image from "next/image";
import Link from "next/link";
import React from "react";

const Content = () => {
  return (
    <section
      id="events"
      className="grid grid-cols-1 gap-3 pt-28 pb-10 text-center"
    >
      <h2 className="font-canela text-[35px] leading-10.5 text-casa-black mx-8 lg:mx-56">
        An Exceptional Lakeside Venue for Celebrations Near Marrakech
      </h2>
      <p className="mt-2 font-canela italic text-[22px] leading-7 text-casa-black/85">
        Destination Weddings, Milestone Dinners &amp; Corporate Retreats Facing
        the High Atlas
      </p>
      <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr_1fr] gap-8 px-3 lg:px-14 mt-8">
        <div className="w-full flex flex-col justify-start items-start gap-24">
          <Image
            src="/images/casa-lalla-takerkoust-lake-view-terrace.webp"
            alt="Panoramic lakeside dining terrace at Casa Lalla Takerkoust near Marrakech"
            title="Casa Lalla Takerkoust Panoramic Lake Terrace"
            loading="lazy"
            width={500}
            height={500}
            className="object-cover w-full h-125"
          />
          <Image
            src="/images/agafay-desert-marrakech-restaurants.webp"
            alt="Outdoor private dining table setup overlooking Lake Lalla Takerkoust near the Agafay Desert"
            title="Private Event Dining Near the Agafay Desert"
            loading="lazy"
            width={500}
            height={500}
            className="object-cover w-full h-125"
          />
          <Image
            src="/images/ibiza-mykonos-style-restaurants.webp"
            alt="Bohemian chic outdoor reception setting at Casa Lalla Takerkoust"
            title="Bohemian Lakeside Reception Venue"
            loading="lazy"
            width={500}
            height={500}
            className="object-cover w-full h-125"
          />
        </div>
        <div className="w-full flex flex-col justify-start items-center text-left gap-8">
          <p className="text-[15px] leading-[25.5px] font-light text-casa-black">
            Located on the tranquil shores of{" "}
            <strong className="font-medium">Barrage Lalla Takerkoust</strong>{" "}
            along the Route d&apos;Amizmiz — 35 to 40 minutes south of Marrakech
            and 10 minutes from the Agafay Desert —{" "}
            <strong className="font-medium">Casa Lalla Takerkoust</strong>{" "}
            provides a serene waterfront setting for destination weddings,
            private celebrations, and corporate gatherings.
          </p>
          <p className="text-[15px] leading-[25.5px] font-light text-casa-black">
            Our dedicated hospitality and culinary team tailors every detail of
            your event, from multi-course Moroccan and Mediterranean banquets to
            bohemian styling, ambient lighting, and sunset cocktail receptions
            overlooking the water and the High Atlas peaks.
          </p>

          <h2 className="font-canela italic text-[25px] leading-7 text-casa-black">
            Three Distinct Spaces for Every Occasion
          </h2>
          <div className="text-[15px] leading-[25.5px] font-light text-casa-black">
            <p>
              Depending on the season and your guest list, you can reserve a
              dedicated area or privatize the full estate:
            </p>
            <ul className="list-disc list-inside mt-5 pl-6 space-y-3">
              <li>
                <strong>The Refined Indoor Restaurant:</strong> An elegant,
                sheltered interior dining room well suited for intimate dinners,
                winter receptions, and executive meetings.
              </li>
              <li>
                <strong>The Lakeside Restaurant:</strong> A warm, open-air
                waterfront dining space tailored for group lunches, welcome
                dinners, and family celebrations.
              </li>
              <li>
                <strong>The Panoramic Terrace:</strong> Open-sky seating facing
                Lake Lalla Takerkoust and the Atlas Mountains — designed for
                golden-hour cocktails, ceremonies, and evening receptions.
              </li>
            </ul>
          </div>

          <h2 className="font-canela italic text-[25px] leading-7 text-casa-black">
            On-Site Boutique Rooms &amp; Group Activities
          </h2>
          <p className="text-[15px] leading-[25.5px] font-light text-casa-black">
            Turn your event into a complete lakeside retreat. Key guests or the
            wedding party can stay steps away in the 9 retro-bohemian rooms of{" "}
            <Link
              href="/rural-hotel/"
              className="text-casa-scarlet underline underline-offset-4"
            >
              Casa Lalla Hotel Rural
            </Link>
            , while daytime itineraries can include guided Agafay quad or buggy
            excursions, jet skiing on the lake, or poolside relaxation.
          </p>

          <h2 className="font-canela text-[25px] leading-[32.5px] text-casa-black text-center italic">
            Plan Your Wedding or Private Event
          </h2>
          <p className="text-[15px] leading-[25.5px] font-light text-casa-black">
            Share your preferred date, estimated guest count, and event timing
            through our reservation form or contact our concierge directly. Our
            events team replies within 48 hours with space layouts, menu
            options, and transparent pricing.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-4 pt-2">
            <Link
              href="/booking/"
              className="tracking-[0.2em] text-[11px] font-medium uppercase py-2.5 px-6 transition-all duration-300 ease-in-out border-2 border-casa-scarlet bg-casa-scarlet text-casa-background hover:bg-transparent hover:text-casa-scarlet rounded-full"
            >
              Inquire Online
            </Link>
            <Link
              href="/contact/"
              className="tracking-[0.2em] text-[11px] font-medium uppercase py-2.5 px-6 transition-all duration-300 ease-in-out border-2 border-casa-scarlet text-casa-scarlet hover:bg-casa-scarlet hover:text-casa-background rounded-full"
            >
              Contact Events Team
            </Link>
          </div>
        </div>
        <div className="w-full flex flex-col justify-start items-start gap-24">
          <Image
            src="/images/boho-chic-interior-design-marrakech-lake.webp"
            alt="Bohemian interior dining design at Casa Lalla Takerkoust lakeside venue"
            title="Bohemian Interior Design at Casa Lalla Takerkoust"
            loading="lazy"
            width={500}
            height={500}
            className="object-cover w-full h-125"
          />
          <Image
            src="/images/high-atlas-mountains-snow-peaks-marrakech.webp"
            alt="Panoramic view of the snow-capped High Atlas Mountains from Casa Lalla Takerkoust"
            title="High Atlas Mountain Views from Casa Lalla"
            loading="lazy"
            width={500}
            height={500}
            className="object-cover w-full h-125"
          />
          <Image
            src="/images/meilleur-restaurant-ibiza.webp"
            alt="Outdoor sunset lounge atmosphere for private celebrations at Lake Lalla Takerkoust"
            title="Sunset Lounge Atmosphere for Private Events"
            loading="lazy"
            width={500}
            height={500}
            className="object-cover w-full h-125"
          />
        </div>
      </div>
    </section>
  );
};

export default Content;
