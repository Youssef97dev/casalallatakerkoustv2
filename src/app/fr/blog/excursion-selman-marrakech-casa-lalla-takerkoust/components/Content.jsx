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
      {/* En-tête de l'article & Chapeau éditorial */}
      <header className="text-center mb-16">
        <span className="text-casa-scarlet uppercase tracking-[0.25em] text-xs sm:text-sm font-light block mb-3">
          Excursions &amp; Day Trips d&apos;Exception
        </span>
        <h1 className="font-cormorant italic font-normal text-3xl sm:text-4xl md:text-5xl text-casa-black leading-snug tracking-tight">
          Du Palais au Lac : L&apos;Excursion Incontournable depuis le Selman
          Marrakech
        </h1>
        <div className="w-12 h-px bg-casa-scarlet mx-auto mt-6 mb-4" />
        <p className="text-xs sm:text-sm text-casa-black/60 uppercase tracking-[0.2em] font-light">
          Édition Casa Lalla Takerkoust • 8 min de lecture
        </p>
      </header>

      {/* Introduction & Le Pivot Géographique */}
      <div className="mb-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <p>
          Parmi les adresses d&apos;exception qui incarnent la quintessence de
          l&apos;hospitalité marocaine, le{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Selman Marrakech
          </strong>{" "}
          s&apos;impose comme un chef-d&apos;œuvre absolu. Imaginé par
          l&apos;illustre architecte Jacques Garcia, ce palace déploie un luxe
          arabo-andalou magistral : un majestueux bassin central de 80 mètres
          bordé de palmiers, des zelliges ciselés avec une minutie royale, et
          ses célèbres écuries abritant de sublimes pur-sang arabes de renommée
          mondiale. Pour les voyageurs esthètes en quête de calme absolu et de
          raffinement aristocratique, séjourner au Selman est un enchantement
          rare.
        </p>
        <p>
          Cependant, après quelques journées vécues dans la sérénité feutrée des
          jardins du palace, le désir d&apos;évasion, d&apos;air pur et de
          grands espaces naturels se fait naturellement sentir. Dans
          l&apos;imaginaire collectif, quitter le confort d&apos;un hôtel 5
          étoiles à Marrakech pour une excursion à la journée rime souvent avec
          contraintes logistiques : dédales de circulation urbaine, traversée
          encombrée du centre-ville ou longues heures de pistes sinueuses dans
          le Haut Atlas.
        </p>
        <p>
          C&apos;est ici que se dévoile un privilège géographique exceptionnel,
          réservé aux hôtes du Selman :{" "}
          <strong className="text-casa-scarlet italic font-normal">
            vous n&apos;avez même pas besoin de changer de route.
          </strong>{" "}
          Le Selman Marrakech est érigé au Kilomètre 5 de la légendaire{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Route d&apos;Amizmiz (R212)
          </strong>
          . Cet axe direct et dégagé mène tout droit vers le sud, traversant la
          campagne marrakchie pour atteindre les rives étincelantes du{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Lac Lalla Takerkoust
          </strong>
          . Là, directement au contact de l&apos;eau turquoise, vous attend{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Casa Lalla Takerkoust
          </strong>
          , l&apos;institution bohème-chic incontournable alliant restaurant
          gastronomique les pieds dans l&apos;eau, day pass piscine et loisirs
          nautiques.
        </p>
      </div>

      {/* Grille d'images 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs">
          <Image
            src="/images/casa-lalla-takerkoust-architecture-amizmiz-road-selman.webp"
            alt="Architecture en bois naturel et blanc à Casa Lalla Takerkoust, une escapade nature facile au bout de la route du Selman Marrakech"
            title="Architecture et Évasion Nature"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/40 backdrop-blur-xs p-4 text-casa-white text-base font-light italic tracking-wide">
            Casa Lalla Takerkoust : déjeuner raffiné au fil de l&apos;eau à
            seulement 35 minutes de route du Selman Marrakech
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs">
          <Image
            src="/images/sunny-terrace-restaurant-route-amizmiz-selman-marrakech.webp"
            alt="Terrasse ensoleillée de Casa Lalla Takerkoust, accessible directement par la route d'Amizmiz depuis le Selman Marrakech"
            title="Terrasse Ensoleillée sur la Route d'Amizmiz"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-[50%_80%]"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/40 backdrop-blur-xs p-4 text-casa-white text-base font-light italic tracking-wide">
            L&apos;heure dorée face au lac avant de regagner la quiétude du
            Selman Marrakech en soirée
          </div>
        </div>
      </div>

      {/* Encadré d'interconnexion thématique */}
      <aside className="my-10 bg-casa-white/90 border-l-4 border-casa-scarlet p-6 rounded-r-2xl shadow-2xs font-cormorant space-y-3">
        <span className="text-xs uppercase tracking-[0.25em] text-casa-scarlet font-normal block">
          Complétez Vos Excursions au Sud de Marrakech
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div>
            <h4 className="font-cormorant italic font-normal text-lg sm:text-xl text-casa-black">
              <Link
                href="/fr/blog/camp-de-luxe-agafay-kasbah-dif-lac-takerkoust"
                className="hover:text-casa-scarlet transition-colors underline decoration-casa-scarlet/30 underline-offset-4"
              >
                Camp de Luxe Agafay &amp; Lac Takerkoust : L&apos;Itinéraire
                Idéal &rarr;
              </Link>
            </h4>
            <p className="text-sm text-casa-black/70 mt-1 font-light">
              Découvrez comment associer l&apos;immensité minérale du désert
              d&apos;Agafay à une escale gourmande au bord du lac.
            </p>
          </div>
          <div>
            <h4 className="font-cormorant italic font-normal text-lg sm:text-xl text-casa-black">
              <Link
                href="/fr/blog/camp-de-luxe-agafay-vs-hotel-rural-casa-lalla-takerkoust"
                className="hover:text-casa-scarlet transition-colors underline decoration-casa-scarlet/30 underline-offset-4"
              >
                Camp de Luxe Agafay ou Hôtel Rural Casa Lalla : Où Dormir ?
                &rarr;
              </Link>
            </h4>
            <p className="text-sm text-casa-black/70 mt-1 font-light">
              Comparez les nuits sous la toile dans le désert et le confort
              acoustique d&apos;un hôtel rural intimiste.
            </p>
          </div>
        </div>
      </aside>

      {/* Section 1 : L'Axe Route d'Amizmiz */}
      <section className="my-14 space-y-6">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black tracking-tight">
          L&apos;Axe Route d&apos;Amizmiz : La Voie Directe vers l&apos;Évasion
        </h2>
        <p className="text-lg sm:text-xl font-normal leading-relaxed text-casa-black/85">
          Pour les voyageurs séjournant au Selman Marrakech, la simplicité du
          trajet constitue le comble du confort. Tandis que les résidents de
          l&apos;Hivernage ou de la Palmeraie doivent d&apos;abord affronter une
          demi-heure de ronds-points et d&apos;embouteillages urbains, les hôtes
          du Selman bénéficient d&apos;une rampe de lancement immédiate.
        </p>
        <p className="text-lg sm:text-xl font-normal leading-relaxed text-casa-black/85">
          Dès la sortie des imposantes grilles en fer forgé du palace, votre
          chauffeur s&apos;engage directement vers le sud sur la R212. Le ruban
          d&apos;asphalte, large et parfaitement entretenu, vous extrait en
          quelques instants des dernières résidences périphériques. Très vite,
          les oliveraies séculaires et les rangées d&apos;eucalyptus argentés
          défilent sous une lumière éclatante.
        </p>
        <p className="text-lg sm:text-xl font-normal leading-relaxed text-casa-black/85">
          À mesure que vous avancez, la silhouette colossale du massif du
          Toubkal et des sommets du Haut Atlas se précise avec une netteté
          saisissante. Après seulement 32 kilomètres et environ 35 minutes
          d&apos;une route panoramique et apaisante, l&apos;horizon s&apos;ouvre
          soudain sur les hauteurs du Barrage Lalla Takerkoust : l&apos;étendue
          bleu saphir du lac se dévoile dans toute sa splendeur. Vous êtes
          arrivés aux portes de Casa Lalla Takerkoust.
        </p>
      </section>

      {/* Section 2 : Le Contraste Parfait */}
      <section className="my-14 space-y-6">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black tracking-tight">
          Le Contraste Parfait : Élégance Palatiale et Énergie au Bord de
          l&apos;Eau
        </h2>
        <p className="text-lg sm:text-xl font-normal leading-relaxed text-casa-black/85">
          L&apos;intérêt majeur d&apos;une escapade à la journée depuis le
          Selman Marrakech ne réside pas dans une quelconque rivalité, mais dans
          l&apos;harmonieuse complémentarité de deux univers d&apos;exception.
        </p>
        <p className="text-lg sm:text-xl font-normal leading-relaxed text-casa-black/85">
          Le Selman Marrakech incarne une élégance palatiale silencieuse et
          contemplative. Tout y est ordre, symétrie et majesté. On s&apos;y
          prélasse au bord d&apos;un bassin grandiose, on y savoure des rituels
          de bien-être feutrés et l&apos;on admire la grâce des étalons dans un
          calme souverain.
        </p>
        <p className="text-lg sm:text-xl font-normal leading-relaxed text-casa-black/85">
          À Casa Lalla Takerkoust, ce décor princier cède la place à une énergie
          vivifiante, solaire et résolument bohème. La brise du lac apporte une
          fraîcheur immédiate, mêlée aux effluves d&apos;herbes aromatiques et
          de grillades marines. L&apos;ambiance y est détendue et festive : des
          rythmes deep-house élégants accompagnent le clapotis de l&apos;eau,
          tandis que l&apos;on partage des mets méditerranéens et marocains sous
          les voiles d&apos;ombrage, les yeux rivés sur les montagnes
          environnantes.
        </p>

        {/* Tableau Comparatif Tailwind */}
        <div className="my-10 overflow-x-auto rounded-2xl border border-casa-scarlet/20 bg-casa-white/95 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-casa-scarlet text-casa-white">
                <th className="p-4 sm:p-5 text-sm sm:text-base font-normal uppercase tracking-widest border-b border-casa-scarlet/30">
                  Critère d&apos;Expérience
                </th>
                <th className="p-4 sm:p-5 text-sm sm:text-base font-normal uppercase tracking-widest border-b border-casa-scarlet/30">
                  Selman Marrakech (Le Faste Palatial Urbain)
                </th>
                <th className="p-4 sm:p-5 text-sm sm:text-base font-normal uppercase tracking-widest border-b border-casa-scarlet/30 bg-casa-scarlet/90">
                  Casa Lalla Takerkoust (L&apos;Échappée au Bord de l&apos;Eau)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-casa-scarlet/10 text-sm sm:text-base">
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Emplacement &amp; Cadre
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Km 5 Route d&apos;Amizmiz ; domaine clos de 15 hectares avec
                  jardins d&apos;orangers et architecture Jacques Garcia.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Km 37 Route d&apos;Amizmiz ; domaine ouvert perché en première
                  ligne sur les rives du lac face au Haut Atlas.
                </td>
              </tr>
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Ambiance &amp; Tempérament
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Atmosphère feutrée, calme princier, murmure des fontaines et
                  balade contemplative auprès des chevaux arabes.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Vibration festive et bohème-chic ; brise lacustre revigorante,
                  DJ sets mélodiques et esprit beach club décontracté.
                </td>
              </tr>
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Expérience Culinaire
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Haute gastronomie marocaine et internationale servie dans des
                  salons d&apos;apparat ou sous d&apos;élégantes arcades.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Cuisine de partage méditerranéenne et marocaine : poissons
                  grillés, burrata crémeuse, tagines mitonnés et cocktails
                  créatifs sur l&apos;eau.
                </td>
              </tr>
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Activités de Journée
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Soins au spa Chenot, détente autour du bassin de 80 mètres et
                  visites privées des haras du domaine.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Location de jet-ski haute puissance sur le lac, virées guidées
                  en quad/buggy vers Agafay et transats au soleil.
                </td>
              </tr>
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Trajet &amp; Liaison
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Point de départ méridional idéal aux portes de Marrakech.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Même voie sans détour : 32 km en ligne droite sur la Route
                  d&apos;Amizmiz (35 minutes avec chauffeur).
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Grille d'images 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs">
          <Image
            src="/images/adrenaline-quad-biking-marrakech-desert.webp"
            alt="Excursion en quad dans le désert d'Agafay depuis Casa Lalla Takerkoust pour les clients du Selman Marrakech"
            title="Excursion en Quad à Agafay depuis Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/40 backdrop-blur-xs p-4 text-casa-white text-base font-light italic tracking-wide">
            Aventure tout-terrain : escapades en quad depuis Casa Lalla vers les
            collines d&apos;Agafay
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs">
          <Image
            src="/images/lakeside-lunch-table-day-trip-selman-marrakech.webp"
            alt="Table à manger rustique à Casa Lalla Takerkoust, le déjeuner idéal au bord du lac lors d'une excursion depuis le Selman Marrakech"
            title="Déjeuner au Bord du Lac depuis Selman Marrakech"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/40 backdrop-blur-xs p-4 text-casa-white text-base font-light italic tracking-wide">
            Déjeuner au fil de l&apos;eau : fraîcheur méditerranéenne et saveurs
            locales sur nos terrasses en bois
          </div>
        </div>
      </div>

      {/* Section 3 : Votre Journée au Lac */}
      <section className="my-14 space-y-8">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black tracking-tight">
          Votre Journée au Lac : Gastronomie et Jet-Ski à Casa Lalla Takerkoust
        </h2>
        <p className="text-lg sm:text-xl font-normal leading-relaxed text-casa-black/85">
          Pour vivre pleinement cette échappée belle depuis le Selman Marrakech,
          voici le programme idéal imaginé pour nos hôtes privilégiés :
        </p>

        <div className="space-y-6">
          {/* Étape 1 */}
          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <span className="text-xs uppercase tracking-[0.25em] text-casa-scarlet font-normal block mb-2">
              12h30 • Le Départ &amp; La Traversée Panoramique
            </span>
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-black mb-3">
              Cap vers le Sud le Long de la Route d&apos;Amizmiz
            </h3>
            <p className="text-base sm:text-lg text-casa-black/85 leading-relaxed font-normal">
              Demandez à la conciergerie du Selman de faire avancer votre
              berline privée à 12h30. Une fois les portes du palace franchies,
              vous descendez tout droit la Route d&apos;Amizmiz dans un confort
              feutré. En une trentaine de minutes, le décor citadin
              s&apos;efface au profit de l&apos;air vivifiant du piémont de
              l&apos;Atlas. Vous arrivez directement au bord de l&apos;eau à
              Casa Lalla Takerkoust, accueillis avec une serviette
              rafraîchissante et une boisson signature.
            </p>
          </div>

          {/* Étape 2 */}
          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <span className="text-xs uppercase tracking-[0.25em] text-casa-scarlet font-normal block mb-2">
              13h15 – 15h30 • Déjeuner au Fil de l&apos;Eau
            </span>
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-black mb-3">
              Fraîcheur Méditerranéenne &amp; Convivialité Marocaine
            </h3>
            <p className="text-base sm:text-lg text-casa-black/85 leading-relaxed font-normal">
              Installez-vous à votre table réservée en bordure de ponton. Notre
              brigade met à l&apos;honneur les produits de la mer et le terroir
              local : loup de mer et poulpe grillés aux herbes de l&apos;Atlas,
              burrata fondante aux tomates gorgées de soleil, salades fraîches
              parfumées à l&apos;huile d&apos;olive locale et généreux tagines
              d&apos;agneau cuits à petit feu. Accompagnez votre repas d&apos;un
              verre de rosé marocain bien frais ou d&apos;un spritz aux agrumes,
              bercés par le clapotis du lac.
            </p>
          </div>

          {/* Étape 3 */}
          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <span className="text-xs uppercase tracking-[0.25em] text-casa-scarlet font-normal block mb-2">
              15h30 – 17h00 • Sensations &amp; Évasion
            </span>
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-black mb-3">
              Session Jet-Ski sur le Lac ou Randonnée Quad à Agafay
            </h3>
            <p className="text-base sm:text-lg text-casa-black/85 leading-relaxed font-normal">
              Après le déjeuner, place à l&apos;action. Depuis notre embarcadère
              privé, enfourchez un jet-ski moderne pour fendre les eaux limpides
              du lac Lalla Takerkoust, avec les sommets enneigés de l&apos;Atlas
              en toile de fond. Si vous êtes amateur de sensations mécaniques
              terrestres, notre équipe vous équipe sur place pour une virée en
              quad ou buggy tout-terrain grimpant directement vers les crêtes
              lunaires et canyons du désert d&apos;Agafay tout proche.
            </p>
          </div>

          {/* Étape 4 */}
          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <span className="text-xs uppercase tracking-[0.25em] text-casa-scarlet font-normal block mb-2">
              17h00 – 18h30 • Le Rituel de l&apos;Heure Dorée
            </span>
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-black mb-3">
              Coucher de Soleil et Beats Mélodiques Face à l&apos;Atlas
            </h3>
            <p className="text-base sm:text-lg text-casa-black/85 leading-relaxed font-normal">
              Ne repartez surtout pas avant le crépuscule. Le sunset à Casa
              Lalla est un moment suspendu. Quand le soleil décline derrière les
              crêtes de l&apos;Atlas, le lac s&apos;embrase de nuances cuivrées
              et violines. Le son de notre DJ résident s&apos;intensifie
              subtilement, créant une ambiance festive et chaleureuse. Après un
              dernier cocktail dégusté sur nos sunbeds, reprenez la route
              d&apos;Amizmiz pour une rentrée tout en douceur au Selman
              Marrakech.
            </p>
          </div>
        </div>
      </section>

      {/* Grille d'images 3 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs">
          <Image
            src="/images/romantic-lake-lunch-getaway-from-selman-marrakech.webp"
            alt="Une table de déjeuner romantique sous une lumière tamisée à Casa Lalla Takerkoust, une escapade paisible depuis le Selman Marrakech"
            title="Déjeuner Romantique au Lac"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-[50%_80%]"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/40 backdrop-blur-xs p-4 text-casa-white text-base font-light italic tracking-wide">
            L&apos;heure dorée à Casa Lalla Takerkoust : féérie des couleurs sur
            les cimes du Haut Atlas
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs">
          <Image
            src="/images/outdoor-dining-oasis-day-trip-selman-marrakech.webp"
            alt="Vue aérienne de l'oasis de restauration et des palmiers à Casa Lalla Takerkoust, l'excursion de luxe parfaite pour les clients du Selman Marrakech"
            title="Excursion Oasis en Plein Air depuis Selman Marrakech"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-[50%_80%]"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/40 backdrop-blur-xs p-4 text-casa-white text-base font-light italic tracking-wide">
            Détente absolue et formule day pass au bord du lac pour les hôtes en
            villégiature au Selman
          </div>
        </div>
      </div>

      {/* Section 4 : Questions Fréquentes */}
      <section className="my-16">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          Questions Fréquentes (FAQ Selman Marrakech – Casa Lalla Takerkoust)
        </h2>
        <div className="space-y-4">
          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              Quelle est la distance entre le Selman Marrakech et Casa Lalla
              Takerkoust ?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Casa Lalla Takerkoust est situé à environ 32 kilomètres (environ
              35 minutes) en ligne directe sur la Route d&apos;Amizmiz (R212) au
              sud du Selman Marrakech. Étant donné que le Selman se trouve au Km
              5 de la Route d&apos;Amizmiz, vous évitez tous les embouteillages
              du centre de Marrakech et profitez d&apos;une route panoramique
              fluide et spectaculaire vers les rives du lac.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              Le concierge du Selman Marrakech peut-il organiser le transport
              vers le lac ?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Absolument. La conciergerie privée du Selman Marrakech peut
              organiser votre transfert privé avec chauffeur (Mercedes Classe V,
              Range Rover) directement depuis le perron du palace jusqu&apos;à
              Casa Lalla Takerkoust. Vous pouvez également solliciter notre
              propre service conciergerie par WhatsApp (
              {siteConfig.phoneDisplay}) pour organiser un aller-retour sur
              mesure avec nos partenaires agréés.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              Faut-il réserver une table ou un day pass à l&apos;avance ?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Oui, la réservation préalable est vivement conseillée, en
              particulier pour les tables en première ligne face au lac, les
              transats day pass au bord de l&apos;eau et les week-ends. Les
              hôtes séjournant dans des palaces comme le Selman Marrakech
              réservent généralement leur déjeuner, leur formule day pass et
              leurs loisirs (jet-ski, quads vers Agafay) en amont via notre
              module en ligne ou par WhatsApp.
            </p>
          </div>
        </div>
      </section>

      {/* Section Appel à l'Action (Conversion CTA) */}
      <section className="my-16 bg-casa-scarlet rounded-3xl p-8 sm:p-12 text-casa-white shadow-md text-center font-cormorant">
        <span className="uppercase text-xs font-light tracking-[0.25em] text-casa-white/80 border border-casa-white/20 px-4 py-1.5 rounded-full inline-block mb-4 backdrop-blur-xs bg-casa-black/20">
          Échappez-vous de la Ville pour l&apos;Après-Midi
        </span>
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-4xl text-casa-white mb-4 tracking-tight">
          Prêt à Quitter le Palais pour l&apos;Énergie du Lac ?
        </h2>
        <p className="text-base sm:text-lg font-light text-casa-white/90 max-w-2xl mx-auto mb-8 leading-relaxed tracking-wider">
          Profitez d&apos;une liaison directe et sans stress de 35 minutes sur
          la Route d&apos;Amizmiz depuis le Selman Marrakech. Réservez dès
          maintenant votre table au bord de l&apos;eau, vos transats ou votre
          session de jet-ski.
        </p>

        {/* Boutons d'Action Principaux */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/fr/reservation"
            className="w-full sm:w-auto px-8 py-3.5 bg-casa-background text-casa-scarlet font-normal text-sm tracking-widest uppercase rounded-full hover:bg-casa-white transition-colors duration-200 shadow-sm"
          >
            Réserver une Table au Bord du Lac
          </Link>
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3.5 bg-casa-black text-casa-white font-normal text-sm tracking-widest uppercase rounded-full hover:bg-casa-background hover:text-casa-black transition-colors duration-200 shadow-sm"
          >
            Conciergerie WhatsApp
          </a>
          <Link
            href="/fr/lalla-takerkoust-activities"
            className="w-full sm:w-auto px-8 py-3.5 bg-transparent border border-casa-white text-casa-white font-normal text-sm tracking-widest uppercase rounded-full hover:bg-casa-white hover:text-casa-scarlet transition-colors duration-200"
          >
            Découvrir les Activités
          </Link>
        </div>

        {/* Liens du Cocon Sémantique */}
        <div className="mt-8 pt-6 border-t border-casa-white/20 flex flex-wrap justify-center gap-6 text-xs uppercase tracking-widest font-light text-casa-white/80">
          <Link
            href="/fr/restaurant-casa-lalla"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Le Restaurant &rarr;
          </Link>
          <Link
            href="/fr/rural-hotel"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            L&apos;Hôtel Rural &rarr;
          </Link>
          <Link
            href="/fr/blog"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Tous nos Guides &rarr;
          </Link>
        </div>

        <p className="text-xs text-casa-white/70 mt-6 font-light tracking-wider">
          Barrage Lalla Takerkoust, Marrakech • 35 min de route directe depuis
          le Selman Marrakech • Ouvert tous les jours
        </p>
      </section>
    </article>
  );
};

export default Content;
