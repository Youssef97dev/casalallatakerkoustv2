import { siteConfig } from "@/data/siteConfig";
import { geoData } from "./geoData";

const SITE_URL = "https://casalallatakerkoust.com";

const sharedAddress = {
  "@type": "PostalAddress",
  streetAddress: `${siteConfig.address.street}, Route d'Amizmiz`,
  addressLocality: siteConfig.address.locality,
  addressRegion: siteConfig.address.region,
  postalCode: siteConfig.address.postalCode,
  addressCountry: "MA",
};

const sharedGeo = {
  "@type": "GeoCoordinates",
  latitude: siteConfig.geo.latitude,
  longitude: siteConfig.geo.longitude,
};

const sharedSameAs = [
  siteConfig.instagramUrl,
  siteConfig.mapsUrl,
  siteConfig.tripadvisorUrl,
];

const sharedHours = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: siteConfig.hours.opens,
    closes: siteConfig.hours.closes,
  },
];

export function buildBreadcrumbNode(id, items) {
  return {
    "@type": "BreadcrumbList",
    "@id": id,
    itemListElement: items.map((item, idx) => {
      const entry = {
        "@type": "ListItem",
        position: idx + 1,
        name: item.name,
      };
      if (item.url && idx < items.length - 1) {
        entry.item = item.url;
      }
      return entry;
    }),
  };
}

export function buildFaqNode(id, faqs) {
  return {
    "@type": "FAQPage",
    "@id": id,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildRestaurantSchema(locale = "en") {
  const isFr = locale === "fr";
  const url = isFr
    ? `${SITE_URL}/fr/restaurant-casa-lalla/`
    : `${SITE_URL}/restaurant-casa-lalla/`;
  const homeUrl = isFr ? `${SITE_URL}/fr/` : `${SITE_URL}/`;
  const bookingUrl = isFr ? `${SITE_URL}/fr/reservation/` : `${SITE_URL}/booking/`;
  const menuUrl = isFr ? `${SITE_URL}/fr/menu/` : `${SITE_URL}/menu/`;
  const faqs = geoData.restaurant[locale].faqs;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Restaurant",
        "@id": `${SITE_URL}/#restaurant`,
        name: siteConfig.name,
        description: isFr
          ? "Restaurant au bord du lac Lalla Takerkoust près de Marrakech : cuisine marocaine et méditerranéenne, terrasse panoramique face au Haut Atlas, salle intérieure et bar lounge."
          : "Lakefront restaurant at Barrage Lalla Takerkoust near Marrakech offering Moroccan and Mediterranean cuisine, panoramic Atlas Mountain terrace, indoor dining room, and licensed lounge bar.",
        url,
        telephone: siteConfig.phone,
        email: siteConfig.email,
        menu: menuUrl,
        acceptsReservations: bookingUrl,
        servesCuisine: isFr
          ? ["Marocaine", "Méditerranéenne"]
          : ["Moroccan", "Mediterranean"],
        priceRange: "$$$",
        image: [
          `${SITE_URL}/images/restaurant-casa-lalla-takerkoust-terrace-lake-view.webp`,
          `${SITE_URL}/images/casa-lalla-takerkoust-lake-view-terrace.webp`,
        ],
        address: sharedAddress,
        geo: sharedGeo,
        openingHoursSpecification: sharedHours,
        sameAs: sharedSameAs,
      },
      buildBreadcrumbNode(`${url}#breadcrumb`, [
        { name: isFr ? "Accueil" : "Home", url: homeUrl },
        { name: "Restaurant" },
      ]),
      buildFaqNode(`${url}#faq`, faqs),
    ],
  };
}

export function buildHotelSchema(locale = "en") {
  const isFr = locale === "fr";
  const url = isFr
    ? `${SITE_URL}/fr/rural-hotel/`
    : `${SITE_URL}/rural-hotel/`;
  const homeUrl = isFr ? `${SITE_URL}/fr/` : `${SITE_URL}/`;
  const faqs = geoData.hotel[locale].faqs;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Hotel", "LodgingBusiness"],
        "@id": `${SITE_URL}/#hotel`,
        name: isFr
          ? "Casa Lalla Takerkoust — Hôtel Rural"
          : "Casa Lalla Takerkoust — Hotel Rural",
        description: isFr
          ? "Hôtel rural intimiste de 9 chambres rétro-bohèmes au bord du lac Lalla Takerkoust près de Marrakech et du désert d'Agafay, avec piscine, petit-déjeuner inclus et restaurant face à l'Atlas."
          : "Intimate 9-room retro-bohemian rural boutique hotel overlooking Lake Lalla Takerkoust near Marrakech and the Agafay Desert, with swimming pool, complimentary poolside breakfast, and lakeside restaurant.",
        url,
        telephone: siteConfig.phone,
        email: siteConfig.email,
        numberOfRooms: 9,
        priceRange: "$$$",
        image: [
          `${SITE_URL}/images/swimming-pool-oasis-hotel-agafay-takerkoust.webp`,
          `${SITE_URL}/images/boutique-hotel-lalla-takerkoust-lake-view.webp`,
          `${SITE_URL}/images/vintage-moroccan-decor-room-marrakech-getaway.webp`,
        ],
        address: sharedAddress,
        geo: sharedGeo,
        amenityFeature: [
          {
            "@type": "LocationFeatureSpecification",
            name: isFr ? "Piscine extérieure et transats" : "Outdoor Swimming Pool & Sunbeds",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: isFr ? "Petit-déjeuner inclus" : "Complimentary Breakfast",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: isFr ? "Vue sur le lac et l'Atlas" : "Lake & Atlas Mountain Views",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: isFr ? "Accès direct au restaurant Casa Lalla" : "On-Site Lakeside Restaurant",
            value: true,
          },
        ],
        sameAs: sharedSameAs,
      },
      buildBreadcrumbNode(`${url}#breadcrumb`, [
        { name: isFr ? "Accueil" : "Home", url: homeUrl },
        { name: isFr ? "Hôtel Rural" : "Rural Hotel" },
      ]),
      buildFaqNode(`${url}#faq`, faqs),
    ],
  };
}

