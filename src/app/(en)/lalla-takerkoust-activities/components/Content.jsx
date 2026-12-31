import Image from "next/image";
import React from "react";

const Content = () => {
  return (
    <section
      id="activities"
      className="grid grid-cols-1 gap-3 pt-32 pb-12 text-center"
    >
      <h2 className="font-canela text-[35px] leading-10.5 text-casa-black mx-8 lg:mx-56">
        A unique destination for adventure and relaxation by Lalla Takerkoust
        Lake
      </h2>
      <h3 className="mt-4 font-canela italic text-[25px] leading-6.25 text-casa-black">
        Activities around Casa Lalla Takerkoust
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr_1fr] gap-8 px-3 lg:px-14 10 mt-8">
        <div className="w-full flex flex-col justify-start items-start gap-24">
          <Image
            src="/images/quad-tour-agafay-desert-marrakech.webp"
            alt="Premium quad bike tour in the Agafay Desert near our luxury Ibiza-style day club in Marrakech"
            title="Premium Agafay Desert Quad Tour & Luxury Day Club"
            width={500}
            height={500}
            className="object-cover w-full h-full aspect-3/4"
          />
          <Image
            src="/images/adrenaline-quad-biking-marrakech-desert.webp"
            alt="Thrilling adrenaline quad biking adventure in the Marrakech desert, followed by a VIP Mykonos-style lakeside retreat"
            title="Adrenaline Quad Biking Adventure & VIP Luxury Retreat"
            width={500}
            height={500}
            className="object-cover w-full h-full aspect-3/4"
          />
        </div>
        <div className="w-full flex flex-col justify-start items-center text-left gap-10">
          <p className="text-[15px] leading-[25.5px] font-light text-casa-black">
            Discover a world of adventure and tranquility at{" "}
            <strong>Casa Lalla Takerkoust</strong>. Surrounded by the
            breathtaking lake, the <strong>Agafay Desert</strong>, and the
            majestic <strong>High Atlas Mountains</strong>, our range of
            activities offers something for every kind of traveler from
            thrill-seekers to nature lovers.
          </p>
          <div className="text-[15px] leading-[25.5px] font-light text-casa-black">
            <ul className="list-disc list-inside mt-5 pl-8 space-y-3">
              <li>
                <strong>Transportation:</strong> Lalla Takerkoust is easily
                accessible by car or taxi from Marrakech (about 35–40 minutes
                via Route d&apos;Amizmiz). Whether you&apos;re planning a day
                trip or a weekend escape, reaching Casa Lalla Takerkoust is
                simple and convenient.
              </li>
              <li>
                <strong>Quad / Buggy Tour:</strong> Satisfy your need for speed
                with an exhilarating quad or buggy tour around Lalla Takerkoust.
                Take in the breathtaking views as experienced local guides lead
                you off the beaten path through the foothills of the High Atlas
                Mountains.
              </li>
              <li>
                <strong>Jet Ski:</strong> Get your heart racing with a jet ski
                adventure across the scenic Lalla Takerkoust Lake. Glide over
                the water and enjoy the backdrop of the snow-capped Atlas
                Mountains.
              </li>

              <li>
                <strong>Nature Walk / Hike:</strong> Reconnect with nature on a
                guided walk or hike around Lalla Takerkoust. Discover the
                diverse flora and fauna of this unique landscape, choose between
                a leisurely stroll or a more challenging mountain trail, and
                enjoy a tranquil escape from the bustle of Marrakech — ideal
                for birdwatchers and photographers.
              </li>

              <li>
                <strong>Horseback Riding:</strong> Experience the magic of
                horseback riding around Lalla Takerkoust Lake. Journey along
                peaceful lakeside paths and into the foothills of the Atlas
                Mountains and Agafay&apos;s stone desert.
              </li>

              <li>
                <strong>Agafay Desert:</strong> Just 5 to 10 minutes away from
                Lalla Takerkoust lies the Agafay Desert, one of Morocco&apos;s
                most scenic adventure destinations. Explore the rocky hills by
                quad, buggy, or camel.
              </li>

              <li>
                <strong>Bike Tour:</strong> Explore Lalla Takerkoust on a bike
                tour through the Agafay Desert trails leading down to the lake
                and the High Atlas foothills.
              </li>
            </ul>
          </div>
          <p className="text-[15px] leading-[25.5px] font-light text-casa-black">
            Whether you seek adventure, relaxation, or discovery, Casa Lalla
            Takerkoust invites you to explore Morocco’s natural beauty through
            unforgettable experiences right at our doorstep.
          </p>
        </div>
        <div className="w-full flex flex-col justify-start items-start gap-24">
          <Image
            src="/images/quad-bike-tour-agafay-desert-adventure.webp"
            alt="Action-packed quad bike tour adventure in the Agafay Desert offering a luxury excursion near Lake Takerkoust"
            title="Action-Packed Agafay Desert Quad Bike Adventure"
            width={500}
            height={500}
            className="object-cover w-full h-full aspect-3/4"
          />
          <Image
            src="/images/luxury-tour-experience-casa-lalla-takerkoust.webp"
            alt="Exclusive luxury tour experience at Casa Lalla Takerkoust combining Agafay Desert adventures with chic Ibiza vibes"
            title="Exclusive Luxury Tour Experience at Casa Lalla Takerkoust"
            width={500}
            height={500}
            className="object-cover w-full  h-full aspect-3/4"
          />
        </div>
      </div>
    </section>
  );
};

export default Content;
