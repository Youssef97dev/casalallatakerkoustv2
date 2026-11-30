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
          Guide Privilégié Route d&apos;Amizmiz
        </span>
        <h1 className="font-cormorant italic font-normal text-3xl sm:text-4xl md:text-5xl text-casa-black leading-snug tracking-tight">
          Séjour au Fairmont ? Votre Plus Bel Après-Midi Vous Attend à 20
          Minutes sur la Route d&apos;Amizmiz
        </h1>
        <div className="w-12 h-px bg-casa-scarlet mx-auto mt-6 mb-4" />
        <p className="text-xs sm:text-sm text-casa-black/60 uppercase tracking-[0.2em] font-light">
          Rédigé par la rédaction de Casa Lalla Takerkoust • 9 min de lecture •
          Publié le 27 novembre 2026
        </p>
      </header>

      {/* Introduction (Accroche 100 mots & Avantage géographique) */}
      <div className="mb-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <p>
          Séjourner au prestigieux{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Fairmont Marrakech
          </strong>{" "}
          (Fairmont Royal Palm) représente l&apos;une des parenthèses hôtelières
          les plus reposantes du Royaume. Entre son parcours de golf 18 trous
          mondialement réputé, ses oliveraies centenaires, ses vastes piscines
          et la douceur de son spa, la tentation est grande de ne jamais
          franchir les grilles du domaine. Pourtant, nombre de résidents
          recherchent d&apos;authentiques{" "}
          <strong className="text-casa-scarlet italic font-normal">
            restaurants près du Fairmont
          </strong>{" "}
          et des{" "}
          <strong className="text-casa-scarlet italic font-normal">
            activités autour du Fairmont
          </strong>{" "}
          capables de briser la routine hôtelière sans imposer un trajet
          éreintant vers le cœur embouteillé de Marrakech.
        </p>
        <p>
          C&apos;est ici que se dévoile un atout géographique exceptionnel : en
          résidant au{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Fairmont
          </strong>
          , vous vous trouvez déjà au Kilomètre 12 sur la magnifique{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Route d&apos;Amizmiz (R212)
          </strong>
          . Vous avez déjà laissé derrière vous les feux urbains et les avenues
          encombrées. En tournant simplement à droite à la sortie du domaine
          pour poursuivre 20 minutes tout droit vers le sud, les fairways cèdent
          la place aux contreforts sauvages du Haut Atlas et révèlent les flots
          turquoise étincelants du Barrage Lalla Takerkoust. Sur cette rive
          préservée se dresse{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Casa Lalla Takerkoust
          </strong>
          —un restaurant bohème les pieds dans l&apos;eau, day club avec
          transats et hôtel rural d&apos;exception qui constitue la plus belle{" "}
          <strong className="text-casa-scarlet italic font-normal">
            excursion depuis le Fairmont
          </strong>
          .
        </p>
        <p>
          Que vous souhaitiez troquer les salles feutrées contre un poisson
          sauvage grillé à quelques centimètres de l&apos;eau, goûter aux
          montées d&apos;adrénaline en jet-ski face aux sommets ou explorer les
          canyons du désert d&apos;Agafay avant de regagner votre suite pour la
          soirée, voici le guide complet de votre après-midi idéal.
        </p>
      </div>

      {/* Grille d'images 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/fairmont-lake-takerkoust-day-trip-whitewashed-courtyard-casa-lalla.webp"
            alt="Cour blanche avec table en bois, chaises en rotin, palmiers et parasols verts à Casa Lalla Takerkoust, une excursion à 20 minutes du Fairmont"
            title="Cour Blanche et Palmiers à Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Cour blanche ombragée de palmiers et parasols verts à Casa Lalla
            Takerkoust, à 20 minutes du Fairmont
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/fairmont-marrakech-excursion-turquoise-lake-terrace-casa-lalla-takerkoust.webp"
            alt="Terrasse ensoleillée avec tables en bois et chaises blanches surplombant le lac turquoise Lalla Takerkoust et l'Atlas, à 20 minutes du Fairmont sur la route d'Amizmiz"
            title="Terrasse Face au Lac Turquoise près du Fairmont"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Tables ensoleillées face au lac turquoise et à {"l'Atlas"} à Casa
            Lalla Takerkoust, en direct du Fairmont
          </div>
        </div>
      </div>

      {/* Section 1 : 20 Minutes sur la Route d'Amizmiz */}
      <section className="my-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          20 Minutes sur la Route d&apos;Amizmiz : Du Fairmont au Bord du Lac
        </h2>
        <p>
          L&apos;un des plus grands privilèges d&apos;un séjour au{" "}
          <a
            href="https://www.fairmont.com/en/hotels/marrakech/fairmont-royal-palm-marrakech/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors"
          >
            Fairmont Royal Palm Marrakech
          </a>{" "}
          réside dans sa localisation méridionale. Alors que les voyageurs
          séjournant en Médina doivent patienter 45 à 60 minutes à travers les
          ronds-points de la ville pour apercevoir la nature, les hôtes du
          Fairmont se trouvent déjà sur l&apos;artère royale : la Route
          d&apos;Amizmiz (R212).
        </p>
        <p>
          En quittant le domaine au Km 12, la route vers le sud se parcourt avec
          une fluidité déconcertante. Le ruban d&apos;asphalte est large,
          impeccablement entretenu et bordé d&apos;oliveraies séculaires et de
          paisibles douars berbères. Au bout d&apos;une dizaine de minutes, le
          relief commence à onduler, révélant la silhouette colossale du Haut
          Atlas. Au Km 37, la route franchit une colline douce pour dévoiler le
          miroir azur du Barrage Lalla Takerkoust étincelant sous la lumière.
        </p>
        <p>
          Pour vous y rendre, trois solutions très simples s&apos;offrent à vous
          :
        </p>
        <ul className="list-disc pl-6 space-y-3 text-lg sm:text-xl text-casa-black/85">
          <li>
            <strong className="font-semibold text-casa-black">
              Chauffeur Privé du Fairmont :
            </strong>{" "}
            La conciergerie de l&apos;hôtel affrète sur simple demande une
            berline Mercedes privée avec chauffeur à votre disposition.
          </li>
          <li>
            <strong className="font-semibold text-casa-black">
              Navette Dédiée Casa Lalla :
            </strong>{" "}
            Contactez notre conciergerie WhatsApp pour qu&apos;un chauffeur de
            confiance vienne vous chercher directement à la réception du
            Fairmont.
          </li>
          <li>
            <strong className="font-semibold text-casa-black">
              Voiture de Location :
            </strong>{" "}
            Une promenade panoramique de 20 minutes sans aucun embranchement
            complexe ; un parking privé et sécurisé vous accueille à Casa Lalla.
          </li>
        </ul>
      </section>

      {/* Section 2 : Votre Programme d'Après-Midi à Casa Lalla Takerkoust */}
      <section className="my-14 space-y-8 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          Votre Programme d&apos;Après-Midi à Casa Lalla Takerkoust
        </h2>
        <p>
          Pour réussir pleinement votre escapade de demi-journée depuis le
          Fairmont, voici notre itinéraire chronologique recommandé, combinant
          plaisirs de la table, montées d&apos;adrénaline et farniente absolu au
          bord de l&apos;eau :
        </p>

        <div className="space-y-6">
          {/* Étape 1 */}
          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs">
            <span className="text-casa-scarlet uppercase tracking-widest text-xs font-semibold block mb-1">
              13h00 – Arrivée &amp; Déjeuner
            </span>
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-black mb-3">
              13h00 – Déjeuner les Pieds dans l&apos;Eau sous les Pergolas
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              Prenez place sur notre terrasse ombragée en première ligne face au
              lac. Loin de l&apos;ambiance feutrée des salles hôtelières, le
              repas ici est joyeux, détendu et convivial. Entamez votre déjeuner
              par un assortiment de tapas méditerranéennes, un carpaccio de
              poulpe mariné aux agrumes et une burrata crémeuse aux tomates
              gorgées de soleil. Poursuivez avec un loup de mer fraîchement
              grillé relevé d&apos;huile d&apos;olive locale ou un savoureux
              tajine d&apos;agneau fondant aux citrons confits. Accompagnez le
              tout d&apos;un verre de rosé bien frais ou d&apos;un vin blanc
              marocain tandis que la brise lacustre rafraîchit
              l&apos;atmosphère.
            </p>
          </div>

          {/* Étape 2 */}
          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs">
            <span className="text-casa-scarlet uppercase tracking-widest text-xs font-semibold block mb-1">
              15h00 – Sensations &amp; Nature
            </span>
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-black mb-3">
              15h00 – Aventures sur le Lac et Pistes du Désert d&apos;Agafay
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              Après le déjeuner, troquez le calme des transats contre une dose
              d&apos;énergie pure. Rejoignez le ponton pour une session privée
              de jet-ski à pleine vitesse sur le plan d&apos;eau du barrage,
              fendant les vagues face aux sommets enneigés de l&apos;Atlas. Si
              vous préférez la contemplation, optez pour une balade paisible en
              bateau en bois. Pour les amateurs de grands espaces terrestres,
              Casa Lalla borde immédiatement les collines minérales du désert
              d&apos;Agafay : enfourchez un quad ou un buggy avec nos moniteurs
              expérimentés pour explorer les canyons lunaires avant de revenir
              vous détendre au club.
            </p>
          </div>

          {/* Étape 3 */}
          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs">
            <span className="text-casa-scarlet uppercase tracking-widest text-xs font-semibold block mb-1">
              17h00 – Golden Hour &amp; Cocktails
            </span>
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-black mb-3">
              17h00 – Rituel du Coucher de Soleil &amp; Mixologie Signature
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              Lorsque l&apos;après-midi touche à sa fin, installez-vous
              confortablement sur nos daybeds pour le rituel magique du coucher
              de soleil. Les crêtes de l&apos;Atlas s&apos;embrasent de nuances
              pourpres et dorées qui miroitent sur l&apos;eau. Notre DJ résident
              installe une ambiance musicale envoûtante aux sonorités deep house
              mélodique et downtempo. Savourer un cocktail signature aux herbes
              fraîches face à ce spectacle est un souvenir indélébile. À 18h30,
              reprenez votre véhicule pour un retour sans encombre au Fairmont,
              pile à l&apos;heure pour votre dîner ou une soirée relaxante en
              suite.
            </p>
          </div>
        </div>
      </section>

      {/* Grille d'images 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/casa-lalla-takerkoust-bougainvillea-veranda-lunch-from-fairmont.webp"
            alt="Véranda blanche couverte encadrée de bougainvilliers roses avec tables de déjeuner ensoleillées à Casa Lalla Takerkoust, escapade sur la route d'Amizmiz depuis le Fairmont"
            title="Véranda aux Bougainvilliers à Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Véranda fleurie de bougainvilliers à Casa Lalla Takerkoust : une
            escapade déjeuner sur la route {"d'Amizmiz"}
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/candlelit-evening-dining-casa-lalla-takerkoust-fairmont-day-trip.webp"
            alt="Tables de dîner en bois illuminées de lampes chaudes sous les parasols à Casa Lalla Takerkoust, ambiance nocturne intime près du Fairmont Marrakech"
            title="Dîner aux Chandelles à Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Tables illuminées au bord du lac à Casa Lalla Takerkoust : prolongez
            la soirée avant votre retour
          </div>
        </div>
      </div>

      {/* Section 3 : Prolonger la Magie : L'Hôtel Rural Casa Lalla Takerkoust */}
      <section className="my-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          Prolonger la Magie : L&apos;Hôtel Rural Casa Lalla Takerkoust
        </h2>
        <p>
          Si une escapade d&apos;après-midi constitue une formidable
          introduction aux charmes du lac, beaucoup de résidents du Fairmont
          tombent sous le charme du silence absolu et de la féerie nocturne de
          Lalla Takerkoust. Pour les voyageurs organisant un séjour de plusieurs
          jours, associer le faste du resort de golf du Fairmont avec
          l&apos;intimité exclusive de{" "}
          <Link
            href="/fr/rural-hotel"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors font-semibold"
          >
            l&apos;Hôtel Rural Casa Lalla Takerkoust
          </Link>{" "}
          offre le plus séduisant des contrastes marocains.
        </p>
        <p>
          Avec seulement 9 suites de charme dotées de balcons privés plongeant
          sur l&apos;eau, de mobilier artisanal en cèdre et d&apos;un service
          sur mesure, notre hôtel rural permet d&apos;admirer la brume matinale
          se lever sur le lac au réveil, dans un calme préservé. Une échappée
          romantique d&apos;une ou deux nuits parfaite pour enrichir votre
          villégiature.
        </p>
      </section>

      {/* Section 4 : Boîte de Maillage Silo Comparatif */}
      <section className="my-12 bg-casa-white/90 p-8 rounded-2xl border border-casa-scarlet/20 shadow-xs">
        <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-black mb-3">
          Vous Comparez les Day Passes sur la Route d&apos;Amizmiz ?
        </h3>
        <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal mb-4">
          Vous hésitez entre passer votre après-midi autour d&apos;une piscine
          d&apos;hôtel ou venir vous évader au bord du lac ? Consultez notre
          comparatif complet et transparent :
        </p>
        <Link
          href="/fr/blog/fairmont-day-pass-vs-casa-lalla-takerkoust"
          className="text-casa-scarlet font-semibold underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors text-lg"
        >
          Day Pass au Fairmont ou Casa Lalla Takerkoust : Piscine de Resort ou
          Oasis au Bord du Lac ? &rarr;
        </Link>
      </section>

      {/* Section 5 : Questions Fréquentes (FAQ) */}
      <section className="my-16">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          Questions Fréquentes (FAQ)
        </h2>
        <div className="space-y-4">
          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              Combien de temps faut-il pour rejoindre Casa Lalla Takerkoust
              depuis le Fairmont ?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Le trajet dure tout juste 20 minutes. Le Fairmont Royal Palm
              Marrakech étant implanté au Km 12 de la Route d&apos;Amizmiz
              (R212), vous êtes déjà positionné au sud de la ville. Vous suivez
              simplement cette route panoramique pendant environ 25 kilomètres
              sans encombrements ni feux jusqu&apos;aux rives du lac.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              Le concierge du Fairmont peut-il organiser un transfert privé vers
              le lac Lalla Takerkoust ?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Oui, la conciergerie du Fairmont réserve très facilement des
              transferts en chauffeur privé pour ses clients. Notre conciergerie
              WhatsApp peut également organiser une prise en charge sur mesure
              devant les portes du Fairmont.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              Faut-il réserver notre table de déjeuner et les activités
              nautiques/quad à l&apos;avance ?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Il est vivement conseillé de réserver, particulièrement pour les
              déjeuners de fin de semaine et durant les vacances. Cela vous
              assure un emplacement privilégié en bord d&apos;eau et garantit la
              disponibilité immédiate de vos jet-skis, bateaux ou quads dès
              votre arrivée.
            </p>
          </div>
        </div>
      </section>

      {/* Bloc CTA de Conversion */}
      <section className="my-16 bg-casa-scarlet rounded-3xl p-8 sm:p-12 text-casa-white shadow-md text-center font-cormorant">
        <span className="uppercase text-xs font-light tracking-[0.25em] text-casa-white/80 border border-casa-white/20 px-4 py-1.5 rounded-full inline-block mb-4 backdrop-blur-md bg-casa-black/20">
          Votre Échappée Lacustre à 20 Minutes
        </span>
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-4xl text-casa-white mb-4 tracking-tight">
          Prêt à Vivre le Plus Bel Après-Midi de Votre Séjour au Fairmont ?
        </h2>
        <p className="text-base sm:text-lg font-light text-casa-white/90 max-w-2xl mx-auto mb-8 leading-relaxed tracking-wider">
          Tournez à droite à la sortie du Fairmont Marrakech et suivez la Route
          d&apos;Amizmiz pendant 20 minutes jusqu&apos;au lac Lalla Takerkoust.
          Réservez votre table face au lac, vos transats ou votre safari jet-ski
          et quad dès aujourd&apos;hui.
        </p>

        {/* Boutons d'Action */}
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
            Découvrir le Jet-Ski &amp; le Quad
          </Link>
        </div>

        {/* Maillage Interne */}
        <div className="mt-8 pt-6 border-t border-casa-white/20 flex flex-wrap justify-center gap-6 text-xs uppercase tracking-widest font-light text-casa-white/80">
          <Link
            href="/fr/blog/fairmont-day-pass-vs-casa-lalla-takerkoust"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Comparatif Day Pass Fairmont &rarr;
          </Link>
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
            Hôtel Rural &amp; Suites &rarr;
          </Link>
          <Link
            href="/fr/blog/excursion-selman-marrakech-casa-lalla-takerkoust"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Excursion Selman Marrakech &rarr;
          </Link>
          <Link
            href="/fr/blog/beldi-country-club-marrakech-excursion-lac-takerkoust"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Excursion Beldi Country Club &rarr;
          </Link>
        </div>

        <p className="text-xs text-casa-white/70 mt-6 font-light tracking-wider">
          Barrage Lalla Takerkoust, Marrakech • À 20 minutes directes au sud du
          Fairmont Marrakech sur la Route d&apos;Amizmiz • Ouvert Tous les Jours
        </p>
      </section>
    </article>
  );
};

export default Content;