export function buildActivitiesSchema(locale = "en") {
  const isFr = locale === "fr";
  const url = isFr
    ? `${SITE_URL}/fr/lalla-takerkoust-activities/`
    : `${SITE_URL}/lalla-takerkoust-activities/`;
  const homeUrl = isFr ? `${SITE_URL}/fr/` : `${SITE_URL}/`;
  const faqs = geoData.activities[locale].faqs;

  const activityNames = isFr
    ? [
        "Excursion en Quad et Buggy (Lac Takerkoust & Agafay)",
        "Jet-Ski sur le Lac Lalla Takerkoust",
        "Balade à Cheval au bord du lac et dans l'Atlas",
        "Randonnée Nature et Observation",
        "Excursions dans le Désert d'Agafay",
        "Circuit à Vélo entre Agafay et le Lac",
        "Déjeuner au Lac & Détente Piscine à Casa Lalla",
      ]
    : [
        "Guided Quad & Buggy Tours (Lake Takerkoust & Agafay)",
        "Jet Skiing on Lake Lalla Takerkoust",
        "Horseback Riding by the Lake & Atlas Foothills",
        "Guided Nature Walks & Hikes",
        "Agafay Desert Excursions",
        "Scenic Bike Tours",
        "Lakeside Dining & Poolside Relaxation at Casa Lalla",
      ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        name: isFr
          ? "Activités au Lac Lalla Takerkoust & Désert d'Agafay — Casa Lalla"
          : "Lake Lalla Takerkoust & Agafay Desert Activities — Casa Lalla",
        description: isFr
          ? "Activités de plein air autour du lac Lalla Takerkoust et d'Agafay près de Marrakech : quad, buggy, jet-ski, cheval, randonnée, vélo et déjeuner face au lac."
          : "Outdoor activities at Lake Lalla Takerkoust and the Agafay Desert near Marrakech: quad biking, buggy tours, jet skiing, horseback riding, nature walks, bike tours, and lakeside dining.",
        url,
        about: {
          "@id": `${SITE_URL}/#restaurant`,
        },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: activityNames.map((name, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name,
          })),
        },
      },
      buildBreadcrumbNode(`${url}#breadcrumb`, [
        { name: isFr ? "Accueil" : "Home", url: homeUrl },
        { name: isFr ? "Activités" : "Activities" },
      ]),
      buildFaqNode(`${url}#faq`, faqs),
    ],
  };
}

export function buildEventsSchema(locale = "en") {
  const isFr = locale === "fr";
  const url = isFr
    ? `${SITE_URL}/fr/private-events/`
    : `${SITE_URL}/private-events/`;
  const homeUrl = isFr ? `${SITE_URL}/fr/` : `${SITE_URL}/`;
  const faqs = geoData.events[locale].faqs;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EventVenue",
        "@id": `${SITE_URL}/#event-venue`,
        name: isFr
          ? "Casa Lalla Takerkoust — Lieu de Mariages & Événements Privés"
          : "Casa Lalla Takerkoust — Lakeside Wedding & Private Event Venue",
        description: isFr
          ? "Lieu d'exception au bord du lac Lalla Takerkoust près de Marrakech pour mariages, anniversaires, séminaires d'entreprise et privatisations face au Haut Atlas."
          : "Lakeside private event and destination wedding venue at Barrage Lalla Takerkoust near Marrakech featuring indoor dining, panoramic lake terrace, pool lounge, and 9 boutique hotel rooms.",
        url,
        telephone: siteConfig.phone,
        email: siteConfig.email,
        image: [
          `${SITE_URL}/images/mykonos-style-architecture-marrakech-lake.webp`,
          `${SITE_URL}/images/destination-wedding-marrakech-lake-takerkoust.webp`,
          `${SITE_URL}/images/boho-chic-interior-design-marrakech-lake.webp`,
        ],
        amenityFeature: [
          {
            "@type": "LocationFeatureSpecification",
            name: isFr ? "Terrasse panoramique face au lac" : "Panoramic Lakefront Terrace",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: isFr ? "Salle de restaurant intérieure" : "Indoor Dining Room",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: isFr ? "Piscine extérieure" : "Outdoor Swimming Pool",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: isFr ? "Hôtel rural 9 chambres sur place" : "On-Site 9-Room Boutique Hotel",
            value: true,
          },
        ],
        address: sharedAddress,
        geo: sharedGeo,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: siteConfig.phone,
          email: siteConfig.email,
          contactType: isFr
            ? "Privatisation & Événements"
            : "Event Booking & Privatization",
          availableLanguage: ["English", "French"],
        },
        sameAs: sharedSameAs,
      },
      buildBreadcrumbNode(`${url}#breadcrumb`, [
        { name: isFr ? "Accueil" : "Home", url: homeUrl },
        { name: isFr ? "Événements Privés" : "Private Events" },
      ]),
      buildFaqNode(`${url}#faq`, faqs),
    ],
  };
}
