import React from "react";
import Link from "next/link";

const Content = () => {
  return (
    <section
      id="our-philosophy"
      className="w-full flex flex-col justify-center items-center gap-4 py-20 lg:py-28 px-5 lg:px-80 text-center"
    >
      <h2 className="font-canela text-[35px] leading-10.5 text-casa-black">
        Casa Lalla Takerkoust: Lakefront Moroccan &amp; Mediterranean Dining
      </h2>

      <p className="text-[15px] leading-[25.5px] font-light text-casa-black mt-6 px-0 lg:px-14 text-justify">
        Set directly along the shores of{" "}
        <strong className="font-medium text-casa-scarlet">
          Barrage Lalla Takerkoust
        </strong>{" "}
        on the Route d&apos;Amizmiz, 35 to 40 minutes south of Marrakech,{" "}
        <strong className="font-medium">Casa Lalla Takerkoust</strong> brings
        together traditional Moroccan recipes and fresh Mediterranean flavors
        against the dramatic backdrop of the High Atlas Mountains.
      </p>

      <h2 className="font-canela text-[25px] leading-[32.5px] text-casa-black italic mt-4">
        Seasonal Cuisine Overlooking Lake Lalla Takerkoust
      </h2>
      <p className="text-[15px] leading-[25.5px] font-light text-casa-black px-0 lg:px-14 text-justify">
        Our kitchen works with fresh, locally sourced produce to prepare
        elevated Moroccan classics and coastal Mediterranean plates: fragrant
        saffron-infused couscous, artisanal chicken pastilla, slow-cooked
        tagines, crisp seasonal salads, and grilled seafood. Every dish is
        crafted for an unhurried lakeside lunch away from the bustle of the
        city.
      </p>

      <h2 className="font-canela text-[25px] leading-[32.5px] text-casa-black italic mt-4">
        Panoramic Lake Terrace &amp; Refined Indoor Dining Room
      </h2>
      <p className="text-[15px] leading-[25.5px] font-light text-casa-black px-0 lg:px-14 text-justify">
        Enjoy sunlit dining on our expansive waterfront terrace overlooking the
        shimmering reservoir and the neighboring{" "}
        <strong className="font-medium">Agafay Desert</strong> foothills, or
        settle into our refined indoor dining room on cooler afternoons. Open
        daily from 1:00 PM to 5:00 PM for lunch, with morning poolside day-pass
        arrivals from 11:00 AM and evening dinners arranged on request.
      </p>

      <h2 className="font-canela text-[25px] leading-[32.5px] text-casa-black italic mt-4">
        Licensed Lounge Bar &amp; Sunset Cocktails
      </h2>
      <p className="text-[15px] leading-[25.5px] font-light text-casa-black px-0 lg:px-14 text-justify">
        Unwind with friends, family, or colleagues at our open-air lounge bar.
        Pair your meal with curated Moroccan and international wines, chilled
        beer, handcrafted sunset cocktails, or fresh mocktails as golden hour
        settles over the lake.
      </p>

      <div className="mt-6 flex flex-wrap justify-center items-center gap-4">
        <Link
          href="/booking/"
          className="tracking-[0.2em] text-[11px] font-medium uppercase py-2.5 px-6 transition-all duration-300 ease-in-out border-2 border-casa-scarlet bg-casa-scarlet text-casa-background hover:bg-transparent hover:text-casa-scarlet rounded-full"
        >
          Book a Table
        </Link>
        <Link
          href="/menu/"
          className="tracking-[0.2em] text-[11px] font-medium uppercase py-2.5 px-6 transition-all duration-300 ease-in-out border-2 border-casa-scarlet text-casa-scarlet hover:bg-casa-scarlet hover:text-casa-background rounded-full"
        >
          View Menu
        </Link>
      </div>
    </section>
  );
};

export default Content;
