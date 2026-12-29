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
      {/* En-tête de l'article & Introduction éditoriale */}
      <header className="text-center mb-16">
        <span className="inline-block px-4 py-1.5 rounded-full bg-casa-scarlet/10 backdrop-blur-md border border-casa-scarlet/20 text-casa-scarlet uppercase tracking-[0.25em] text-xs sm:text-sm font-normal mb-4">
          Guide Day Pass Marrakech &amp; Gastronomie
        </span>
        <h1 className="font-cormorant italic font-normal text-3xl sm:text-4xl md:text-5xl text-casa-black leading-snug tracking-tight">
          Day Pass au Beldi Country Club ou Casa Lalla Takerkoust : Jardins de
          Roses ou Oasis au Bord du Lac ?
        </h1>
        <div className="w-12 h-px bg-casa-scarlet mx-auto mt-6 mb-4" />
        <p className="text-xs sm:text-sm text-casa-black/60 uppercase tracking-[0.2em] font-light">
          Rédigé par la rédaction de Casa Lalla Takerkoust • 9 min de lecture •
          Publié le 22 novembre 2026
        </p>
      </header>

      {/* Introduction (Accroche & Connexion Route du Barrage) */}
      <div className="mb-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <p>
          Si vous planifiez une escapade d&apos;une journée lors de votre séjour
          à Marrakech, le nom du{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Beldi Country Club
          </strong>{" "}
          revient immanquablement parmi les recommandations les plus prisées.
          Célèbre pour ses roseraies parfumées, ses piscines chauffées et ses
          ateliers artisanaux de poterie, le Beldi s&apos;est imposé comme une
          halte champêtre appréciée des voyageurs en quête de calme à proximité
          immédiate de la Médina. Pourtant, une question essentielle se pose :
          un jardin clos traditionnel comble-t-il pleinement vos envies de
          grands espaces naturels et d&apos;évasion marocaine ?
        </p>
        <p>
          C&apos;est ici que se dévoile un secret géographique bien gardé : le
          Beldi Country Club est implanté au Kilomètre 6 sur la célèbre{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Route du Barrage (Route d&apos;Amizmiz / R212)
          </strong>
          . En poursuivant votre route tout droit sur ce même axe fluide pendant
          seulement 25 minutes supplémentaires, les faubourgs s&apos;effacent
          pour laisser place à une nature brute et majestueuse : les eaux
          turquoise du{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Lac Lalla Takerkoust
          </strong>{" "}
          qui miroitent face aux cimes enneigées du Haut Atlas. C&apos;est sur
          cette rive idyllique que se dresse{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Casa Lalla Takerkoust
          </strong>
          , le restaurant de plage bohème, day-club et hôtel rural
          incontournable de la région.
        </p>
        <p>
          Avant de réserver votre transat, il est précieux de comparer
          précisément ce que propose chaque lieu. Que vous voyagiez en couple en
          quête de romantisme, entre amis désireux de combiner sports nautiques
          et musique festive, ou en explorateur cherchant une passerelle vers le
          désert d&apos;Agafay, voici notre comparatif complet, impartial et
          détaillé entre le day pass du Beldi Country Club et l&apos;expérience
          panoramique au bord de l&apos;eau à Casa Lalla Takerkoust.
        </p>
      </div>

      {/* Grille d'images 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/beldi-country-club-day-pass-alternative-casa-lalla-takerkoust-lake-dining.webp"
            alt="Tables de déjeuner en bois surplombant les eaux turquoise du lac Lalla Takerkoust à Casa Lalla Takerkoust, une alternative au day pass du Beldi Country Club sur la route du Barrage"
            title="Déjeuner au Bord du Lac — Alternative au Beldi Country Club"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-[50%_85%] group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Casa Lalla Takerkoust : un déjeuner les pieds dans l&apos;eau à
            seulement 25 minutes du Beldi Country Club
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/casa-lalla-takerkoust-restaurant-bougainvillea-terrace-beldi-day-trip.webp"
            alt="Salle à manger chaleureuse et tables extérieures encadrées de bougainvilliers roses à Casa Lalla Takerkoust, une excursion gastronomique depuis le Beldi Country Club"
            title="Terrasse aux Bougainvilliers à Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Des horizons ouverts sur l&apos;eau : une perspective que les
            jardins clos de la ville ne peuvent égaler
          </div>
        </div>
      </div>

      {/* Section 1 : L'Expérience Beldi Country Club Marrakech */}
      <section className="my-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          L&apos;Expérience Beldi Country Club Marrakech (Km 6, Route du
          Barrage)
        </h2>
        <p>
          Il serait injuste de ne pas reconnaître le charme poétique et le
          cachet bucolique du{" "}
          <a
            href="https://beldicountryclub.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors"
          >
            Beldi Country Club
          </a>
          . Aménagé sur un vaste domaine de 15 hectares à environ 10 minutes du
          centre historique de Marrakech, le Beldi reproduit les lignes
          d&apos;un village marocain traditionnel en pisé, lové dans un décor de
          carte postale végétale. Le domaine abrite une roseraie remarquable
          comptant plus de 15 000 rosiers, des oliviers centenaires et de
          ravissantes allées ombragées.
        </p>
        <p>
          Pour une demi-journée de détente calme en matinée, l&apos;offre day
          pass du Beldi a de réels atouts : accès à des bassins de baignade dont
          une élégante piscine chauffée de 35 mètres bordée d&apos;orangers,
          déjeuner sous la grande verrière de son restaurant L&apos;Orangerie,
          et visite d&apos;un village d&apos;artisans comprenant souffleurs de
          verre, tisseurs de tapis et ateliers de céramique où sont fabriquées
          les fameuses poteries beldi.
        </p>
        <p>
          <strong className="text-casa-scarlet italic font-normal">
            Le Pivot : Les Limites d&apos;un Domaine Clos.
          </strong>{" "}
          Toutefois, en raison de sa situation géographique aux portes
          immédiates de Marrakech (au Km 6), l&apos;atmosphère du Beldi Country
          Club demeure résolument abritée et intimiste, confinée derrière de
          hauts murs d&apos;enceinte. Si vous recherchez des paysages
          panoramiques, le souffle des montagnes de l&apos;Atlas, le
          scintillement d&apos;un grand lac ou des sensations fortes de plein
          air, le Beldi n&apos;est pas conçu pour y répondre. De plus, sa très
          forte notoriété internationale et son succès sur les réseaux sociaux
          s&apos;accompagnent souvent d&apos;une affluence dense en haute saison
          et de créneaux stricts, ce qui peut réduire la spontanéité de
          l&apos;évasion.
        </p>
      </section>

      {/* Section 2 : Pourquoi Continuer sur la Route du Barrage Jusqu'à Casa Lalla Takerkoust ? */}
      <section className="my-14 space-y-8 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          Pourquoi Continuer sur la Route du Barrage Jusqu&apos;à Casa Lalla
          Takerkoust ?
        </h2>
        <p>
          En prolongeant votre trajet de seulement 25 minutes sur la même route
          du Barrage, la magie opère. La plaine urbaine cède sa place aux
          premiers contreforts du Haut Atlas, avant de révéler l&apos;immensité
          apaisante du lac Lalla Takerkoust. Niché directement en bordure de
          berge,{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Casa Lalla Takerkoust
          </strong>{" "}
          a été pensé pour offrir une véritable libération des sens, bien
          au-delà des limites d&apos;un hôtel de ville. Voici ce qui fait de
          Casa Lalla le choix de prédilection des voyageurs exigeants :
        </p>

        <div className="space-y-6">
          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs">
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-scarlet mb-3">
              1. Panoramas Ininterrompus sur le Lac et l&apos;Atlas
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              Là où le Beldi propose une vue sur ses propres allées et haies de
              jardin, Casa Lalla vous ouvre un horizon infini à 180 degrés sur
              les eaux turquoise du lac et les crêtes enneigées du Haut Atlas.
              La brise fraîche qui balaie l&apos;eau et la pureté de l&apos;air
              de montagne créent un sentiment d&apos;espace et de déconnexion
              totale impossible à reproduire en milieu urbain.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs">
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-scarlet mb-3">
              2. Gastronomie Méditerranéo-Marocaine au Bord de l&apos;Eau
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              La table de Casa Lalla Takerkoust fait la part belle à la
              fraîcheur et au partage. Installez-vous sur nos terrasses en bois
              brut face à l&apos;eau pour déguster poissons grillés à la flamme,
              burrata crémeuse et tomates gorgées de soleil, carpaccio de
              poulpe, tajines mijotés traditionnels et mezzés raffinés. Le tout
              accompagné d&apos;une sélection de vins marocains réputés et de
              cocktails signatures aux herbes aromatiques locales.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs">
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-scarlet mb-3">
              3. Aventure et Détente : Jet-Ski, Balades en Bateau et Quads à
              Agafay
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              Contrairement à une journée passée uniquement au bord d&apos;un
              bassin de nage, Casa Lalla allie farniente et aventures
              exclusives. Vibrez lors d&apos;une session de jet-ski privée sur
              le lac ou d&apos;une promenade contemplative en bateau. Idéalement
              situé aux portes du désert d&apos;Agafay, notre domaine permet
              également de combiner un safari matinal en quad ou en buggy dans
              les collines minérales avec un déjeuner gastronomique et un
              après-midi sur nos transats au bord de l&apos;eau.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs">
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-scarlet mb-3">
              4. L&apos;Énergie Mythique du Golden Hour &amp; Coucher de Soleil
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              Lorsque les day pass des clubs de ville se terminent en milieu
              d&apos;après-midi, Casa Lalla entre dans son moment le plus
              envoûtant : le Golden Hour. Alors que le soleil plonge derrière
              les sommets de l&apos;Atlas, le lac se teinte d&apos;or, de cuivre
              et de pourpre. Notre DJ résident distille des sonorités organic
              house mélodiques, insufflant une atmosphère bohème-chic festive
              digne de Mykonos ou d&apos;Ibiza.
            </p>
          </div>
        </div>
      </section>

      {/* Grille d'images 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/adrenaline-quad-biking-marrakech-desert.webp"
            alt="Randonnée en quad dans le désert d'Agafay près du lac Lalla Takerkoust"
            title="Aventure en Quad dans le Désert d'Agafay"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Aventures outdoor inédites : combinez déjeuner au bord du lac,
            expéditions quad à Agafay et sports nautiques
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/candlelit-dinner-casa-lalla-takerkoust-rural-hotel-route-du-barrage.webp"
            alt="Tables de dîner romantiques aux chandelles en plein air au restaurant et hôtel rural Casa Lalla Takerkoust, une soirée inoubliable près du Beldi Country Club Marrakech"
            title="Dîner aux Chandelles à Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Une ambiance bohème-chic vibrante : cocktails artisanaux, transats
            et sélection musicale raffinée au coucher du soleil
          </div>
        </div>
      </div>

      {/* Section 3 : Le Comparatif Beldi vs Casa Lalla */}
      <section className="my-16">
        <div className="text-center mb-8">
          <span className="text-casa-scarlet uppercase tracking-[0.25em] text-xs sm:text-sm font-normal block mb-2">
            Vue Synthétique
          </span>
          <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black tracking-tight">
            Le Comparatif : Beldi Country Club vs Casa Lalla Takerkoust
          </h2>
          <p className="text-base sm:text-lg text-casa-black/70 font-light mt-2 max-w-2xl mx-auto">
            Un tableau transparent pour vous aider à choisir la journée idéale
            selon vos envies de voyage à Marrakech.
          </p>
        </div>

        {/* Tableau comparatif responsive */}
        <div className="overflow-x-auto rounded-2xl border border-casa-scarlet/20 bg-casa-white/95 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-casa-scarlet text-casa-white">
                <th className="p-4 sm:p-5 text-sm sm:text-base font-normal uppercase tracking-widest border-b border-casa-scarlet/30 w-1/4">
                  Critères d&apos;Expérience
                </th>
                <th className="p-4 sm:p-5 text-sm sm:text-base font-normal uppercase tracking-widest border-b border-casa-scarlet/30 w-3/8">
                  Beldi Country Club (Jardins Clos)
                </th>
                <th className="p-4 sm:p-5 text-sm sm:text-base font-normal uppercase tracking-widest border-b border-casa-scarlet/30 bg-casa-scarlet/90 w-3/8">
                  Casa Lalla Takerkoust (Oasis au Bord du Lac)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-casa-scarlet/10 text-sm sm:text-base">
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Cadre &amp; Vue
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Domaine clos de 15 hectares ; roseraies, oliveraies et
                  bâtiments en pisé traditionnel. Atmosphère bucolique intimiste
                  sans ouverture sur les grands horizons.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Domaine direct sur la berge du lac Lalla Takerkoust. Vue
                  panoramique spectaculaire à 180° sur les eaux turquoise et les
                  sommets enneigés du Haut Atlas.
                </td>
              </tr>
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Ambiance &amp; Énergie
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Calme, familiale et pastorale. Idéale pour lire au bord de
                  l&apos;eau ou prendre le thé sous la verrière. Fréquentation
                  touristique soutenue en haute saison.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Vibrante, bohème-chic et décontractée. Brise fraîche du lac,
                  luxe les pieds dans l&apos;eau, transats confortables et DJ
                  sessions envoûtantes au soleil couchant.
                </td>
              </tr>
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Activités de Jour
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Baignade en piscine chauffée, balade dans les allées fleuries,
                  boutiques d&apos;artisanat, ateliers de poterie et soufflage
                  de verre.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Sessions privées de jet-ski sur le lac, promenades en bateau,
                  safaris quads et buggies dans le désert d&apos;Agafay,
                  farniente sur transats et cocktails au coucher du soleil.
                </td>
              </tr>
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Style Culinaire &amp; Carte
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Cuisine marocaine et bistrot français servie sous la serre
                  L&apos;Orangerie ou en patio. Menus fixes traditionnels.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Gastronomie méditerranéo-marocaine contemporaine : poissons
                  grillés, burrata fraîche, carpaccios, tajines raffinés, tapas
                  à partager et créations mixologie au bord de l&apos;eau.
                </td>
              </tr>
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Localisation Route du Barrage
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Kilomètre 6 sur la Route du Barrage (Route d&apos;Amizmiz). À
                  10-15 minutes du centre de Marrakech.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Kilomètre 37 sur le même axe direct. 25 minutes plus loin vers
                  le sud, sans feux ni embouteillages urbains.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Grille d'images 3 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/route-du-barrage-restaurant-casa-lalla-takerkoust-beldi-country-club-escape.webp"
            alt="Arches blanches, bar en bois et tables en plein air à Casa Lalla Takerkoust au coucher du soleil, l'escapade idéale pour les clients du Beldi Country Club Marrakech"
            title="Terrasse au Coucher du Soleil à Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            La magie du crépuscule : admirez les sommets de l&apos;Atlas
            s&apos;embraser de pourpre et d&apos;ambre sur le lac
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/casa-lalla-takerkoust-rural-hotel-suite-balcony-near-beldi-country-club.webp"
            alt="Suite lumineuse avec linge blanc, œuvre d'art traditionnelle et balcon privé ensoleillé à l'Hôtel Rural Casa Lalla Takerkoust, une escapade au bord du lac sur la route du Barrage depuis le Beldi Country Club Marrakech"
            title="Suite avec Balcon à l'Hôtel Rural Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Prolonger l&apos;expérience : 9 chambres et suites de charme dans
            notre hôtel rural au bord de l&apos;eau
          </div>
        </div>
      </div>

      {/* Section 4 : Combiner les deux adresses */}
      <section className="my-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          L&apos;Itinéraire Idéal : Comment Combiner les Deux Expériences ?
        </h2>
        <p>
          L&apos;immense avantage de ces deux établissements réside dans leur
          implantation sur le même axe routier : la{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Route du Barrage
          </strong>
          . Vous n&apos;avez donc pas obligatoirement à choisir entre la poésie
          artisanale du Beldi et la splendeur sauvage du lac.
        </p>
        <p>
          Débutez votre journée vers 10h00 au Beldi Country Club : promenez-vous
          dans les roseraies alors que l&apos;air matinal est encore doux,
          admirez les souffleurs de verre au travail et choisissez quelques
          céramiques faites main. Vers 12h30, au lieu de vous attabler dans un
          cadre clos, reprenez simplement la route du Barrage vers le sud. En 25
          minutes de conduite agréable et panoramique, vous arrivez au{" "}
          <Link
            href="/fr/restaurant-casa-lalla"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors"
          >
            Restaurant Casa Lalla Takerkoust
          </Link>
          .
        </p>
        <p>
          Vous pourrez y savourer un déjeuner d&apos;exception face au lac, vous
          délasser sur un transat avec une vue infinie, louer un jet-ski ou
          partir en quad dans les dunes d&apos;Agafay, avant de clore
          l&apos;après-midi en musique autour d&apos;un cocktail au coucher du
          soleil. De même, pour les voyageurs séjournant dans les plus beaux
          palaces de Marrakech comme le{" "}
          <Link
            href="/fr/blog/excursion-selman-marrakech-casa-lalla-takerkoust"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors"
          >
            Selman Marrakech
          </Link>{" "}
          ou dans des retraites intimistes comme la{" "}
          <Link
            href="/fr/blog/guide-kasbah-dif-agafay-casa-lalla-takerkoust"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors"
          >
            Kasbah d&apos;If à Agafay
          </Link>
          , Casa Lalla constitue le complément naturel et grandiose pour une
          journée hors du temps.
        </p>
        <p>
          Vous séjournez à l&apos;hôtel Beldi Country Club ? Consultez notre itinéraire dédié :{" "}
          <Link
            href="/fr/blog/beldi-country-club-marrakech-excursion-lac-takerkoust"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors font-semibold"
          >
            Séjour au Beldi Country Club Marrakech ? Notre Itinéraire Idéal sur la Route du Barrage &rarr;
          </Link>
        </p>
      </section>

      {/* Section 5 : FAQ */}
      <section className="my-16">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          Questions Fréquentes (FAQ)
        </h2>
        <div className="space-y-4">
          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              Quelle est la distance entre le Beldi Country Club Marrakech et
              Casa Lalla Takerkoust ?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Casa Lalla Takerkoust se situe à seulement 26 kilomètres plus au
              sud sur la même route directe—la Route du Barrage (Route
              d&apos;Amizmiz / R212). Le trajet dure environ 25 à 30 minutes
              sans virages serrés ni feux rouges, vous menant directement du Km
              6 (Beldi Country Club) aux rives turquoise du lac Lalla Takerkoust
              au pied du Haut Atlas.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              Quelle est la différence entre un day pass au Beldi Country Club
              et une journée à Casa Lalla Takerkoust ?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Le Beldi Country Club propose une ambiance champêtre et bucolique
              dans un domaine clos aux portes de la ville, avec des piscines
              chauffées entourées de roseraies, une orangerie en verre et des
              ateliers d&apos;artisanat. Casa Lalla Takerkoust offre une
              escapade nature spectaculaire en plein air, directement au bord de
              l&apos;eau. Vous y profitez d&apos;une cuisine
              méditerranéo-marocaine de partage, de transats face au lac, de
              sports nautiques comme le jet-ski, d&apos;excursions en quad dans
              le désert d&apos;Agafay et d&apos;une ambiance musicale festive au
              coucher du soleil.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              Peut-on combiner une visite matinale du Beldi Country Club avec un
              déjeuner et un coucher de soleil à Casa Lalla Takerkoust ?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Absolument, c&apos;est l&apos;un des itinéraires à la journée les
              plus plébiscités de Marrakech. Vous pouvez consacrer votre matinée
              à flâner dans la roseraie, la serre et les ateliers de céramique
              du Beldi Country Club au Km 6, puis reprendre la route du Barrage
              pendant 25 minutes vers le sud pour savourer un déjeuner les pieds
              dans l&apos;eau, une session de jet-ski ou de quad à Agafay, et un
              apéritif inoubliable face au coucher de soleil sur l&apos;Atlas à
              Casa Lalla Takerkoust.
            </p>
          </div>
        </div>
      </section>

      {/* Bloc CTA de Conversion */}
      <section className="my-16 bg-casa-scarlet rounded-3xl p-8 sm:p-12 text-casa-white shadow-md text-center font-cormorant">
        <span className="uppercase text-xs font-light tracking-[0.25em] text-casa-white/80 border border-casa-white/20 px-4 py-1.5 rounded-full inline-block mb-4 backdrop-blur-md bg-casa-black/20">
          Échappez-vous de la Ville
        </span>
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-4xl text-casa-white mb-4 tracking-tight">
          Prêt à Troquer les Jardins Clos pour la Liberté du Lac ?
        </h2>
        <p className="text-base sm:text-lg font-light text-casa-white/90 max-w-2xl mx-auto mb-8 leading-relaxed tracking-wider">
          Poursuivez 25 minutes après le Beldi Country Club sur la route du
          Barrage jusqu&apos;au Lac Lalla Takerkoust. Réservez votre table au
          bord de l&apos;eau, votre day pass avec transat ou vos activités
          nautiques dès aujourd&apos;hui.
        </p>

        {/* Boutons d'action principaux */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/fr/reservation"
            className="w-full sm:w-auto px-8 py-3.5 bg-casa-background text-casa-scarlet font-normal text-sm tracking-widest uppercase rounded-full hover:bg-casa-white transition-colors duration-200 shadow-sm"
          >
            Réserver Votre Table au Bord du Lac
          </Link>
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3.5 bg-casa-black text-casa-white font-normal text-sm tracking-widest uppercase rounded-full hover:bg-casa-background hover:text-casa-black transition-colors duration-200 shadow-sm"
          >
            Réservation Conciergerie WhatsApp
          </a>
          <Link
            href="/fr/lalla-takerkoust-activities"
            className="w-full sm:w-auto px-8 py-3.5 bg-transparent border border-casa-white text-casa-white font-normal text-sm tracking-widest uppercase rounded-full hover:bg-casa-white hover:text-casa-scarlet transition-colors duration-200"
          >
            Découvrir les Activités Nautiques
          </Link>
        </div>

        {/* Liens de maillage interne en silo */}
        <div className="mt-8 pt-6 border-t border-casa-white/20 flex flex-wrap justify-center gap-6 text-xs uppercase tracking-widest font-light text-casa-white/80">
          <Link
            href="/fr/restaurant-casa-lalla"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Le Restaurant &rarr;
          </Link>
          <Link
            href="/fr/blog/beldi-country-club-marrakech-excursion-lac-takerkoust"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Excursion Beldi au Lac &rarr;
          </Link>
          <Link
            href="/fr/rural-hotel"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Hôtel Rural &amp; Suites &rarr;
          </Link>
          <Link
            href="/fr/blog/excursion-selman-marrakech-casa-lalla-takerkoust"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Excursion Selman Marrakech &rarr;
          </Link>
          <Link
            href="/fr/blog/guide-kasbah-dif-agafay-casa-lalla-takerkoust"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Guide Kasbah d&apos;If &amp; Agafay &rarr;
          </Link>
        </div>

        <p className="text-xs text-casa-white/70 mt-6 font-light tracking-wider">
          Barrage Lalla Takerkoust, Marrakech • 25 min de route directe au sud
          du Beldi Country Club sur la Route du Barrage • Ouvert tous les jours
        </p>
      </section>
    </article>
  );
};

export default Content;
