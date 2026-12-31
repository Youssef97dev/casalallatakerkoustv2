import Image from "next/image";
import Link from "next/link";
import React from "react";

const Content = () => {
  return (
    <section
      id="events"
      className="grid grid-cols-1 gap-3 pt-28 pb-10 text-center"
    >
      <h2 className="font-lora text-[28px] italic leading-10 text-casa-black mx-8 lg:mx-56">
        Un Lieu d&apos;Exception au Bord du Lac pour vos Réceptions près de
        Marrakech
      </h2>
      <p className="mt-2 font-lora italic text-[18px] leading-7 text-casa-black/85">
        Mariages, Anniversaires, Séminaires &amp; Privatisations Face au Haut
        Atlas
      </p>
      <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr_1fr] gap-8 px-3 lg:px-14 mt-8">
        <div className="w-full flex flex-col justify-start items-start gap-24">
          <Image
            src="/images/casa-lalla-takerkoust-lake-view-terrace.webp"
            alt="Terrasse panoramique face au lac à Casa Lalla Takerkoust près de Marrakech"
            title="Terrasse Panoramique de Casa Lalla Takerkoust"
            loading="lazy"
            width={500}
            height={500}
            className="object-cover w-full h-125"
          />
          <Image
            src="/images/agafay-desert-marrakech-restaurants.webp"
            alt="Table de réception en plein air face au lac Lalla Takerkoust près du désert d'Agafay"
            title="Réception Privée près du Désert d'Agafay"
            loading="lazy"
            width={500}
            height={500}
            className="object-cover w-full h-125"
          />
          <Image
            src="/images/ibiza-mykonos-style-restaurants.webp"
            alt="Cadre bohème chic en plein air pour événements privés à Casa Lalla Takerkoust"
            title="Lieu de Réception Bohème au Bord du Lac"
            loading="lazy"
            width={500}
            height={500}
            className="object-cover w-full h-125"
          />
        </div>
        <div className="w-full flex flex-col justify-start items-center text-left gap-8">
          <p className="text-[15px] leading-[25.5px] font-light text-casa-black">
            Situé sur les rives paisibles du{" "}
            <strong className="font-medium">Barrage Lalla Takerkoust</strong>{" "}
            sur la Route d&apos;Amizmiz — à 35–40 minutes au sud de Marrakech et
            à 10 minutes du désert d&apos;Agafay —{" "}
            <strong className="font-medium">Casa Lalla Takerkoust</strong> offre
            un cadre naturel privilégié pour vos mariages, célébrations privées
            et séminaires d&apos;entreprise.
          </p>
          <p className="text-[15px] leading-[25.5px] font-light text-casa-black">
            Notre équipe événementielle et culinaire conçoit chaque réception
            sur mesure : menus marocains et méditerranéens personnalisés,
            scénographie bohème élégante, mise en lumière et cocktails au
            coucher du soleil face aux sommets de l&apos;Atlas.
          </p>

          <h2 className="font-lora italic text-[24px] leading-7 text-casa-black">
            Trois Espaces Complémentaires pour Chaque Occasion
          </h2>
          <div className="text-[15px] leading-[25.5px] font-light text-casa-black">
            <p>
              Selon la saison et le nombre de convives, réservez un espace dédié
              ou privatisez l&apos;ensemble du domaine :
            </p>
            <ul className="list-disc list-inside mt-5 pl-6 space-y-3">
              <li>
                <strong>Le Restaurant Intérieur Raffiné :</strong> Une salle
                intérieure élégante et abritée, idéale pour les dîners
                intimistes, les réceptions d&apos;hiver et les réunions
                d&apos;entreprise.
              </li>
              <li>
                <strong>Le Restaurant au Bord du Lac :</strong> Un espace
                convivial et lumineux parfaitement adapté aux déjeuners de
                groupe, dîners de bienvenue et fêtes familiales.
              </li>
              <li>
                <strong>La Terrasse Panoramique :</strong> Une vue dégagée sur
                le lac Lalla Takerkoust et le Haut Atlas, pensée pour vos
                cérémonies, cocktails au coucher du soleil et réceptions sous
                les étoiles.
              </li>
            </ul>
          </div>

          <h2 className="font-lora italic text-[24px] leading-7 text-casa-black">
            Hébergement sur Place &amp; Activités de Groupe
          </h2>
          <p className="text-[15px] leading-[25.5px] font-light text-casa-black">
            Prolongez l&apos;expérience grâce aux 9 chambres rétro-bohèmes de{" "}
            <Link
              href="/fr/rural-hotel/"
              className="text-casa-scarlet underline underline-offset-4"
            >
              l&apos;Hôtel Rural Casa Lalla
            </Link>{" "}
            à quelques pas du lieu de réception, et enrichissez votre programme
            avec des excursions en quad ou buggy vers Agafay, du jet-ski sur le
            lac ou une journée détente au bord de la piscine.
          </p>

          <h2 className="font-lora text-[24px] leading-[32.5px] text-casa-black text-center italic">
            Organisez Votre Mariage ou Événement Privé
          </h2>
          <p className="text-[15px] leading-[25.5px] font-light text-casa-black">
            Transmettez-nous votre date souhaitée, le nombre estimé
            d&apos;invités et le format envisagé via notre formulaire en ligne.
            Notre équipe vous répond sous 48 heures avec une proposition
            personnalisée et transparente.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-4 pt-2">
            <Link
              href="/fr/reservation/"
              className="tracking-[0.2em] text-[11px] font-medium uppercase py-2.5 px-6 transition-all duration-300 ease-in-out border-2 border-casa-scarlet bg-casa-scarlet text-casa-background hover:bg-transparent hover:text-casa-scarlet rounded-full"
            >
              Demander un devis
            </Link>
            <Link
              href="/fr/contact/"
              className="tracking-[0.2em] text-[11px] font-medium uppercase py-2.5 px-6 transition-all duration-300 ease-in-out border-2 border-casa-scarlet text-casa-scarlet hover:bg-casa-scarlet hover:text-casa-background rounded-full"
            >
              Contacter l&apos;équipe
            </Link>
          </div>
        </div>
        <div className="w-full flex flex-col justify-start items-start gap-24">
          <Image
            src="/images/boho-chic-interior-design-marrakech-lake.webp"
            alt="Décoration intérieure bohème chic du lieu de réception Casa Lalla Takerkoust"
            title="Décoration Intérieure Bohème à Casa Lalla"
            loading="lazy"
            width={500}
            height={500}
            className="object-cover w-full h-125"
          />
          <Image
            src="/images/high-atlas-mountains-snow-peaks-marrakech.webp"
            alt="Vue panoramique sur les sommets enneigés du Haut Atlas depuis Casa Lalla Takerkoust"
            title="Vue sur les Montagnes du Haut Atlas depuis Casa Lalla"
            loading="lazy"
            width={500}
            height={500}
            className="object-cover w-full h-125"
          />
          <Image
            src="/images/meilleur-restaurant-ibiza.webp"
            alt="Ambiance lounge au coucher du soleil pour réceptions privées au lac Lalla Takerkoust"
            title="Ambiance Sunset Lounge pour Événements Privés"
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
