import Image from "next/image";

const Hero = () => {
  return (
    <div id="hero" className="relative w-full h-screen">
      <div className="w-full h-full hidden lg:block">
        <Image
          src="/images/high-atlas-mountains-quad-marrakech.webp"
          alt="Scenic quad biking experience facing the High Atlas Mountains near our luxury Ibiza-style desert retreat"
          title="High Atlas Mountains Quad Adventure & Luxury Day Club Experience"
          width={1500}
          height={1500}
          priority
          className={`w-full h-full object-cover object-bottom`}
        />
      </div>
      <div className="w-full h-full block lg:hidden">
        <Image
          src="/images/adrenaline-buggy-tour-marrakech-agafay-desert.webp"
          alt="Adrenaline-fueled buggy tour through the Agafay Desert, a premium excursion near our Mykonos-inspired oasis"
          title="Adrenaline Buggy Tour in Agafay Desert – Luxury Off-Road Adventure"
          width={1500}
          height={1500}
          className={`w-full h-full object-cover`}
        />
      </div>
      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-[85%] bg-linear-to-b from-black/70 to-transparent"></div>

      <div className="absolute inset-0 w-full flex justify-center text-center items-center font-canela text-white text-[38px] leading-10 lg:text-[40px] lg:leading-15 px-4 lg:px-0">
        <h1>Outdoor Activities at Lake Lalla Takerkoust &amp; Agafay</h1>
      </div>

      <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 text-white z-40">
        <a href="#activities">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 animate-bounce"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 15l7 7 7-7"
            />
          </svg>
        </a>
      </div>
    </div>
  );
};

export default Hero;
