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
      {/* En-tête de l'article & Intro éditoriale */}
      <header className="text-center mb-16">
        <span className="inline-block px-4 py-1.5 rounded-full bg-casa-scarlet/10 backdrop-blur-[3px] border border-casa-scarlet/20 text-casa-scarlet uppercase tracking-[0.25em] text-xs sm:text-sm font-normal mb-4">
          Guide d&apos;Initié : Route du Barrage
        </span>
        <h1 className="font-cormorant italic font-normal text-3xl sm:text-4xl md:text-5xl text-casa-black leading-snug tracking-tight">
          Séjour au Beldi Country Club Marrakech ? Votre Plus Bel Après-Midi
          Vous Attend au Bout de la Route du Barrage
        </h1>
        <div className="w-12 h-px bg-casa-scarlet mx-auto mt-6 mb-4" />
        <p className="text-xs sm:text-sm text-casa-black/60 uppercase tracking-[0.2em] font-light">
          Rédigé par la rédaction de Casa Lalla Takerkoust • 8 min de lecture •
          Publié le 23 novembre 2026
        </p>
      </header>

      {/* Introduction (Accroche des 100 premiers mots & Atout Géographique) */}
      <div className="mb-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <p>
          Séjourner au{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Beldi Country Club Marrakech
          </strong>{" "}
          est une parenthèse enchantée. Étendu sur 15 hectares d&apos;oliveraies
          séculaires, d&apos;allées en pisé ocre et d&apos;une roseraie comptant
          plus de 15 000 rosiers parfumés, cet hôtel emblématique du sud de
          Marrakech séduit par son élégance champêtre et son atmosphère hors du
          temps. Entre un petit-déjeuner au bord des piscines chauffées et la
          découverte des ateliers d&apos;artisans potiers et souffleurs de
          verre, les matinées y coulent avec une douce quiétude. Cependant,
          lorsque midi approche, les hôtes en quête d&apos;authenticité et de
          grands espaces se demandent tout naturellement : quelle est la plus
          belle{" "}
          <strong className="text-casa-scarlet italic font-normal">
            excursion depuis le Beldi Country Club
          </strong>{" "}
          pour vivre un après-midi inoubliable ?
        </p>
        <p>
          La réponse tient en une évidence géographique que peu de voyageurs
          anticipent : l&apos;axe routier sur lequel est bâti le Beldi Country
          Club s&apos;appelle très précisément la{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Route du Barrage (Route d&apos;Amizmiz / R212)
          </strong>
          . Son nom vient directement de son point d&apos;arrivée majestueux :
          le barrage du lac Lalla Takerkoust. En seulement 25 minutes de
          conduite fluide et directe vers le sud, sans traverser le moindre
          embouteillage urbain, les murs de pisé et les jardins clos
          s&apos;effacent pour laisser place aux eaux turquoise scintillantes,
          aux collines minérales et aux cimes enneigées du Haut Atlas sur le{" "}
          <strong className="text-casa-scarlet italic font-normal">
            lac Lalla Takerkoust
          </strong>
          .
        </p>
        <p>
          C&apos;est sur cette rive panoramique que vous accueille{" "}
          <strong className="text-casa-scarlet italic font-normal">
            Casa Lalla Takerkoust
          </strong>
          —un restaurant les pieds dans l&apos;eau d&apos;inspiration bohème, un
          day club exclusif et un hôtel rural de charme. Déjeuner méditerranéen
          raffiné, sessions privées de jet-ski, randonnées en quad dans le
          désert d&apos;Agafay voisin et rituel féerique du coucher de soleil :
          si vous séjournez au Beldi, vous êtes déjà sur la route directe de
          votre plus belle escapade.
        </p>
      </div>

      {/* Grille d'images 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/beldi-country-club-marrakech-day-trip-waterfront-table-casa-lalla-takerkoust.webp"
            alt="Table en bois ombragée avec coussins surplombant les reflets dorés du lac Lalla Takerkoust à Casa Lalla Takerkoust, à 25 minutes du Beldi Country Club Marrakech"
            title="Table au Bord de l'Eau à Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-[50%_85%] group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Une seule ligne droite : échangez les jardins clos contre une table
            les pieds dans {"l'eau"}, à seulement 25 minutes sur la Route du
            Barrage
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/mediterranean-seafood-lunch-casa-lalla-takerkoust-beldi-day-trip.webp"
            alt="Calamars grillés aux herbes, citron et salade de tomates cerises servis sur une table en bois ensoleillée à Casa Lalla Takerkoust, le déjeuner idéal depuis le Beldi Country Club"
            title="Déjeuner Méditerranéen Frais à Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-[50%_75%] group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Gastronomie fraîche au bord de {"l'eau"}: calamars grillés à la
            méditerranéenne, salades croquantes et vin frais face au lac
          </div>
        </div>
      </div>

      {/* Section 1: Le trajet sur la Route du Barrage */}
      <section className="my-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          25 Minutes sur la Route du Barrage : Des Jardins de Roses au Haut
          Atlas
        </h2>
        <p>
          L&apos;un des privilèges rares accordés aux résidents du{" "}
          <a
            href="https://beldicountryclub.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors"
          >
            Beldi Country Club Marrakech
          </a>{" "}
          tient dans sa situation géographique privilégiée. Situé au Kilomètre 6
          de la Route du Barrage, le Beldi est déjà positionné au sud de
          l&apos;agglomération de Marrakech. Tandis que les voyageurs logés dans
          les riads de la Médina ou les palaces de l&apos;Hivernage doivent
          affronter les ronds-points encombrés et les feux tricolores du centre,
          les hôtes du Beldi ont un accès direct et instantané aux paysages
          ouverts de la campagne marocaine.
        </p>
        <p>
          Pour rallier Casa Lalla Takerkoust, l&apos;itinéraire est d&apos;une
          simplicité absolue : il suffit de quitter les grilles du Beldi et de
          poursuivre plein sud sur la R212. En quelques minutes à peine, les
          dernières villas résidentielles s&apos;effacent au profit de plaines
          agricoles ondulées bordées d&apos;eucalyptus géants et
          d&apos;oliveraies argentées. Au fur et à mesure que vous roulez sur un
          asphalte parfaitement entretenu, la chaîne du Haut Atlas se déploie
          devant vous, ses sommets couronnés de neige se découpant avec netteté
          sur l&apos;azur marocain.
        </p>
        <p>
          Vers le Kilomètre 28, la route s&apos;élève doucement à travers les
          premières crêtes lunaires de pierre marquant la lisière du désert
          d&apos;Agafay. Puis, dans une soudaine ouverture de l&apos;horizon, la
          nappe turquoise éclatante du lac Lalla Takerkoust surgit à vos yeux.
          Le trajet dure tout au plus 25 à 30 minutes, que vous soyez au volant
          de votre véhicule de location, à bord d&apos;un taxi recommandé par la
          conciergerie du Beldi, ou d&apos;un van privé organisé par
          l&apos;équipe de Casa Lalla.
        </p>
      </section>

      {/* Section 2: Votre Programme d'Après-Midi */}
      <section className="my-16 space-y-8 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          Votre Programme d&apos;Après-Midi à Casa Lalla Takerkoust
        </h2>
        <p>
          Si la roseraie du Beldi offre le décor rêvé pour une matinée paisible
          au milieu des senteurs florales, l&apos;après-midi appelle l&apos;air
          vivifiant de l&apos;eau, la brise du lac et une gastronomie solaire.
          Voici le déroulement idéal d&apos;une après-midi réussie :
        </p>

        {/* Chronologie de l'itinéraire */}
        <div className="space-y-8 my-8">
          {/* Étape 1: 12h30 */}
          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs transition-all duration-300 hover:border-casa-scarlet/35">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <span className="text-xs uppercase tracking-[0.25em] font-light text-casa-white bg-casa-scarlet px-3.5 py-1 rounded-full w-fit">
                12h30 • Déjeuner Panoramique
              </span>
              <span className="text-sm font-light text-casa-black/60 italic">
                Terrasse au Bord de l&apos;Eau &amp; Pergolas Ombragées
              </span>
            </div>
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-scarlet mb-3">
              12h30 – Déjeuner les Pieds dans l&apos;Eau Face au Haut Atlas
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal mb-4">
              Dès votre arrivée à Casa Lalla Takerkoust, vous prenez place sur
              la terrasse en bois dressée au-dessus de l&apos;eau. Protégée par
              des voiles d&apos;ombrage et de somptueux bougainvilliers en
              fleurs, votre table domine le miroir turquoise du lac, avec les
              cimes majestueuses du Toubkal en ligne de mire.
            </p>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              La carte célèbre la fraîcheur des côtes méditerranéennes et la
              générosité du terroir marocain. Au menu : loups de mer et dorades
              royales grillés au feu de bois, tagines d&apos;agneau confits aux
              figues caramélisées, carpaccio de poulpe mariné aux agrumes,
              burrata crémeuse à l&apos;huile d&apos;olive vierge locale et
              généreux mezzés de saison à partager. Accompagné d&apos;un vin
              blanc Guerrouane très frais ou d&apos;un rosé gris marocain bien
              frappé, ce déjeuner se savoure sans hâte, bercé par le clapotis de
              l&apos;eau.
            </p>
          </div>

          {/* Étape 2: 15h00 */}
          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs transition-all duration-300 hover:border-casa-scarlet/35">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <span className="text-xs uppercase tracking-[0.25em] font-light text-casa-white bg-casa-scarlet px-3.5 py-1 rounded-full w-fit">
                15h00 • Aventures Lac &amp; Désert
              </span>
              <span className="text-sm font-light text-casa-black/60 italic">
                Jet-Ski, Bateau Privé &amp; Quads à Agafay
              </span>
            </div>
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-scarlet mb-3">
              15h00 – Sensations sur le Lac &amp; Aventures à Agafay
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal mb-4">
              Après ce festin, troquez la passivité des transats de piscine
              contre une dose bienvenue d&apos;émotion et d&apos;air pur. Casa
              Lalla met à votre disposition les plus belles activités nautiques
              et désertiques de la région :
            </p>
            <ul className="space-y-3 text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal list-disc list-inside">
              <li>
                <strong className="text-casa-scarlet font-normal">
                  Jet-Ski Haute Puissance :
                </strong>{" "}
                Fendez les eaux calmes du barrage de Lalla Takerkoust sur un
                jet-ski de dernière génération. Dessinez de larges courbes dans
                les criques sauvages, avec l&apos;Atlas majestueux pour témoin.
              </li>
              <li>
                <strong className="text-casa-scarlet font-normal">
                  Balade Privée en Bateau :
                </strong>{" "}
                Embarquez pour une traversée intime du lac en ponton ou barque
                en bois pour découvrir les berges sauvages, observer les oiseaux
                migrateurs et contempler les contrastes entre l&apos;eau et le
                désert.
              </li>
              <li>
                <strong className="text-casa-scarlet font-normal">
                  Randonnée en Quad &amp; Buggy à Agafay :
                </strong>{" "}
                Puisque Casa Lalla borde immédiatement les collines de pierre
                d&apos;Agafay, partez avec un guide professionnel explorer les
                pistes lunaires et les canyons d&apos;Agafay avant de revenir
                vous rafraîchir au bord du lac.
              </li>
              <li>
                <strong className="text-casa-scarlet font-normal">
                  Transats et Daybeds au Bord de l&apos;Eau :
                </strong>{" "}
                Si votre seule envie est le farniente absolu, installez-vous sur
                nos lits de repos au bord de l&apos;eau avec service de
                serviettes et cocktails dédiés.
              </li>
            </ul>
          </div>

          {/* Étape 3: 17h30 */}
          <div className="bg-casa-white/80 p-6 sm:p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs transition-all duration-300 hover:border-casa-scarlet/35">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <span className="text-xs uppercase tracking-[0.25em] font-light text-casa-white bg-casa-scarlet px-3.5 py-1 rounded-full w-fit">
                17h30 • Rituel du Coucher de Soleil
              </span>
              <span className="text-sm font-light text-casa-black/60 italic">
                Mixologie Signature &amp; Ambiance Musicale Boho
              </span>
            </div>
            <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-scarlet mb-3">
              17h30 – Le Rituel du Coucher de Soleil &amp; Golden Hour
            </h3>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal mb-4">
              Alors que les day passes des hôtels urbains touchent à leur fin en
              fin d&apos;après-midi, Casa Lalla Takerkoust atteint son apogée
              magique. Entre 17h30 et 19h00, la lumière marocaine se
              métamorphose en un festival d&apos;or, de bronze et de pourpre. Le
              lac devient un miroir sans rides reflétant les cimes scintillantes
              de l&apos;Atlas.
            </p>
            <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal">
              Notre DJ résident distille des sonorités organic house et
              downtempo mélodique, instaurant une atmosphère digne des plus
              beaux beach clubs de Mykonos ou d&apos;Ibiza. Autour du bar en
              bois sculpté ou sur les sofas en lin, dégustez nos créations de
              cocktails botaniques infusés au thym sauvage, au romarin frais et
              aux agrumes du terroir. Lorsque les premières étoiles
              s&apos;allument, vous regagnez le Beldi Country Club en 25 minutes
              de route paisible, l&apos;esprit émerveillé et comblé.
            </p>
          </div>
        </div>
      </section>

      {/* Grille d'images 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/beldi-country-club-marrakech-excursion-casa-lalla-takerkoust-sunlit-courtyard.webp"
            alt="Cour ensoleillée encadrée d'une arche blanche avec chaises turquoise, grands cactus et arbres en fleurs à Casa Lalla Takerkoust, excursion depuis le Beldi Country Club"
            title="Cour Méditerranéenne Ensoleillée à Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Casa Lalla Takerkoust : arches blanches, cactus majestueux et charme
            méditerranéen baigné de soleil au bord du lac
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/casa-lalla-takerkoust-menu-route-du-barrage-lunch-beldi-country-club.webp"
            alt="Menu en bois de Casa Lalla Takerkoust ouvert à côté de verres à vin et d'assiettes en céramique sous le soleil, accueillant les visiteurs venus du Beldi Country Club"
            title="La Carte du Restaurant Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-[50%_80%] group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Saveurs choisies : des classiques marocains aux assiettes
            méditerranéennes à partager, pensés pour de longs après-midis au
            bord de {"l'eau"}
          </div>
        </div>
      </div>

      {/* Section 3: Prolonger la Magie - L'Hôtel Rural */}
      <section className="my-14 space-y-6 text-xl sm:text-2xl font-normal leading-relaxed text-casa-black/90">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          Prolonger la Magie : L&apos;Hôtel Rural Casa Lalla Takerkoust
        </h2>
        <p>
          Pour bon nombre de voyageurs venus du Beldi Country Club pour un
          simple après-midi, quelques heures au bord du lac se révèlent bien
          trop courtes. Une fois captivé par le silence de l&apos;eau, la pureté
          de l&apos;air montagnard et l&apos;intensité des ciels étoilés où
          brille la Voie Lactée, quitter les lieux relève du déchirement.
        </p>
        <p>
          C&apos;est précisément pour prolonger cette expérience qu&apos;a été
          pensé l&apos;
          <Link
            href="/fr/rural-hotel"
            className="text-casa-scarlet underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors"
          >
            Hôtel Rural Casa Lalla Takerkoust
          </Link>
          . Composé de seulement neuf chambres et suites de charme, cet hôtel
          intimiste se dresse directement sur les berges du lac. Chaque suite
          offre des murs enduits de tadelakt artisanal blanc, une terrasse
          privée avec vue panoramique sur l&apos;eau, des tapis berbères tissés
          à la main et une literie de grand confort.
        </p>
        <p>
          De plus en plus de voyageurs avertis font le choix d&apos;équilibrer
          leur séjour à Marrakech : deux ou trois nuits au cœur de la roseraie
          et des ateliers d&apos;artisanat du Beldi Country Club, puis un saut
          de 25 minutes sur la route du Barrage pour achever leur périple
          marocain les pieds dans l&apos;eau à Casa Lalla Takerkoust. Une
          combinaison harmonieuse entre le charme bucolique des jardins et la
          splendeur sauvage du lac.
        </p>
      </section>

      {/* Grille d'images 3 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/casa-lalla-takerkoust-twilight-dinner-route-du-barrage-beldi-country-club.webp"
            alt="Grande table en bois illuminée de lampes chaudes au crépuscule sous les arches blanches de Casa Lalla Takerkoust, sur la route du Barrage depuis le Beldi Country Club"
            title="Dîner au Crépuscule à Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Crépuscule sur la terrasse : lumières tamisées et dîners paisibles
            au bord du lac lorsque le ciel de {"l'Atlas s'assombrit"}
          </div>
        </div>
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-casa-scarlet/15 shadow-xs group">
          <Image
            src="/images/romantic-evening-table-casa-lalla-takerkoust-near-beldi-country-club.webp"
            alt="Vue plongeante sur une table intime pour deux avec sets tressés et chaises en rotin éclairée d'une lampe chaude à Casa Lalla Takerkoust, près du Beldi Country Club Marrakech"
            title="Table Romantique le Soir à Casa Lalla Takerkoust"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-casa-black/50 backdrop-blur-[3px] p-4 text-casa-white text-base font-light italic tracking-wide">
            Ambiance nocturne intime : sets tressés, lueur ambrée et dîner
            romantique au bord de {"l'eau"} sous les étoiles
          </div>
        </div>
      </div>

      {/* Section 4: Maillage Interne Silo */}
      <section className="my-14 bg-casa-white/80 p-8 rounded-2xl border border-casa-scarlet/15 shadow-xs">
        <h3 className="font-cormorant italic font-normal text-2xl sm:text-2.5xl text-casa-scarlet mb-3">
          Vous Hésitez Entre les Deux Day Passes ?
        </h3>
        <p className="text-base sm:text-xl text-casa-black/85 leading-relaxed font-normal mb-4">
          Vous souhaitez comparer en détail l&apos;expérience du Beldi Country
          Club et celle de Casa Lalla Takerkoust ? Consultez notre comparatif
          complet :
        </p>
        <Link
          href="/fr/blog/beldi-country-club-day-pass-vs-casa-lalla-takerkoust"
          className="inline-flex items-center gap-2 text-casa-scarlet font-medium text-lg underline decoration-casa-scarlet/40 underline-offset-4 hover:decoration-casa-scarlet transition-colors"
        >
          Day Pass Beldi Country Club vs Casa Lalla Takerkoust : Lequel Choisir
          ? &rarr;
        </Link>
      </section>

      {/* Section 5: Foire Aux Questions (FAQ) */}
      <section className="my-16">
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-3.5xl text-casa-black mb-6 tracking-tight">
          Questions Fréquentes (Beldi Country Club vers Lac Lalla Takerkoust)
        </h2>
        <div className="space-y-4">
          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              Quelle est la durée du trajet entre le Beldi Country Club
              Marrakech et Casa Lalla Takerkoust ?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Le trajet dure environ 25 à 30 minutes. Le Beldi Country Club
              étant déjà situé au Kilomètre 6 sur la Route du Barrage (R212),
              vous êtes déjà en dehors du trafic dense du centre-ville. Vous
              continuez simplement tout droit vers le sud sur la même route sans
              aucune bifurcation jusqu&apos;à apercevoir les rives du lac Lalla
              Takerkoust.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              La conciergerie du Beldi Country Club peut-elle organiser un
              transfert privé vers le lac Lalla Takerkoust ?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Oui, la conciergerie de l&apos;hôtel Beldi Country Club peut
              réserver un véhicule avec chauffeur privé ou un taxi de confiance
              pour vous conduire à Casa Lalla Takerkoust. De même, le service de
              conciergerie de Casa Lalla peut coordonner votre prise en charge
              directement au portail du Beldi et assurer votre retour en fin de
              soirée.
            </p>
          </div>

          <div className="bg-casa-white/80 p-6 rounded-2xl border border-casa-scarlet/15 shadow-2xs">
            <h3 className="font-cormorant italic font-normal text-xl sm:text-2xl text-casa-scarlet mb-2">
              Faut-il réserver sa table au bord du lac et ses activités
              nautiques à l&apos;avance ?
            </h3>
            <p className="text-base sm:text-lg font-normal text-casa-black/85 leading-relaxed">
              Oui, la réservation est fortement recommandée, tout
              particulièrement pour les tables en première ligne de terrasse
              durant le service du midi (12h30 à 15h00) et les week-ends. Les
              activités nautiques telles que le jet-ski et les sorties guidées
              en quad dans le désert d&apos;Agafay disposent d&apos;un nombre de
              places limité afin de garantir un encadrement personnalisé et en
              toute sécurité.
            </p>
          </div>
        </div>
      </section>

      {/* Bloc CTA de Conversion */}
      <section className="my-16 bg-casa-scarlet rounded-3xl p-8 sm:p-12 text-casa-white shadow-md text-center font-cormorant">
        <span className="uppercase text-xs font-light tracking-[0.25em] text-casa-white/80 border border-casa-white/20 px-4 py-1.5 rounded-full inline-block mb-4 backdrop-blur-[3px] bg-casa-black/20">
          Excursion Route du Barrage
        </span>
        <h2 className="font-cormorant italic font-normal text-2xl sm:text-3xl md:text-4xl text-casa-white mb-4 tracking-tight">
          Prêt à Suivre la Route du Barrage jusqu&apos;au Lac ?
        </h2>
        <p className="text-base sm:text-lg font-light text-casa-white/90 max-w-2xl mx-auto mb-8 leading-relaxed tracking-wider">
          Sublimez votre séjour au Beldi Country Club en vous offrant une
          escapade sans effort de 25 minutes vers Casa Lalla Takerkoust.
          Réservez votre table au bord de l&apos;eau, votre session de jet-ski
          ou votre excursion en quad dès aujourd&apos;hui.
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
            Découvrir le Jet-Ski &amp; les Quads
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
            href="/fr/rural-hotel"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Hôtel Rural &amp; Suites &rarr;
          </Link>
          <Link
            href="/fr/blog/beldi-country-club-day-pass-vs-casa-lalla-takerkoust"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Comparatif Day Pass Beldi &rarr;
          </Link>
          <Link
            href="/fr/blog/excursion-selman-marrakech-casa-lalla-takerkoust"
            className="hover:text-casa-white transition-colors underline decoration-casa-white/30 underline-offset-4"
          >
            Excursion Selman Marrakech &rarr;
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
