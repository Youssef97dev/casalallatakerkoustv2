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
          Day Pass au Fairmont ou Casa Lalla Takerkoust : Piscine de Resort ou
          Oasis au Bord du Lac ?
        </h1>
        <div className="w-12 h-px bg-casa-scarlet mx-auto mt-6 mb-4" />
        <p className="text-xs sm:text-sm text-casa-black/60 uppercase tracking-[0.2em] font-light">
          Rédigé par la rédaction de Casa Lalla Takerkoust • 10 min de lecture •
          Publié le 27 novembre 2026
        </p>
      </header>

      {/* Introduction (Accroche 100 mots & Connexion Route d'Amizmiz) */}
      <div className="mb-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <p>
          Si vous recherchez les formules day pass les plus prestigieuses à
          Marrakech, le{" "}
          <strong className="text-casa-scarlet italic font-normal">
            day pass Fairmont
          </strong>{" "}
          proposé par le{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Fairmont Marrakech
          </strong>{" "}
          (Fairmont Royal Palm) figure parmi les références incontournables.
          Avec sa formule renommée à 1 400 MAD par personne, les visiteurs
          s&apos;attendent à une après-midi paisible au bord d&apos;une immense
          piscine, un déjeuner méditerranéen raffiné dans son restaurant de
          jardin et l&apos;élégance feutrée d&apos;un resort de golf
          international. Pourtant, de nombreux voyageurs exigeants se demandent
          si une journée classique au bord d&apos;un bassin d&apos;hôtel comble
          véritablement leur soif de paysages naturels spectaculaires, de
          liberté vivifiante et d&apos;authenticité marocaine.
        </p>
        <p>
          C&apos;est ici que réside un précieux secret géographique : le{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Fairmont
          </strong>{" "}
          est situé au Kilomètre 12 de la célèbre{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Route d&apos;Amizmiz (R212)
          </strong>
          . En poursuivant simplement votre route tout droit sur ce même axe
          fluide pendant seulement 20 minutes supplémentaires, les pelouses
          entretenues et les villas de resort s&apos;effacent pour laisser place
          à l&apos;horizon majestueux du Haut Atlas et aux eaux turquoise
          miroitantes du Barrage Lalla Takerkoust. Directement sur cette rive
          préservée se dresse{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Casa Lalla Takerkoust
          </strong>
          —un restaurant bohème au bord de l&apos;eau, day club avec transats et
          hôtel rural d&apos;exception.
        </p>
        <p>
          Avant de réserver votre journée au bord d&apos;un bassin de golf, il
          convient de mesurer avec précision ce que propose chaque expérience.
          Que vous soyez un couple en quête de romantisme les pieds dans
          l&apos;eau, une famille désireuse de s&apos;initier aux sports
          nautiques ou un groupe d&apos;amis attiré par l&apos;énergie d&apos;un
          coucher de soleil avec DJ set face au lac, voici notre comparatif
          éditorial complet entre le day pass traditionnel du Fairmont et
          l&apos;échappée panoramique de Casa Lalla Takerkoust.
        </p>
      </div>

      {/* Grille d'images 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/barefoot-luxury-lake-bar-casa-lalla-takerkoust-vs-fairmont-day-pass.webp"
            alt="Cliente détendue au bar extérieur en bois ombragé de Casa Lalla Takerkoust, illustrant le luxe décontracté au bord du lac face au day pass du Fairmont"
            title="Bar Extérieur Décontracté à Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-[50%_85%] group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Luxe décontracté au bar en bois de Casa Lalla Takerkoust :{" "}
            {"l'alternative"} bohème au day pass du Fairmont.
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/casa-lalla-takerkoust-moroccan-archway-dining-near-fairmont-marrakech.webp"
            alt="Table ronde en bois avec chaises bistrot à motifs encadrée de verdure et d'une arche marocaine sculptée à Casa Lalla Takerkoust, sur la route d'Amizmiz depuis le Fairmont"
            title="Déjeuner sous l'Arche Marocaine près du Fairmont"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Déjeuner sous {"l'arche"} marocaine à Casa Lalla Takerkoust : tables
            ombragées sur la route {"d'Amizmiz"} depuis le Fairmont.
          </div>
        </div>
      </div>

      {/* Section 1 : L'Expérience Day Pass au Fairmont (Km 12, Route d'Amizmiz) */}
      <section className="my-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          L&apos;Expérience Day Pass au Fairmont (Km 12, Route d&apos;Amizmiz)
        </h2>
        <p>
          Il ne fait aucun doute que le{" "}
          <a
            href="https://www.fairmont.com/en/hotels/marrakech/fairmont-royal-palm-marrakech/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors"
          >
            Fairmont Royal Palm Marrakech
          </a>{" "}
          constitue l&apos;une des adresses hôtelières les plus raffinées du sud
          de la ville ocre. Déployé sur un domaine paysager de 231 hectares
          planté d&apos;oliviers centenaires et intégrant un parcours de golf 18
          trous de classe mondiale conçu par Cabell B. Robinson, le Fairmont
          incarne le luxe hôtelier traditionnel 5 étoiles.
        </p>
        <p>
          La formule day pass standard proposée au Fairmont—généralement tarifée
          à 1 400 MAD par adulte—a été pensée pour offrir une parenthèse de
          grand calme. Elle donne accès à l&apos;immense piscine centrale de 2
          000 m², bordée de palmiers et de transats confortables. Le forfait
          inclut un déjeuner 3 plats d&apos;inspiration méditerranéenne au{" "}
          <strong className="font-normal italic text-casa-black">
            restaurant L&apos;Olivier
          </strong>
          , donnant sur le bassin et les greens, ainsi qu&apos;un bon
          d&apos;achat de 200 MAD à valoir sur les soins du Spa Fairmont.
          L&apos;ambiance y est feutrée, silencieuse et encadrée par les codes
          vestimentaires policés d&apos;un grand resort international.
        </p>
        <p>
          <strong className="text-casa-scarlet italic font-normal">
            Le Pivot : Les Limites d&apos;un Domaine Hôtelier Clos.
          </strong>{" "}
          Bien que le Fairmont constitue une escale très agréable pour qui
          recherche une baignade feutrée dans un cadre de verdure manucuré, il
          reste par essence un univers hôtelier fermé. Tout s&apos;y déroule
          dans les limites d&apos;un resort : baignade dans une eau chlorée, vue
          sur les villas privées et respect scrupuleux des convenances
          hôtelières. Il n&apos;y a là aucune brise lacustre naturelle, aucun
          contact direct avec l&apos;eau vive, aucun sport nautique et aucune
          sensation d&apos;aventure désertique. Pour les voyageurs en quête de
          panoramas grandioses, de liberté pieds nus et d&apos;émotions
          authentiques, poursuivre 20 minutes de plus sur la route
          d&apos;Amizmiz transforme radicalement la journée.
        </p>
      </section>

      {/* Section 2 : Pourquoi Continuer 20 Minutes sur la Route d'Amizmiz Jusqu'à Casa Lalla Takerkoust ? */}
      <section className="my-14 space-y-8 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          Pourquoi Continuer 20 Minutes sur la Route d&apos;Amizmiz Jusqu&apos;à
          Casa Lalla Takerkoust ?
        </h2>
        <p>
          En dépassant le Km 12 où se trouve le Fairmont pour continuer sur la
          route d&apos;Amizmiz, le paysage quitte rapidement la périphérie
          résidentielle. La route ondule doucement à travers des collines
          d&apos;oliviers et des contreforts baignés de lumière. En tout juste
          20 minutes de trajet fluide, le regard s&apos;ouvre soudainement sur
          l&apos;immensité turquoise du Lac Lalla Takerkoust, encadrée par la
          barrière colossale du Haut Atlas couronnée de neige. Posée à même la
          rive,{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Casa Lalla Takerkoust
          </strong>{" "}
          a été pensée pour les esprits libres qui conçoivent le luxe comme une
          communion avec la nature et la convivialité festive. Voici ce qui
          donne l&apos;avantage décisif à Casa Lalla :
        </p>

        <div className="space-y-6">
          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs">
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-scarlet mb-3">
              1. Panoramas Réels sur le Lac &amp; les Sommets du Haut Atlas
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              Au lieu de contempler les fairways tondus et les parasols
              d&apos;un hôtel, Casa Lalla vous installe face aux flots
              scintillants du lac Lalla Takerkoust. Vous profitez d&apos;une vue
              panoramique à 180 degrés sans le moindre vis-à-vis, où le bleu de
              l&apos;eau dialogue avec les crêtes enneigées de l&apos;Atlas.
              L&apos;air vivifiant des montagnes, la clarté du ciel et la
              sensation d&apos;espace ouvert procurent un sentiment
              d&apos;évasion immédiat qu&apos;aucun bassin artificiel urbain ne
              peut reproduire.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs">
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-scarlet mb-3">
              2. Gastronomie Méditerranéenne et Marocaine les Pieds dans
              l&apos;Eau
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              À Casa Lalla, le déjeuner est un hommage vibrant aux saveurs
              ensoleillées de la Méditerranée et au terroir marocain. Nos chefs
              composent une carte généreuse faite de poissons frais grillés, de
              carpaccio de poulpe mariné, de burrata crémeuse aux tomates du
              soleil et de tajines d&apos;agneau cuits lentement aux épices
              précieuses. Attablé sur des meubles en bois flotté à quelques
              mètres de l&apos;eau, dégustez un vin rosé frais ou des cocktails
              botaniques aux herbes locales, loin de toute rigidité
              protocolaire.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs">
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-scarlet mb-3">
              3. Quand l&apos;Aventure Rencontre la Sérénité
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              Alors qu&apos;un day pass au Fairmont se cantonne aux transats
              d&apos;une piscine, Casa Lalla transforme votre journée en un
              terrain d&apos;aventures exaltant. Fendez les eaux du lac lors
              d&apos;une session de jet-ski palpitante, embarquez pour une
              croisière paisible en bateau ou partez à l&apos;assaut des pistes
              rocailleuses du désert d&apos;Agafay voisin lors d&apos;un safari
              en quad ou en buggy. Vous pouvez combiner sensations fortes le
              matin et farniente absolu sur les sunbeds l&apos;après-midi.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs">
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-scarlet mb-3">
              4. Énergie Incomparable &amp; Magie du Coucher de Soleil
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              En fin d&apos;après-midi, lorsque les piscines des resorts
              hôteliers commencent à se vider, Casa Lalla vit son apogée. Le
              soleil déclinant embrase l&apos;Atlas de nuances cuivrées,
              pourpres et ambrées qui se reflètent sur le miroir du lac. Notre
              DJ résident insuffle une ambiance deep house mélodique et
              downtempo organique, transformant la terrasse lacustre en un
              lounge bohème envoûtant inspiré de Mykonos et Ibiza. Vous profitez
              d&apos;un rapport qualité-prix et d&apos;une expérience de vie
              incomparables.
            </p>
          </div>
        </div>
      </section>

      {/* Grille d'images 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/fairmont-day-pass-vs-casa-lalla-takerkoust-golden-hour-lake-dining.webp"
            alt="Tables en bois avec chaises blanches et sets de table colorés au bord de l'eau avec reflets dorés à Casa Lalla Takerkoust, à 20 minutes du Fairmont"
            title="Dîner au Bord de l'Eau à l'Heure Dorée"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Dîner au bord de {"l'eau"} à Casa Lalla Takerkoust : reflets dorés à
            20 minutes du Fairmont.
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/casa-lalla-takerkoust-cactus-garden-restaurant-near-fairmont.webp"
            alt="Cour ensoleillée avec tables rondes en bois, chaises tressées et grands cactus au restaurant Casa Lalla Takerkoust, escapade sur la route d'Amizmiz près du Fairmont"
            title="Jardin de Cactus au Restaurant Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Jardin de cactus ensoleillé : une escapade gastronomique sur la
            route {"d'Amizmiz"} près du Fairmont.
          </div>
        </div>
      </div>

      {/* Section 3 : Le Comparatif : Fairmont vs Casa Lalla Takerkoust */}
      <section className="my-16">
        <div className="text-center mb-8">
          <span className="text-casa-scarlet uppercase tracking-[0.25em] text-xs sm:text-sm font-normal block mb-2">
            Synthèse en un Coup d&apos;Œil
          </span>
          <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black tracking-tight">
            Le Comparatif : Fairmont vs Casa Lalla Takerkoust
          </h2>
          <p className="text-base sm:text-lg text-casa-black/70 font-light mt-2 max-w-2xl mx-auto">
            Une comparaison claire et transparente pour choisir l&apos;escapade
            qui correspond parfaitement à vos envies le long de la route
            d&apos;Amizmiz.
          </p>
        </div>

        {/* Tableau Responsive Tailwind */}
        <div className="overflow-x-auto rounded-2xl border border-casa-scarlet/20 bg-casa-white/95 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-casa-scarlet text-casa-white">
                <th className="p-4 sm:p-5 text-sm sm:text-base font-normal uppercase tracking-widest border-b border-casa-scarlet/30 w-1/4">
                  Critères
                </th>
                <th className="p-4 sm:p-5 text-sm sm:text-base font-normal uppercase tracking-widest border-b border-casa-scarlet/30 w-3/8">
                  Day Pass Fairmont (Piscine de Resort)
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
                  Domaine de golf fermé de 231 hectares ; oliveraies et pelouses
                  soignées. Vue centrée sur la piscine de 2 000 m² et les villas
                  du resort.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Rives naturelles du Lac Lalla Takerkoust. Vue panoramique à
                  180 degrés sur l&apos;eau turquoise et les cimes enneigées du
                  Haut Atlas.
                </td>
              </tr>
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Ambiance &amp; Dress Code
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Ambiance hôtelière 5 étoiles très calme et feutrée. Dress code
                  soigné et détente silencieuse autour du bassin.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Énergie bohème chic et festive les pieds dans l&apos;eau.
                  Brise lacustre, transats confortables et musique DJ vibrante
                  en fin de journée.
                </td>
              </tr>
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Expérience Culinaire
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Menu méditerranéen imposé 3 plats au restaurant L&apos;Olivier
                  face à la piscine. Restauration d&apos;hôtel classique et
                  soignée.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Gastronomie méditerranéenne et marocaine à partager : poissons
                  sauvages grillés, burrata, poulpe, tajines mijotés et
                  cocktails créatifs au bord de l&apos;eau.
                </td>
              </tr>
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Activités
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Baignade dans le bassin de 2 000 m², accès golf (en
                  supplément), crédit spa de 200 MAD pour des soins hôteliers.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Location de jet-ski haute puissance, balades en bateau,
                  randonnées guidées en quad/buggy dans le désert d&apos;Agafay,
                  détente sur transat et DJ sets.
                </td>
              </tr>
              <tr className="hover:bg-casa-background/40 transition-colors">
                <td className="p-4 sm:p-5 font-semibold text-casa-black">
                  Situation sur la Route d&apos;Amizmiz
                </td>
                <td className="p-4 sm:p-5 text-casa-black/80">
                  Kilomètre 12 de la Route d&apos;Amizmiz (R212), à environ 20
                  minutes du centre de Marrakech.
                </td>
                <td className="p-4 sm:p-5 text-casa-black font-normal bg-casa-scarlet/5">
                  Kilomètre 37 sur le même axe direct. 20 minutes de route
                  fluide supplémentaire sans feux ni encombrements urbains.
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
            src="/images/fairmont-marrakech-day-pass-vs-casa-lalla-takerkoust-lake-pergola.webp"
            alt="Terrasse couverte en bois et bar surplombant les eaux dorées du lac Lalla Takerkoust à Casa Lalla Takerkoust, à 20 minutes au sud du Fairmont sur la route d'Amizmiz"
            title="Pergola au Coucher du Soleil sur le Lac Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Pergola ombragée face au lac Lalla Takerkoust au coucher du soleil,
            à 20 minutes au sud du Fairmont.
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/lakeside-lunch-table-route-amizmiz-fairmont-day-pass-alternative.webp"
            alt="Table de déjeuner intime ombragée par des parasols verts ouvrant sur des arches blanches et le lac Lalla Takerkoust à Casa Lalla Takerkoust, alternative au day pass du Fairmont"
            title="Table Ombragée Face au Lac à Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Déjeuner ombragé sous les parasols verts face au lac à Casa Lalla
            Takerkoust, alternative au day pass Fairmont.
          </div>
        </div>
      </div>

      {/* Section 4 : Le Couloir de Luxe de la Route d'Amizmiz */}
      <section className="my-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          Le Couloir d&apos;Exception de la Route d&apos;Amizmiz : Comment
          Planifier Votre Journée
        </h2>
        <p>
          La Route d&apos;Amizmiz est reconnue comme la plus belle voie
          d&apos;évasion vers le sud de Marrakech. Débutant aux portes des
          jardins de la Ménara, cet axe parfaitement asphalté relie les plus
          grands palaces—tels que le prestigieux{" "}
          <Link
            href="/fr/blog/excursion-selman-marrakech-casa-lalla-takerkoust"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors"
          >
            Selman Marrakech
          </Link>{" "}
          au Km 5 et l&apos;écrin de verdure du{" "}
          <Link
            href="/fr/blog/beldi-country-club-day-pass-vs-casa-lalla-takerkoust"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors"
          >
            Beldi Country Club
          </Link>{" "}
          au Km 6—puis traverse le domaine du Fairmont au Km 12 avant de
          culminer face à la nature sauvage du Barrage Lalla Takerkoust.
        </p>
        <p>
          Pour les voyageurs séjournant au Fairmont Royal Palm Marrakech ou
          effectuant un séjour dans la ville rouge, continuer la route
          d&apos;Amizmiz jusqu&apos;à Casa Lalla Takerkoust représente
          l&apos;excursion à la journée par excellence. Le trajet depuis le
          Fairmont ne prend que 20 minutes à travers de superbes paysages
          dégagés. Vous pouvez également combiner facilement votre déjeuner au
          bord de l&apos;eau avec une immersion dans le désert minéral tout
          proche, notamment vers la splendide{" "}
          <Link
            href="/fr/blog/guide-kasbah-dif-agafay-casa-lalla-takerkoust"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors"
          >
            Kasbah d&apos;If à Agafay
          </Link>
          , créant un itinéraire magistral alliant raffinement hôtelier, grands
          espaces aquatiques et magie du désert de pierres.
        </p>
        <p>
          Vous séjournez au Fairmont Marrakech ? Découvrez notre itinéraire d&apos;après-midi dédié :{" "}
          <Link
            href="/fr/blog/fairmont-excursion-lac-takerkoust"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors font-semibold"
          >
            Séjour au Fairmont ? L&apos;Excursion Parfaite à Casa Lalla Takerkoust &rarr;
          </Link>
        </p>
      </section>

      {/* Section 5 : Questions Fréquentes (FAQ) */}
      <section className="my-16">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          Questions Fréquentes (FAQ)
        </h2>
        <div className="space-y-4">
          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              À quelle distance se trouve Casa Lalla Takerkoust du Fairmont ?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Casa Lalla Takerkoust est située à seulement 25 kilomètres plus au
              sud sur le même axe direct : la Route d&apos;Amizmiz (R212). Le
              trajet en voiture depuis le Fairmont Royal Palm Marrakech (Km 12)
              dure à peine 20 minutes à travers des paysages de contreforts très
              fluides et sans feux de signalisation.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              Quelle est la différence entre un day pass au Fairmont et une
              journée à Casa Lalla Takerkoust ?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Le day pass du Fairmont (1 400 MAD) propose l&apos;accès à une
              piscine de resort de 2 000 m², un déjeuner 3 plats à
              L&apos;Olivier et un bon spa de 200 MAD dans un environnement
              hôtelier 5 étoiles traditionnel. Casa Lalla Takerkoust vous offre
              une véritable oasis de bord de mer sur le lac : vue dégagée sur
              les eaux turquoise, sports nautiques (jet-ski), balades en quad à
              Agafay, transats au bord de l&apos;eau et ambiance DJ au coucher
              de soleil, sans les contraintes d&apos;un hôtel classique.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              Faut-il réserver à l&apos;avance pour le déjeuner ou les activités
              nautiques à Casa Lalla Takerkoust ?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Oui, nous vous conseillons vivement de réserver, tout
              particulièrement pour les déjeuners du week-end et lors des
              périodes de vacances scolaires. La réservation vous garantit les
              meilleures tables avec vue panoramique directe sur le lac et
              assure la mise à disposition de vos jet-skis, bateaux ou quads dès
              votre arrivée.
            </p>
          </div>
        </div>
      </section>

      {/* Bloc CTA de Conversion */}
      <section className="my-16 bg-casa-scarlet rounded-3xl p-8 sm:p-12 text-casa-white shadow-md text-center font-cormorant">
        <span className="uppercase text-xs font-light tracking-[0.25em] text-casa-white/80 border border-casa-white/20 px-4 py-1.5 rounded-full inline-block mb-4 backdrop-blur-md bg-casa-black/20">
          Évadez-vous au-delà des Murs du Resort
        </span>
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-4xl text-casa-white mb-4 tracking-tight">
          Prêt à Troquer la Piscine d&apos;Hôtel pour la Liberté du Lac ?
        </h2>
        <p className="text-base sm:text-lg font-light text-casa-white/90 max-w-2xl mx-auto mb-8 leading-relaxed tracking-wider">
          Poursuivez seulement 20 minutes après le Fairmont sur la route
          d&apos;Amizmiz jusqu&apos;au lac Lalla Takerkoust. Réservez dès
          maintenant votre table face au lac, votre day pass avec transat ou
          votre session de jet-ski.
        </p>

        {/* Boutons d'Action Principaux */}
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
            Conciergerie WhatsApp
          </a>
          <Link
            href="/fr/lalla-takerkoust-activites"
            className="w-full sm:w-auto px-8 py-3.5 bg-transparent border border-casa-white text-casa-white font-normal text-sm tracking-widest uppercase rounded-full hover:bg-casa-white hover:text-casa-scarlet transition-colors duration-200"
          >
            Découvrir les Activités &amp; Jet-Ski
          </Link>
        </div>

        {/* Liens Internes en Réseau (Silo) */}
        <div className="mt-8 pt-6 border-t border-casa-white/20 flex flex-wrap justify-center gap-6 text-xs uppercase tracking-widest font-light text-casa-white/80">
          <Link
            href="/fr/blog/fairmont-excursion-lac-takerkoust"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Excursion Fairmont Lac &rarr;
          </Link>
          <Link
            href="/fr/restaurant-casa-lalla"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Le Restaurant &rarr;
          </Link>
          <Link
            href="/fr/blog/beldi-country-club-day-pass-vs-casa-lalla-takerkoust"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Comparatif Beldi Country Club &rarr;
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
            Guide Kasbah d&apos;If Agafay &rarr;
          </Link>
        </div>

        <p className="text-xs text-casa-white/70 mt-6 font-light tracking-wider">
          Barrage Lalla Takerkoust, Marrakech • À 20 min tout droit au sud du
          Fairmont Marrakech sur la Route d&apos;Amizmiz • Ouvert Tous les Jours
        </p>
      </section>
    </article>
  );
};

export default Content;
