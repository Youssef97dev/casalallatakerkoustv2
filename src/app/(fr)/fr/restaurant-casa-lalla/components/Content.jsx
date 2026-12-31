import React from "react";
import Link from "next/link";

const Content = () => {
  return (
    <section
      id="our-philosophy"
      className="w-full flex flex-col justify-center items-center gap-4 py-20 lg:py-28 px-5 lg:px-80 text-center"
    >
      <h2 className="font-canela text-[36px] leading-10.5 text-casa-black">
        Casa Lalla Takerkoust : Gastronomie Marocaine &amp; Méditerranéenne au
        Bord du Lac
      </h2>

      <p className="text-[15px] leading-[25.5px] font-light text-casa-black mt-6 px-0 lg:px-14 text-justify">
        Installé face aux eaux du{" "}
        <strong className="font-medium text-casa-scarlet">
          Barrage Lalla Takerkoust
        </strong>{" "}
        sur la Route d&apos;Amizmiz, à 35–40 minutes au sud de Marrakech,{" "}
        <strong className="font-medium">Casa Lalla Takerkoust</strong> vous
        invite à savourer une cuisine marocaine authentique et des saveurs
        méditerranéennes fraîches face aux sommets du Haut Atlas.
      </p>

      <h2 className="font-lora text-[18px] leading-[32.5px] text-casa-black italic mt-4">
        Une Table de Saison Face au Lac Lalla Takerkoust
      </h2>
      <p className="text-[15px] leading-[25.5px] font-light text-casa-black px-0 lg:px-14 text-justify">
        Nos chefs privilégient des produits frais et locaux pour revisiter les
        grands classiques du terroir marocain et de la côte méditerranéenne :
        couscous parfumé au safran, pastilla croustillante au poulet, tajines
        mijotés, salades de saison et poissons grillés du jour. Une parenthèse
        culinaire paisible loin de l&apos;agitation citadine.
      </p>

      <h2 className="font-lora text-[18px] leading-[32.5px] text-casa-black italic mt-4">
        Terrasse Panoramique &amp; Salle de Restaurant Intérieure
      </h2>
      <p className="text-[15px] leading-[25.5px] font-light text-casa-black px-0 lg:px-14 text-justify">
        Profitez d&apos;un déjeuner ensoleillé sur notre grande terrasse au bord
        du lac, à deux pas du{" "}
        <strong className="font-medium">désert d&apos;Agafay</strong>, ou
        installez-vous dans notre salle intérieure élégante lors des journées
        plus fraîches. Le restaurant est ouvert tous les jours de 13h00 à 17h00,
        avec accueil day pass piscine dès 11h00 et dîners en soirée sur demande.
      </p>

      <h2 className="font-lora text-[18px] leading-[32.5px] text-casa-black italic mt-4">
        Bar Lounge, Vins &amp; Cocktails au Coucher du Soleil
      </h2>
      <p className="text-[15px] leading-[25.5px] font-light text-casa-black px-0 lg:px-14 text-justify">
        Prolongez le plaisir en famille, entre amis ou entre collègues autour de
        notre carte de vins marocains et internationaux, de bières fraîches, de
        cocktails maison et de boissons sans alcool face aux couleurs dorées de
        l&apos;Atlas.
      </p>

      <div className="mt-6 flex flex-wrap justify-center items-center gap-4">
        <Link
          href="/fr/reservation/"
          className="tracking-[0.2em] text-[11px] font-medium uppercase py-2.5 px-6 transition-all duration-300 ease-in-out border-2 border-casa-scarlet bg-casa-scarlet text-casa-background hover:bg-transparent hover:text-casa-scarlet rounded-full"
        >
          Réserver une table
        </Link>
        <Link
          href="/fr/menu/"
          className="tracking-[0.2em] text-[11px] font-medium uppercase py-2.5 px-6 transition-all duration-300 ease-in-out border-2 border-casa-scarlet text-casa-scarlet hover:bg-casa-scarlet hover:text-casa-background rounded-full"
        >
          Voir la carte
        </Link>
      </div>
    </section>
  );
};

export default Content;
