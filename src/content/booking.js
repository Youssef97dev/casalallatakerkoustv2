import { siteConfig } from "@/data/siteConfig";

export const BOOKING_URLS = {
  en: "https://casalallatakerkoust.com/booking/",
  fr: "https://casalallatakerkoust.com/fr/reservation/",
};

export const BOOKING_PATHS = {
  en: "/booking/",
  fr: "/fr/reservation/",
};

const buildBookingJsonLd = ({
  locale,
  url,
  description,
  homeLabel,
  homeUrl,
  pageLabel,
  reservationName,
}) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Restaurant", "Resort"],
      "@id": `${url}#venue`,
      name: siteConfig.name,
      url,
      image: [
        "https://casalallatakerkoust.com/images/restaurant-casa-lalla-takerkoust-terrace-lake-view.webp",
        "https://casalallatakerkoust.com/images/agafay-desert-pool-ibiza-vibe-marrakech.webp",
        "https://casalallatakerkoust.com/images/sunset-golden-hour-hotel-rural-lalla-takerkoust.webp",
      ],
      description,
      telephone: siteConfig.phone,
      email: siteConfig.email,
      priceRange: "$$$",
      servesCuisine:
        locale === "fr"
          ? ["Marocaine", "Méditerranéenne"]
          : ["Moroccan", "Mediterranean"],
      acceptsReservations: url,
      menu:
        locale === "fr"
          ? "https://casalallatakerkoust.com/fr/menu/"
          : "https://casalallatakerkoust.com/menu/",
      address: {
        "@type": "PostalAddress",
        streetAddress: `${siteConfig.address.street}, Route d'Amizmiz`,
        addressLocality: siteConfig.address.locality,
        addressRegion: siteConfig.address.region,
        postalCode: siteConfig.address.postalCode,
        addressCountry: "MA",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: siteConfig.geo.latitude,
        longitude: siteConfig.geo.longitude,
      },
      openingHoursSpecification: [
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
      ],
      sameAs: [
        siteConfig.instagramUrl,
        siteConfig.mapsUrl,
        siteConfig.tripadvisorUrl,
      ],
      potentialAction: {
        "@type": "ReserveAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: url,
          inLanguage: locale,
          actionPlatform: [
            "https://schema.org/DesktopWebPlatform",
            "https://schema.org/MobileWebPlatform",
          ],
        },
        result: {
          "@type": "Reservation",
          name: reservationName,
        },
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: homeLabel,
          item: homeUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: pageLabel,
        },
      ],
    },
  ],
});

