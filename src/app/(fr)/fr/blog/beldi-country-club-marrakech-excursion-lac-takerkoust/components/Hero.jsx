import Image from "next/image";
import Link from "next/link";
import React from "react";

const Hero = () => {
  return (
    <div
      id="hero"
      className="relative w-full h-[70vh] min-h-140 flex items-center justify-center font-cormorant"
    >
      {/* Image d'arrière-plan */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/images/beldi-country-club-marrakech-day-trip-casa-lalla-takerkoust-atlas-view.webp"
          alt="Terrasse panoramique au bord de l'eau à Casa Lalla Takerkoust face au lac et au Haut Atlas, à 25 minutes du Beldi Country Club Marrakech sur la route du Barrage"
          title="Vue Lac et Atlas depuis la Route du Barrage"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_85%]"
        />
        {/* Voile sombre en dégradé */}
        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/40 to-black/75" />
      </div>

      {/* Contenu du Hero */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 text-center text-casa-white flex flex-col items-center gap-5 mt-16 font-cormorant">
        {/* Badge Frosted Glass */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-casa-black/40 backdrop-blur-md text-xs uppercase tracking-[0.25em] font-light text-casa-white border border-casa-white/20 shadow-xs">
          Guide d&apos;Initié : Route du Barrage
        </div>
        <h1 className="font-cormorant italic font-normal text-3xl sm:text-4xl md:text-5xl lg:text-5.5xl leading-tight text-casa-white tracking-tight max-w-3.5xl">
          Séjour au Beldi Country Club Marrakech ? Votre Plus Bel Après-Midi
          Vous Attend au Bout de la Route du Barrage
        </h1>
        <p className="font-cormorant font-normal text-lg sm:text-xl md:text-2xl text-casa-white/95 max-w-2xl leading-relaxed tracking-wide">
          Une seule route panoramique relie la roseraie du Beldi aux eaux
          scintillantes du lac Lalla Takerkoust. Offrez-vous un déjeuner les
          pieds dans l&apos;eau, du jet-ski, des quads à Agafay et un coucher de
          soleil inoubliable face à l&apos;Atlas.
        </p>

        {/* Fil d'Ariane */}
        <nav
          aria-label="Fil d'Ariane"
          className="mt-2 text-xs font-light text-casa-white/70 flex items-center gap-2 tracking-widest uppercase font-cormorant"
        >
          <Link href="/fr" className="hover:text-casa-white transition-colors">
            Accueil
          </Link>
          <span>/</span>
          <Link
            href="/fr/blog"
            className="hover:text-casa-white transition-colors"
          >
            Blog
          </Link>
          <span>/</span>
          <span className="text-casa-white/90">
            Excursion Beldi Country Club au Lac Takerkoust
          </span>
        </nav>
      </div>

      {/* Indicateur de défilement */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-casa-white z-20">
        <a href="#article-content" aria-label="Défiler vers l'article">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 animate-bounce text-casa-white/80 hover:text-casa-white transition-colors"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </a>
      </div>
    </div>
  );
};

export default Hero;