export const bookingContent = {
  en: {
    locale: "en",
    htmlLang: "en",
    path: BOOKING_PATHS.en,
    altPath: BOOKING_PATHS.fr,
    meta: {
      title:
        "Book Casa Lalla Takerkoust | Lakefront Dining & Stays Near Marrakech",
      description:
        "Book your lakeside lunch, pool day pass, boutique stay, or private event at Casa Lalla Takerkoust on Route d'Amizmiz, 35–40 min from Marrakech. Direct booking, no hidden fees.",
      canonical: BOOKING_URLS.en,
      ogLocale: "en_US",
      ogLocaleAlternate: "fr_FR",
      ogImage:
        "https://casalallatakerkoust.com/images/restaurant-casa-lalla-takerkoust-terrace-lake-view.webp",
      ogImageAlt:
        "Lakefront dining terrace at Casa Lalla Takerkoust overlooking Lake Lalla Takerkoust and the Atlas Mountains",
    },
    jsonLd: buildBookingJsonLd({
      locale: "en",
      url: BOOKING_URLS.en,
      description:
        "Direct online reservation page for Casa Lalla Takerkoust: lakefront restaurant lunch, pool day pass, 9-room rural hotel stays, and private events at Lake Lalla Takerkoust near Marrakech.",
      homeLabel: "Home",
      homeUrl: "https://casalallatakerkoust.com/",
      pageLabel: "Booking",
      reservationName: "Casa Lalla Takerkoust Reservation",
    }),
    editorial: {
      eyebrow: "Direct Reservations • Lake Lalla Takerkoust",
      h1: "Book Your Experience at Casa Lalla Takerkoust, Near Marrakech",
      lead: "Reserve your lakefront table, poolside day pass, rural hotel stay, or private gathering in a few calm steps. Every request is reviewed directly by our on-site hospitality team.",
      reassuranceBadge:
        "Prompt personal confirmation by our team — direct booking with no hidden fees.",
      gallery: [
        {
          src: "https://casalallatakerkoust.com/images/casa-lalla-takerkoust-evening-dinner-pergola-marrakech.webp",
          alt: "Warmly lit evening dining area under a wooden pergola with round tables and trees at Casa Lalla Takerkoust near Marrakech",
          title: "Casa Lalla Takerkoust — Evening Dinner Under the Pergola",
          caption:
            "Intimate dinners beneath the pergola as twilight settles over the lake",
        },
        {
          src: "https://casalallatakerkoust.com/images/casa-lalla-takerkoust-lakefront-terrace-dining-marrakech.webp",
          alt: "Outdoor dining terrace with scalloped sage-green umbrellas overlooking Lake Lalla Takerkoust at Casa Lalla Takerkoust near Marrakech",
          title: "Casa Lalla Takerkoust — Lakefront Terrace Restaurant & Lunch",
          caption:
            "Sun-drenched lunches facing Lake Lalla Takerkoust, ~35–40 minutes from Marrakech",
        },
        {
          src: "https://casalallatakerkoust.com/images/casa-lalla-takerkoust-table-setting-overhead-marrakech.webp",
          alt: "Overhead view of a wooden dining table set for lunch with wicker chairs beneath a sage-green canopy at Casa Lalla Takerkoust",
          title: "Casa Lalla Takerkoust — Refined Outdoor Table Setting",
          caption:
            "Relaxed Mediterranean elegance in every detail of our outdoor table",
        },
      ],
      geoTitle: "Practical Details & Direct Access",
      details: {
        locationLabel: "Location",
        locationValue:
          "Lake Lalla Takerkoust, Route d'Amizmiz (~35–40 min from Marrakech)",
        mapsCta: "Open in Google Maps",
        hoursLabel: "Restaurant & Day Hours",
        hoursValue: `${siteConfig.hours.daysEn}, ${siteConfig.hours.formattedEn}`,
        hoursSubnote:
          "Hotel check-in & sunset private events arranged directly with our concierge.",
        contactLabel: "Direct Concierge",
        whatsappCta: "Chat on WhatsApp",
        confirmationNote:
          "No prepayment required to submit a request. Our hospitality desk confirms availability promptly by WhatsApp or email, with transparent pricing and zero hidden fees.",
      },
    },
    form: {
      cardEyebrow: "Online Reservation Request",
      cardTitle: "Tell us about your visit",
      cardSubtitle:
        "Choose your experience below and our team will confirm your booking shortly.",
      experienceLabel: "Experience Type",
      experiences: [
        {
          id: "restaurant",
          label: "Restaurant / Lunch",
          shortDesc: "Lakefront Moroccan & Mediterranean dining",
        },
        {
          id: "daypass",
          label: "Day Pass & Pool",
          shortDesc: "Poolside loungers, lunch & Atlas views",
        },
        {
          id: "stay",
          label: "Room / Stay",
          shortDesc: "9-room rural boutique hotel by the lake",
        },
        {
          id: "event",
          label: "Private Event / Group",
          shortDesc: "Weddings, celebrations & corporate retreats",
        },
      ],
      dateLabel: "Date",
      checkInLabel: "Check-in Date",
      checkOutLabel: "Check-out Date",
      timeLabel: "Preferred Time",
      arrivalWindowLabel: "Arrival Window",
      eventWindowLabel: "Event Timing",
      roomPreferenceLabel: "Room Preference (optional)",
      roomOptions: [
        { value: "Any available", label: "Any available room" },
        { value: "Standard", label: "Standard Room" },
        { value: "Standard - Lake view", label: "Standard Room — Lake View" },
      ],
      restaurantSlots: [
        { value: "12:30", label: "12:30 PM — Lunch" },
        { value: "13:00", label: "1:00 PM — Lunch" },
        { value: "13:30", label: "1:30 PM — Lunch" },
        { value: "14:00", label: "2:00 PM — Lunch" },
        { value: "14:30", label: "2:30 PM — Lunch" },
        { value: "15:00", label: "3:00 PM — Late Lunch" },
        { value: "15:30", label: "3:30 PM — Late Lunch" },
        { value: "16:00", label: "4:00 PM — Afternoon Table" },
        { value: "16:30", label: "4:30 PM — Golden Hour" },
        { value: "17:00", label: "5:00 PM — Golden Hour" },
        { value: "17:30", label: "5:30 PM — Sunset" },
        { value: "18:00", label: "6:00 PM — Sunset" },
        { value: "18:30", label: "6:30 PM — Dinner" },
        { value: "19:00", label: "7:00 PM — Dinner" },
      ],
      dayPassSlots: [
        {
          value: "11:00 - 12:00",
          label: "11:00 AM – 12:00 PM (Morning Arrival)",
        },
        {
          value: "12:00 - 13:00",
          label: "12:00 PM – 1:00 PM (Midday Arrival)",
        },
        { value: "13:00 - 14:00", label: "1:00 PM – 2:00 PM (Lunch & Pool)" },
        { value: "14:00 - 15:00", label: "2:00 PM – 3:00 PM (Afternoon Pool)" },
      ],
      eventSlots: [
        { value: "Daytime / Lunch", label: "Daytime / Lakefront Lunch" },
        { value: "Sunset & Cocktails", label: "Sunset & Cocktails" },
        {
          value: "Full-Day Privatization",
          label: "Full-Day Venue Privatization",
        },
        { value: "Evening Reception", label: "Evening Reception / Dinner" },
      ],
      guestsLabel: "Number of Guests",
      adultsLabel: "Adults",
      childrenLabel: "Children",
      decreaseAria: "Decrease",
      increaseAria: "Increase",
      fullNameLabel: "Full Name",
      fullNamePlaceholder: "e.g., Sarah El Mansouri",
      emailLabel: "Email Address",
      emailPlaceholder: "you@example.com",
      phoneLabel: "Phone / WhatsApp Number",
      phonePlaceholder: "+212 6XX XXX XXX",
      phoneHelper:
        "Include your country code for faster WhatsApp confirmation.",
      notesLabel: "Special Requests / Dietary Notes",
      notesOptional: "(optional)",
      notesPlaceholder:
        "Allergies, vegetarian or halal preferences, celebration occasion, terrace seating request, transfer inquiry...",
      submitLabel: "Request Reservation",
      submittingLabel: "Sending your request...",
      privacyNote:
        "Your details are used solely to confirm your reservation. Read our",
      privacyLinkLabel: "Privacy Policy",
      privacyHref: "/privacy-policy/",
      errors: {
        dateRequired: "Please select a date for your visit.",
        datePast: "Please choose today or an upcoming date.",
        checkOutRequired: "Please select a check-out date.",
        checkOutBeforeCheckIn:
          "Check-out date must be at least one day after check-in.",
        timeRequired: "Please select a preferred time or arrival window.",
        adultsMin: "Please include at least 1 adult guest.",
        fullNameRequired: "Please enter your full name.",
        emailRequired: "Please enter your email address.",
        emailInvalid: "Please enter a valid email address.",
        phoneRequired: "Please enter your phone or WhatsApp number.",
        phoneInvalid:
          "Please enter a valid phone number including country code.",
        serverError:
          "We could not reach our reservation server right now. You can send your filled request directly via WhatsApp below so our team receives it immediately.",
      },
      confirmation: {
        eyebrow: "Request Received",
        title: "Thank you — your reservation request is with our team",
        subtitle:
          "We have received your details and will confirm availability promptly via WhatsApp or email. No hidden fees, no obligation until confirmed.",
        summaryTitle: "Request Summary",
        experienceRow: "Experience",
        dateRow: "Date",
        datesRow: "Stay Dates",
        timeRow: "Time / Window",
        roomRow: "Room Preference",
        guestsRow: "Guests",
        guestRow: "Guest Name",
        contactRow: "Contact",
        notesRow: "Notes",
        whatsappButton: "Send via WhatsApp",
        whatsappHint:
          "Want an even faster response? Tap below to send this exact summary to our WhatsApp concierge.",
        newRequestButton: "Make Another Request",
        whatsappMessageHeader:
          "Hello Casa Lalla Takerkoust, I would like to confirm my reservation request:",
      },
      mobileStickyCta: "Book Now",
      mobileStickySub: "Direct booking • Instant request",
    },
  },
  fr: {
    locale: "fr",
    htmlLang: "fr",
    path: BOOKING_PATHS.fr,
    altPath: BOOKING_PATHS.en,
    meta: {
      title:
        "Réserver Casa Lalla Takerkoust | Restaurant & Séjour au Lac, Marrakech",
      description:
        "Réservez votre déjeuner au bord du lac, day pass piscine, séjour à l'hôtel rural ou événement privé à Casa Lalla Takerkoust, Route d'Amizmiz près de Marrakech. Réservation directe.",
      canonical: BOOKING_URLS.fr,
      ogLocale: "fr_FR",
      ogLocaleAlternate: "en_US",
      ogImage:
        "https://casalallatakerkoust.com/images/restaurant-casa-lalla-takerkoust-terrace-lake-view.webp",
      ogImageAlt:
        "Terrasse du restaurant Casa Lalla Takerkoust face au lac Lalla Takerkoust et aux montagnes de l'Atlas près de Marrakech",
    },
    jsonLd: buildBookingJsonLd({
      locale: "fr",
      url: BOOKING_URLS.fr,
      description:
        "Page officielle de réservation directe pour Casa Lalla Takerkoust : déjeuner au bord du lac, day pass piscine, hôtel rural de 9 chambres et événements privés au lac Lalla Takerkoust près de Marrakech.",
      homeLabel: "Accueil",
      homeUrl: "https://casalallatakerkoust.com/fr/",
      pageLabel: "Réservation",
      reservationName: "Réservation Casa Lalla Takerkoust",
    }),
    editorial: {
      eyebrow: "Réservation Directe • Lac Lalla Takerkoust",
      h1: "Réservez votre expérience à Casa Lalla Takerkoust, près de Marrakech",
      lead: "Réservez votre table face au lac, votre day pass piscine, votre séjour à l’hôtel rural ou votre réception privée en toute simplicité. Chaque demande est traitée directement par notre équipe sur place.",
      reassuranceBadge:
        "Confirmation rapide par notre équipe — réservation directe, sans frais cachés.",
      gallery: [
        {
          src: "https://casalallatakerkoust.com/images/casa-lalla-takerkoust-evening-dinner-pergola-marrakech.webp",
          alt: "Espace de dîner chaleureusement illuminé sous une pergola en bois avec tables rondes et arbres à Casa Lalla Takerkoust près de Marrakech",
          title: "Casa Lalla Takerkoust — Dîner en Soirée sous la Pergola",
          caption:
            "Dîners intimistes sous la pergola lorsque le crépuscule s'installe sur le lac",
        },
        {
          src: "https://casalallatakerkoust.com/images/casa-lalla-takerkoust-lakefront-terrace-dining-marrakech.webp",
          alt: "Terrasse de restaurant en plein air avec parasols festonnés vert sauge donnant sur le lac Lalla Takerkoust à Casa Lalla Takerkoust près de Marrakech",
          title:
            "Casa Lalla Takerkoust — Restaurant & Déjeuner en Terrasse Face au Lac",
          caption:
            "Déjeuners baignés de soleil face au lac Lalla Takerkoust, à ~35–40 minutes de Marrakech",
        },
        {
          src: "https://casalallatakerkoust.com/images/casa-lalla-takerkoust-table-setting-overhead-marrakech.webp",
          alt: "Vue plongeante sur une table en bois dressée pour le déjeuner avec chaises en osier sous un auvent vert sauge à Casa Lalla Takerkoust",
          title: "Casa Lalla Takerkoust — Art de la Table Raffiné en Plein Air",
          caption:
            "Une élégance méditerranéenne décontractée dans chaque détail de notre table en plein air",
        },
      ],
      geoTitle: "Informations Pratiques & Accès Direct",
      details: {
        locationLabel: "Localisation",
        locationValue:
          "Lac Lalla Takerkoust, Route d'Amizmiz (~35–40 min de Marrakech)",
        mapsCta: "Ouvrir dans Google Maps",
        hoursLabel: "Horaires du Restaurant",
        hoursValue: `${siteConfig.hours.daysFr}, ${siteConfig.hours.formattedFr}`,
        hoursSubnote:
          "Arrivées à l'hôtel rural et événements privés au coucher du soleil organisés avec notre conciergerie.",
        contactLabel: "Conciergerie Directe",
        whatsappCta: "Écrire sur WhatsApp",
        confirmationNote:
          "Aucun prépaiement requis pour envoyer votre demande. Notre équipe confirme rapidement la disponibilité par WhatsApp ou e-mail, en toute transparence et sans frais cachés.",
      },
    },
    form: {
      cardEyebrow: "Demande de Réservation en Ligne",
      cardTitle: "Préparez votre venue",
      cardSubtitle:
        "Sélectionnez votre expérience ci-dessous ; notre équipe vous répondra rapidement.",
      experienceLabel: "Type d'expérience",
      experiences: [
        {
          id: "restaurant",
          label: "Restaurant / Déjeuner",
          shortDesc: "Cuisine marocaine & méditerranéenne face au lac",
        },
        {
          id: "daypass",
          label: "Day Pass & Piscine",
          shortDesc: "Transats au bord de l'eau, déjeuner & vue Atlas",
        },
        {
          id: "stay",
          label: "Chambre / Séjour",
          shortDesc: "Hôtel rural intimiste de 9 chambres au lac",
        },
        {
          id: "event",
          label: "Événement Privé / Groupe",
          shortDesc: "Mariages, célébrations & séminaires privés",
        },
      ],
      dateLabel: "Date souhaitée",
      checkInLabel: "Date d'arrivée",
      checkOutLabel: "Date de départ",
      timeLabel: "Horaire souhaité",
      arrivalWindowLabel: "Créneau d'arrivée",
      eventWindowLabel: "Moment de l'événement",
      roomPreferenceLabel: "Préférence de chambre (optionnel)",
      roomOptions: [
        { value: "Au choix selon disponibilité", label: "Selon disponibilité" },
        { value: "Standard", label: "Chambre Standard" },
        {
          value: "Standard - Vue Lac",
          label: "Chambre Standard — Vue Lac",
        },
      ],
      restaurantSlots: [
        { value: "12:30", label: "12h30 — Déjeuner" },
        { value: "13:00", label: "13h00 — Déjeuner" },
        { value: "13:30", label: "13h30 — Déjeuner" },
        { value: "14:00", label: "14h00 — Déjeuner" },
        { value: "14:30", label: "14h30 — Déjeuner" },
        { value: "15:00", label: "15h00 — Déjeuner tardif" },
        { value: "15:30", label: "15h30 — Déjeuner tardif" },
        { value: "16:00", label: "16h00 — Table de l'après-midi" },
        { value: "16:30", label: "16h30 — Heure dorée" },
        { value: "17:00", label: "17h00 — Heure dorée" },
        { value: "17:30", label: "17h30 — Coucher de soleil" },
        { value: "18:00", label: "18h00 — Coucher de soleil" },
        { value: "18:30", label: "18h30 — Dîner" },
        { value: "19:00", label: "19h00 — Dîner" },
      ],
      dayPassSlots: [
        { value: "11:00 - 12:00", label: "11h00 – 12h00 (Arrivée matinale)" },
        { value: "12:00 - 13:00", label: "12h00 – 13h00 (Arrivée midi)" },
        { value: "13:00 - 14:00", label: "13h00 – 14h00 (Déjeuner & Piscine)" },
        { value: "14:00 - 15:00", label: "14h00 – 15h00 (Après-midi Piscine)" },
      ],
      eventSlots: [
        { value: "Journée / Déjeuner", label: "Journée / Déjeuner au lac" },
        {
          value: "Coucher de soleil & Cocktails",
          label: "Coucher de soleil & Cocktails",
        },
        {
          value: "Privatisation Journée",
          label: "Privatisation Journée Complète",
        },
        { value: "Réception en Soirée", label: "Réception / Dîner en Soirée" },
      ],
      guestsLabel: "Nombre de convives",
      adultsLabel: "Adultes",
      childrenLabel: "Enfants",
      decreaseAria: "Diminuer",
      increaseAria: "Augmenter",
      fullNameLabel: "Nom complet",
      fullNamePlaceholder: "ex. Yasmine Benali",
      emailLabel: "Adresse e-mail",
      emailPlaceholder: "vous@exemple.com",
      phoneLabel: "Téléphone / WhatsApp",
      phonePlaceholder: "+212 6XX XXX XXX",
      phoneHelper:
        "Indiquez votre indicatif pays pour une confirmation rapide sur WhatsApp.",
      notesLabel: "Demandes particulières / Régimes alimentaires",
      notesOptional: "(optionnel)",
      notesPlaceholder:
        "Allergies, préférences végétariennes, occasion spéciale, table en terrasse, besoin de transfert depuis Marrakech...",
      submitLabel: "Demander une réservation",
      submittingLabel: "Envoi de votre demande...",
      privacyNote:
        "Vos informations servent uniquement à traiter votre réservation. Consulter notre",
      privacyLinkLabel: "Politique de Confidentialité",
      privacyHref: "/fr/politique-de-confidentialite/",
      errors: {
        dateRequired: "Veuillez sélectionner une date pour votre venue.",
        datePast: "Veuillez choisir la date du jour ou une date ultérieure.",
        checkOutRequired: "Veuillez sélectionner une date de départ.",
        checkOutBeforeCheckIn:
          "La date de départ doit être postérieure à la date d'arrivée.",
        timeRequired: "Veuillez choisir un horaire ou un créneau d'arrivée.",
        adultsMin: "Veuillez indiquer au moins 1 adulte.",
        fullNameRequired: "Veuillez renseigner votre nom complet.",
        emailRequired: "Veuillez renseigner votre adresse e-mail.",
        emailInvalid: "Veuillez saisir une adresse e-mail valide.",
        phoneRequired:
          "Veuillez indiquer votre numéro de téléphone ou WhatsApp.",
        phoneInvalid: "Veuillez saisir un numéro valide avec l'indicatif pays.",
        serverError:
          "Impossible de joindre notre serveur de réservation pour le moment. Vous pouvez transmettre votre demande pré-remplie directement sur WhatsApp ci-dessous.",
      },
      confirmation: {
        eyebrow: "Demande envoyée",
        title: "Merci — votre demande a bien été transmise à notre équipe",
        subtitle:
          "Nous avons bien enregistré vos informations et vous confirmerons rapidement la disponibilité par WhatsApp ou e-mail, sans frais cachés.",
        summaryTitle: "Récapitulatif de votre demande",
        experienceRow: "Expérience",
        dateRow: "Date",
        datesRow: "Dates du séjour",
        timeRow: "Horaire / Créneau",
        roomRow: "Chambre souhaitée",
        guestsRow: "Convives",
        guestRow: "Nom",
        contactRow: "Contact",
        notesRow: "Remarques",
        whatsappButton: "Envoyer par WhatsApp",
        whatsappHint:
          "Pour une réponse encore plus rapide, transmettez ce récapitulatif directement à notre conciergerie WhatsApp.",
        newRequestButton: "Faire une autre demande",
        whatsappMessageHeader:
          "Bonjour Casa Lalla Takerkoust, je souhaite confirmer ma demande de réservation :",
      },
      mobileStickyCta: "Réserver",
      mobileStickySub: "Réservation directe • Réponse rapide",
    },
  },
};
