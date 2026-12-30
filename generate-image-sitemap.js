const fs = require("fs");
const path = require("path");

// Add this helper function
function escapeXML(str) {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

const DOMAIN = "https://casalallatakerkoust.com";

// Group your images by the page they actually appear on
const sitePages = [
  // --- ENGLISH PAGES ---
  {
    pageUrl: "/gallery/",
    lastmod: "2026-12-30",
    priority: "1.0",
    images: [
      {
        image:
          "/images/casa-lalla-takerkoust-4x4-transfer-entrance-marrakech.webp",
        title: "Casa Lalla Takerkoust entrance with vintage white 4x4 Defender",
        alt: "Branded white Land Rover Defender parked outside the whitewashed facade of Casa Lalla Takerkoust near Marrakech and the Agafay Desert",
      },
      {
        image:
          "/images/lake-lalla-takerkoust-atlas-mountains-view-casa-lalla.webp",
        title:
          "Panoramic view of Lake Lalla Takerkoust and the Atlas Mountains",
        alt: "Sunlit lounge chairs overlooking sparkling Lake Lalla Takerkoust and the High Atlas Mountains framed by a green umbrella at Casa Lalla Takerkoust, Morocco",
      },
      {
        image:
          "/images/casa-lalla-takerkoust-outdoor-garden-restaurant-marrakech.webp",
        title:
          "Garden restaurant seating at Casa Lalla Takerkoust, Lalla Takerkoust",
        alt: "Outdoor dining tables set with blue glassware under olive trees and blooming bougainvillea at Casa Lalla Takerkoust restaurant near Marrakech",
      },
      {
        image:
          "/images/casa-lalla-takerkoust-patio-restaurant-green-umbrellas.webp",
        title:
          "Sunlit patio dining under green umbrellas at Casa Lalla Takerkoust",
        alt: "View through a carved Moroccan wooden doorway onto the gravel dining patio with scalloped green umbrellas and rattan chairs at Casa Lalla Takerkoust, Marrakech",
      },
      {
        image:
          "/images/casa-lalla-takerkoust-shaded-terrace-dining-marrakech.webp",
        title:
          "Shaded lakeside dining terrace at Casa Lalla Takerkoust near Marrakech",
        alt: "Rustic chic shaded restaurant terrace with bamboo blinds, woven chairs, and lake views at Casa Lalla Takerkoust, Lake Lalla Takerkoust, Marrakech",
      },
      {
        image:
          "/images/artisan-cocktail-bar-lalla-takerkoust-selman-day-trip.webp",
        title: "Afternoon Cocktails at Casa Lalla Takerkoust",
        alt: "Artisanal wooden cocktail bar at Casa Lalla Takerkoust, a chic afternoon stop during a day trip from Selman Marrakech",
      },
      {
        image:
          "/images/mediterranean-restaurant-marrakech-day-pass-selman-guests.webp",
        title: "Mediterranean Lunch for Selman Guests",
        alt: "Beautifully set round table under Moroccan lanterns at Casa Lalla Takerkoust, waiting for Selman Marrakech day-trip guests",
      },
      {
        image:
          "/images/luxury-lake-view-dining-room-excursion-from-selman.webp",
        title: "Lake View Dining at Casa Lalla Takerkoust",
        alt: "Luxury indoor dining room with panoramic lake views at Casa Lalla Takerkoust, an easy drive from Selman Marrakech",
      },
      {
        image:
          "/images/waterfront-terrace-lunch-amizmiz-road-selman-marrakech.webp",
        title: "Waterfront Terrace Lunch on Amizmiz Road",
        alt: "Covered waterfront dining terrace at Casa Lalla Takerkoust, located straight down the Amizmiz road from Selman Marrakech",
      },
      {
        image:
          "/images/restaurant-casa-lalla-takerkoust-terrace-lake-view.webp",
        title: "Restaurant Terrace & Lake View — Casa Lalla Takerkoust",
        alt: "Outdoor dining table on the terrace at Casa Lalla Takerkoust restaurant with panoramic views of Lake Takerkoust and the Atlas Mountains",
      },
      {
        image:
          "/images/restaurants-marocain-casa-lalla-takerkoust-cuisine-marrakech.webp",
        title: "Refined Moroccan Cuisine — Restaurant Casa Lalla Takerkoust",
        alt: "Traditional Moroccan tagine and refined local cuisine served at Casa Lalla Takerkoust restaurant near Marrakesh",
      },
      {
        image: "/images/petit-dejeuner-piscine-hotel-lalla-takerkoust.webp",
        title: "Morning Poolside Breakfast — Casa Lalla Hotel",
        alt: "Fresh morning breakfast served by the poolside at Casa Lalla Hotel Rural overlooking Lake Takerkoust.",
      },
      {
        image: "/images/agafay-desert-accommodation-hotel-rural-oasis.webp",
        title: "Agafay Desert Accommodation Oasis",
        alt: "Casa Lalla rural oasis located where the golden dunes of the Agafay Desert meet the water.",
      },
      {
        image:
          "/images/charming-guest-room-accommodation-lalla-takerkoust.webp",
        title: "Charming Boutique Hotel Room",
        alt: "One of the 9 uniquely designed charming guest rooms at Casa Lalla Takerkoust.",
      },
      {
        image: "/images/elegant-bathroom-hotel-rural-agafay-desert.webp",
        title: "Elegant Hotel Bathroom Amenities",
        alt: "Elegant and clean guest bathroom featuring warm natural materials at Casa Lalla Hotel Rural.",
      },
      {
        image: "/images/evening-dining-access-casa-lalla-restaurant.webp",
        title: "Intimate Evening Dining Experience",
        alt: "An intimate evening dining experience set up for guests transitioning from day to night.",
      },
      {
        image:
          "/images/mediterranean-lifestyle-architecture-agafay-marrakech.webp",
        title: "Retro-Bohemian Hotel Architecture",
        alt: "Beautiful retro-bohemian architectural details embodying the Mediterranean lifestyle at the hotel.",
      },
      {
        image: "/images/poolside-breakfast-hotel-rural-lalla-takerkoust.webp",
        title: "Morning Poolside Breakfast",
        alt: "Fresh morning breakfast served gently by the poolside for guests of the boutique hotel.",
      },
      {
        image: "/images/hotel-de-charme-marrakech-chambre-retro-boheme.webp",
        title: "Boutique Hotel Room",
        alt: "Spacious retro-bohemian guest room blending vintage Moroccan warmth and understated elegance at Casa Lalla Hotel Rural.",
      },
      {
        image: "/images/romantic-night-ambiance-boutique-hotel-marrakech.webp",
        title: "Serene Nighttime Hotel Ambiance",
        alt: "Serene and welcoming nighttime ambiance at Casa Lalla, illuminated by soft retro lighting.",
      },
    ],
  },
  {
    pageUrl: "/gallery/page/2/",
    lastmod: "2026-12-30",
    priority: "0.8",
    images: [
      {
        image: "/images/scenic-window-view-accommodation-agafay-marrakech.webp",
        title: "Scenic Room Views of Nature",
        alt: "Looking out the bedroom window at the beautiful natural landscape surrounding the rural hotel.",
      },
      {
        image: "/images/shaded-guest-patio-room-view-lake-takerkoust.webp",
        title: "Relaxing Guest Patio & Terrace",
        alt: "Shaded guest patio outside the room, the perfect spot to read and disconnect near Marrakech.",
      },
      {
        image: "/images/patio-salon-boheme-hotel-marrakech-agafay.webp",
        title: "Bohemian Patio Lounge & Terrace — Casa Lalla",
        alt: "Shaded patio sofas and retro-bohemian outdoor lounge for relaxing at Casa Lalla Hotel Rural near Agafay.",
      },
      {
        image: "/images/agafay-desert-sunset-dinner-restaurant-marrakech.webp",
        title: "Agafay Sunset Dinner & Boho Lounge — Casa Lalla",
        alt: "Guests enjoying a boho sunset dinner and cocktails at Casa Lalla lounge near Agafay",
      },
      {
        image: "/images/best-restaurant-lake-lalla-takerkoust-lunch-view.webp",
        title: "Lake View Restaurant Lunch — Casa Lalla Takerkoust",
        alt: "Fresh Mediterranean lunch served on the sunny terrace overlooking Lake Lalla Takerkoust",
      },
      {
        image: "/images/best-moroccan-food-tagine-restaurant-marrakech.webp",
        title:
          "Authentic Moroccan Cuisine at Casa Lalla best restaurant in marrakech",
        alt: "Traditional gourmet Moroccan tagine served at a luxury restaurant near the Atlas Mountains",
      },
      {
        image: "/images/couples-dining-experience-restaurant-near-agafay.webp",
        title: "Romantic Couples Dining in Morocco",
        alt: "Couple enjoying a luxury romantic dinner with sunset views near the Agafay desert, Morocco",
      },
      {
        image:
          "/images/restaurant-casa-lalla-takerkoust-sunset-dining-marrakech.webp",
        title: "Sunset Dining Experience — Casa Lalla Takerkoust",
        alt: "Elegant table setting for lunch and sunset dining at Casa Lalla Takerkoust restaurant overlooking the water",
      },
      {
        image:
          "/images/luxury-rooftop-restaurant-agafay-desert-surroundings.webp",
        title: "Luxury Rooftop Lounge View in Agafay",
        alt: "Luxurious boho rooftop seating area offering panoramic views of the Agafay desert surroundings",
      },
      {
        image: "/images/romantic-dinner-marrakech-atlas-mountains-view.webp",
        title: "Romantic Dinner Experience Near Marrakech",
        alt: "Romantic candlelight dinner table setup with Atlas Mountains backdrop at Casa Lalla in Morocco",
      },
      {
        image: "/images/traditional-moroccan-tea-experience-takerkoust.webp",
        title: "Moroccan Mint Tea Experience",
        alt: "Pouring traditional Moroccan mint tea with a beautiful lake view at Casa Lalla restaurant",
      },
      {
        image:
          "/images/atlas-mountains-restaurant-panoramic-view-marrakech.webp",
        title: "Panoramic Atlas Mountains Dining",
        alt: "Stunning panoramic views of the snow-capped Atlas Mountains from a luxury dining table in Morocco",
      },
      {
        image:
          "/images/casa-lalla-takerkoust-restaurant-ibiza-style-marrakech.webp",
        title:
          "Experience Ibiza Style Luxury Dining at Lake Takerkoust Marrakech",
        alt: "Exclusive Ibiza style restaurant and day club at Lake Lalla Takerkoust near Marrakech",
      },
      {
        image: "/images/bohemian-terrace-dining-casa-lalla-takerkoust.webp",
        title: "Bohemian Luxury Terrace Dining Outside Marrakech",
        alt: "Boho-chic terrace dining at Casa Lalla Takerkoust offering a luxury desert experience",
      },
      {
        image: "/images/atlas-mountains-view-from-restaurant-marrakech.webp",
        title: "Panoramic Atlas Mountain Views from Our Lakeside Restaurant",
        alt: "Breathtaking Atlas Mountains view from a luxury day club and restaurant in Marrakech",
      },
      {
        image: "/images/spanish-tapas-mediterranean-food-marrakech.webp",
        title: "Premium Spanish Tapas & Mediterranean Cuisine in Marrakech",
        alt: "Gourmet Spanish tapas and Mediterranean food served at an upscale Marrakech restaurant",
      },
      {
        image: "/images/signature-cocktails-day-club-marrakech.webp",
        title: "Refresh with Signature Cocktails at Our Marrakech Day Club",
        alt: "Signature craft cocktails at a luxury day club by Lake Takerkoust with Ibiza party vibes",
      },
      {
        image: "/images/casa-lalla-takerkoust-entrance-marrakech.webp",
        title: "Welcome to Casa Lalla Takerkoust: Your Lakeside Oasis",
        alt: "Grand entrance to Casa Lalla Takerkoust, a premier Mykonos-style oasis near Marrakech",
      },
      {
        image: "/images/romantic-dinner-agafay-desert-under-stars.webp",
        title: "Unforgettable Romantic Desert Dinner Under the Stars",
        alt: "Elegant romantic dinner setup under the stars in the Agafay Desert with luxury service",
      },
      {
        image: "/images/tourists-enjoying-drinks-lalla-takerkoust.webp",
        title: "Enjoy Ibiza Beach Club Vibes at Lake Takerkoust",
        alt: "International tourists enjoying drinks and Ibiza beach club vibes at Lalla Takerkoust",
      },
    ],
  },
  {
    pageUrl: "/gallery/page/3/",
    lastmod: "2026-12-30",
    priority: "0.8",
    images: [
      {
        image: "/images/lalla-takerkoust-marrakech-weather-sunset.webp",
        title: "Golden Hour Luxury Sunset Dinner Near Marrakech",
        alt: "Golden hour sunset dinner at a luxury Agafay desert restaurant with perfect Marrakech weather",
      },
      {
        image: "/images/agafay-desert-day-trip.webp",
        title: "Indulge in Mediterranean Mezze on Your Agafay Day Trip",
        alt: "Premium Mediterranean mezze platter served during a luxury Agafay Desert day trip",
      },
      {
        image: "/images/restaurants-agafay-poolside-lunch.webp",
        title: "Luxury Poolside Lunch in the Agafay Desert",
        alt: "Luxury poolside lunch with Ibiza vibes in the rocky landscape of the Agafay desert",
      },
      {
        image: "/images/private-events-restaurants-agafay-desert.webp",
        title: "Boho-Chic Private Event Venue at Casa Lalla Agafay",
        alt: "Intricate Moroccan boho-chic decor at Casa Lalla, perfect for private events near Marrakech",
      },
      {
        image: "/images/casa-lalla-takerkoust-agafay-desert-view.webp",
        title: "Stunning Panoramic Views of Casa Lalla Takerkoust",
        alt: "Panoramic view of Casa Lalla Takerkoust luxury day club situated near the Agafay desert",
      },
      {
        image: "/images/authentic-moroccan-food-marrakech-restaurants.webp",
        title: "High-End Authentic Moroccan Food Tasting",
        alt: "Authentic high-end Moroccan food platter served at a trendy restaurant near Marrakech",
      },
      {
        image: "/images/agafay-desert-pool-ibiza-vibe-marrakech.webp",
        title: "Exclusive Ibiza Vibe Poolside Lounge in Marrakech",
        alt: "Relaxing by the luxury pool at Casa Lalla Takerkoust with an exclusive Ibiza day club vibe",
      },
      {
        image: "/images/luxury-dining-takerkoust-mykonos-style.webp",
        title: "Chic Mykonos-Style Outdoor Luxury Dining",
        alt: "Outdoor luxury dining experience at Casa Lalla featuring a chic Mykonos aesthetic",
      },
      {
        image: "/images/best-moroccan-food-lunch-lake-takerkoust.webp",
        title: "Premium Moroccan Lunch Overlooking Lake Takerkoust",
        alt: "VIP guests enjoying a premium Moroccan food lunch overlooking Lake Takerkoust",
      },
      {
        image: "/images/sunset-party-agafay-ibiza-atmosphere.webp",
        title: "Vibrant Ibiza-Style Sunset Party at Casa Lalla",
        alt: "Vibrant sunset party atmosphere at Casa Lalla in Agafay featuring world-class Ibiza energy",
      },
      {
        image: "/images/chic-desert-oasis-design-mykonos-inspiration.webp",
        title: "Discover Our Mykonos-Inspired Desert Oasis",
        alt: "Chic desert oasis design of Casa Lalla drawing inspiration from luxury Mykonos architecture",
      },
      {
        image: "/images/casa-lalla-agafay-menu-moroccan-cuisine.webp",
        title: "Gourmet Moroccan Cuisine from the Casa Lalla Menu",
        alt: "A gourmet spread of traditional Moroccan cuisine from the exclusive Casa Lalla Agafay menu",
      },
      {
        image: "/images/lalla-takerkoust-lake-weather-marrakech.webp",
        title: "Magical Sunset Views and Boho-Chic Desert Vibes",
        alt: "Magical sunset over Lake Takerkoust with premium boho-chic Agafay desert vibes",
      },
      {
        image: "/images/agafay-desert-buggy-tour-marrakech.webp",
        title: "Rooftop Terrace Views over Serene Lake Takerkoust",
        alt: "Elevated rooftop terrace view over the serene waters of Lake Takerkoust after a buggy tour",
      },
      {
        image: "/images/quad-biking-agafay-desert-marrakech.webp",
        title: "Festive Day Club Mixology & Creative Cocktails",
        alt: "High-end mixology and creative cocktails at the best festive day club in Marrakech",
      },
      {
        image: "/images/agafay-desert-day-trip-shuttle-service.webp",
        title: "5-Star VIP Service in the Agafay Desert",
        alt: "Attentive VIP service at an Agafay desert luxury camp providing a 5-star guest experience",
      },
      {
        image: "/images/mechoui-roasted-lamb-desert-dinner.webp",
        title: "Breathtaking Views of Lake Takerkoust and the Atlas Mountains",
        alt: "Panoramic views of the Lake Takerkoust dam and the snow-capped High Atlas Mountains",
      },
      {
        image: "/images/spanish-paella-lakeside-marrakech-restaurant.webp",
        title: "Peaceful Mediterranean Gardens with Ibiza Chill Vibes",
        alt: "Lush Mediterranean gardens for a peaceful escape combining Ibiza chill out with Marrakech charm",
      },
      {
        image: "/images/lobster-pastilla-mediterranean-cuisine-marrakech.webp",
        title: "Premium Assortment of Authentic Moroccan Salads",
        alt: "Vibrant assortment of premium Moroccan salads at a top luxury restaurant in Marrakech",
      },
      {
        image: "/images/yoga-lalla-takerkoust-lake-meditation.webp",
        title: "Sophisticated Outdoor Dining with Agafay Desert Vibes",
        alt: "Sophisticated outdoor dining with authentic Agafay vibes at our luxury Mykonos-style camp",
      },
    ],
  },
  {
    pageUrl: "/gallery/page/4/",
    lastmod: "2026-12-30",
    priority: "0.8",
    images: [
      {
        image: "/images/lakeside-picnic-atlas-mountains-view.webp",
        title: "Rooftop Stargazing Sessions in the Agafay Desert",
        alt: "Nightly stargazing sessions from our rooftop terrace under the clear Agafay desert skies",
      },
      {
        image: "/images/mastiha-signature-cocktail-marrakech-lounge.webp",
        title: "Fresh Grilled Mediterranean Seafood & Octopus",
        alt: "Fresh grilled Mediterranean octopus and seafood, a staple at our Mykonos-inspired restaurant",
      },
      {
        image: "/images/restaurants-marocain-marrakech-chef.webp",
        title: "Enjoy the Perfect Sunset Aperitif Overlooking the Lake",
        alt: "The perfect sunset aperitif at our luxury lounge bar overlooking Lake Lalla Takerkoust",
      },
      {
        image: "/images/mediterranean-mezze-platter-boho-chic.webp",
        title: "Elegant Boho-Chic Afternoon Tea Experience",
        alt: "Elegant boho-chic afternoon tea service offering a luxury experience near Marrakech",
      },
      {
        image: "/images/floating-breakfast-heart-tray-private-pool.webp",
        title: "Action-Packed Agafay Desert Quad Biking Tour",
        alt: "Action-packed quad biking and buggy tour through the rocky landscape of the Agafay desert",
      },
      {
        image: "/images/organic-herb-garden-sustainable-culinary.webp",
        title: "Chic Rooftop Lounge with Premium Ibiza Sunset Vibes",
        alt: "Chic rooftop lounge with premium Ibiza vibes and panoramic Agafay desert sunset views",
      },
    ],
  },
  {
    pageUrl: "/", // English Homepage
    lastmod: "2026-06-01",
    priority: "0.9",
    images: [
      {
        image: "/images/sunset-cocktails-lalla-takerkoust-lounge.webp",
        alt: "Premium sunset cocktails at our Ibiza-style lounge bar terrace near Agafay",
        title: "Ibiza-Style Sunset Cocktails Lounge at Lake Takerkoust",
      },
      {
        image: "/images/restaurant-lake-view-casa-lalla-takerkoust.webp",
        alt: "Beautiful panoramic lake view from the Casa Lalla luxury restaurant terrace in Takerkoust",
        title: "Panoramic Lake View Restaurant Experience in Takerkoust",
      },
      {
        image: "/images/agafay-restaurants-marocain-marrakech.webp",
        alt: "Fine Moroccan dining experience at a premium luxury restaurant in the Agafay Desert",
        title: "Fine Moroccan Dining in the Agafay Desert",
      },
      {
        image: "/images/tourists-enjoying-drinks-lalla-takerkoust.webp",
        alt: "Tourists enjoying an exclusive Mykonos vibe day club experience with refreshing drinks at Lake Lalla Takerkoust",
        title: "Exclusive Mykonos Vibe Day Club at Lake Takerkoust",
      },
      {
        image: "/images/destination-wedding-marrakech-lake-takerkoust.webp",
        alt: "Elegant boho-chic destination wedding ceremony setup at Lake Lalla Takerkoust near Marrakech",
        title: "Luxury Destination Weddings at Lake Lalla Takerkoust",
      },
      {
        image: "/images/casa-lalla-takerkoust-entrance-marrakech.webp",
        alt: "The welcoming grand entrance to Casa Lalla Takerkoust near Marrakech featuring luxury beach club aesthetics",
        title: "Welcome to Casa Lalla Takerkoust Near Marrakech",
      },
      {
        image: "/images/corporate-event-venue-marrakech-lake.webp",
        alt: "Sophisticated Mykonos-inspired boho-chic lounge setup for private VIP and corporate events at Lake Takerkoust",
        title: "VIP Corporate Events in a Chic Mykonos-Inspired Desert Oasis",
      },
      {
        image: "/images/boho-chic-lounge-mykonos-vibe-lalla-takerkoust.webp",
        alt: "Mykonos-inspired boho-chic lounge setup offering a relaxing VIP desert oasis experience",
        title: "Mykonos-Inspired Boho-Chic Lounge Oasis",
      },
      {
        image: "/images/seafood-pasta-mediterranean-dining-morocco.webp",
        alt: "Fresh Mediterranean seafood pasta served at our luxury lakefront restaurant near Marrakech with a chic Ibiza atmosphere",
        title:
          "Premium Mediterranean Seafood Dining with a Chic Ibiza Atmosphere",
      },
      {
        image: "/images/casa-lalla-takerkoust-lake-view-terrace.webp",
        alt: "Chic Ibiza-style lakefront terrace at Casa Lalla Takerkoust offering stunning waterfront views",
        title: "Chic Lakefront Dining Terrace at Casa Lalla",
      },
      {
        image: "/images/casa-lalla-takerkoust-best-restaurants-agafay.webp",
        alt: "Le Casa Lalla, reconnu comme l'un des meilleurs restaurants de luxe près du désert d'Agafay",
        title: "Casa Lalla : Meilleur Restaurant près d'Agafay",
      },
      {
        image: "/images/ambiance-agafay-vibes-meilleur-restaurants.webp",
        alt: "Ambiance chaleureuse et festive aux vibrations d'Agafay au cœur du restaurant Casa Lalla",
        title: "Ambiance Festive Agafay Vibes au Casa Lalla",
      },
      {
        image: "/images/hidden-gem-restaurant-marrakech-lake-takerkoust.webp",
        alt: "Beautiful exterior and dining area of Casa Lalla, a hidden gem restaurant near Marrakech",
        title: "Casa Lalla Restaurant Exterior & Dining",
      },
      {
        image: "/images/sunset-restaurant-lake-takerkoust-marrakech.webp",
        alt: "Breathtaking sunset view from Casa Lalla restaurant terrace overlooking Lake Takerkoust near Marrakech",
        title: "Sunset Dining at Lake Takerkoust, Morocco",
      },
      {
        image: "/images/fine-dining-interior-casa-lalla-takerkoust.webp",
        alt: "Elegant fine dining interior and welcoming restaurant atmosphere at Casa Lalla Takerkoust",
        title: "Mykonos Vibe Elegant Dining Room at Casa Lalla",
      },
      {
        image: "/images/adrenaline-quad-biking-marrakech-desert.webp",
        alt: "High-speed quad bike tour and thrilling luxury activities near our Ibiza style day club in the Agafay Desert",
        title: "Thrilling Luxury Activities & Tours Near Lake Takerkoust",
      },
      {
        image: "/images/private-event-wedding-setup-casa-lalla.webp",
        alt: "Beautiful table setup for a private event and unforgettable wedding celebration at Casa Lalla Takerkoust venue",
        title:
          "Exclusive Ibiza Style Venue for Private Events at Lake Takerkoust",
      },
      {
        image: "/images/mediterranean-seafood-cuisine-marrakech.webp",
        alt: "Gourmet Mediterranean seafood cuisine served at our luxury Mykonos-style restaurant near Lake Lalla Takerkoust in Marrakech",
        title:
          "Premium Mediterranean Seafood Dining with Ibiza Vibes at Lake Takerkoust",
      },
    ],
  },
  {
    pageUrl: "/blog/mykonos-vibes-restaurant-morocco/",
    lastmod: "2026-06-10",
    priority: "0.9",
    images: [
      {
        image: "/images/restaurants-marocain-marrakech-garden.webp",
        alt: "Authentic Moroccan hospitality and traditional riad-style architecture at the Casa Lalla Takerkoust oasis.",
        title: "Traditional Moroccan riad-inspired retreat in Lalla Takerkoust",
      },
      {
        image: "/images/restaurants-marocain-marrakech-show.webp",
        alt: "Relaxing outdoor swimming pool overlooking the breathtaking Lalla Takerkoust Lake and desert landscape.",
        title: "Swimming pool with panoramic views of Lalla Takerkoust Lake",
      },
    ],
  },
  {
    pageUrl:
      "/blog/marrakech-beach-clubs-discover-the-ibiza-mykonos-experience-at-lake-takerkoust/",
    lastmod: "2026-06-10",
    priority: "0.9",
    images: [
      {
        image: "/images/agafay-desert-marrakech-restaurants.webp",
        alt: "Fresh, locally sourced Moroccan breakfast spread at a luxury boutique lodge near Marrakech.",
        title: "Moroccan breakfast experience near Agafay Desert",
      },
      {
        image: "/images/high-atlas-mountains-snow-peaks-marrakech.webp",
        alt: "Enjoying traditional Moroccan mint tea on a sunlit terrace overlooking the Agafay Desert.",
        title: "Mint tea terrace with Agafay Desert views",
      },
      {
        image: "/images/elegant-table-setting-mediterranean-luxe.webp",
        alt: "Gourmet culinary experience and elegant table setting at Casa Lalla Takerkoust.",
        title: "Elegant dining experience at Casa Lalla Takerkoust",
      },
      {
        image: "/images/meilleur-restaurant-ibiza.webp",
        alt: "Thrilling quad biking and off-road buggy adventure through the Agafay Desert starting from Casa Lalla Takerkoust.",
        title: "Agafay Desert quad biking and buggy adventure",
      },
    ],
  },
  {
    pageUrl: "/restaurant-casa-lalla/",
    lastmod: "2026-06-24",
    priority: "0.9",
    images: [
      {
        image: "/images/pool-day-pass-agafay-lalla-takerkoust-marrakech.webp",
        alt: "Bohemian white sunbeds and swimming pool at Casa Lalla day club near Agafay, Marrakech",
        title: "Agafay and Lalla Takerkoust Pool Day Pass — Casa Lalla",
      },
    ],
  },
  {
    pageUrl: "/private-events/",
    lastmod: "2026-06-24",
    priority: "0.9",
    images: [
      {
        image: "/images/mykonos-style-architecture-marrakech-lake.webp",
        alt: "Stunning Mykonos style architecture at our luxury day club oasis overlooking Lake Takerkoust near Marrakech",
        title: "Mykonos Style Architecture & Luxury Oasis at Lake Takerkoust",
      },
      {
        image: "/images/ibiza-mykonos-style-restaurants.webp",
        alt: "Chic Ibiza and Mykonos style restaurant setting offering a VIP luxury day club experience near the Agafay Desert",
        title: "Ibiza & Mykonos Style Luxury Restaurant Near Agafay",
      },
      {
        image: "/images/boho-chic-interior-design-marrakech-lake.webp",
        alt: "Stunning boho-chic interior design at our luxury lakeside restaurant, blending Mykonos aesthetics with Marrakech charm",
        title: "Boho-Chic Interior Design at Our Luxury Lakeside Restaurant",
      },
    ],
  },
  {
    pageUrl: "/lalla-takerkoust-activities/",
    lastmod: "2026-06-24",
    priority: "0.9",
    images: [
      {
        image: "/images/high-atlas-mountains-quad-marrakech.webp",
        alt: "Scenic quad biking experience facing the High Atlas Mountains near our luxury Ibiza-style desert retreat",
        title:
          "High Atlas Mountains Quad Adventure & Luxury Day Club Experience",
      },
      {
        image: "/images/adrenaline-buggy-tour-marrakech-agafay-desert.webp",
        alt: "Adrenaline-fueled buggy tour through the Agafay Desert, a premium excursion near our Mykonos-inspired oasis",
        title:
          "Adrenaline Buggy Tour in Agafay Desert – Luxury Off-Road Adventure",
      },
      {
        image: "/images/quad-tour-agafay-desert-marrakech.webp",
        alt: "Premium quad bike tour in the Agafay Desert near our luxury Ibiza-style day club in Marrakech",
        title: "Premium Agafay Desert Quad Tour & Luxury Day Club",
      },
      {
        image: "/images/quad-bike-tour-agafay-desert-adventure.webp",
        alt: "Action-packed quad bike tour adventure in the Agafay Desert offering a luxury excursion near Lake Takerkoust",
        title: "Action-Packed Agafay Desert Quad Bike Adventure",
      },
      {
        image: "/images/luxury-tour-experience-casa-lalla-takerkoust.webp",
        alt: "Exclusive luxury tour experience at Casa Lalla Takerkoust combining Agafay Desert adventures with chic Ibiza vibes",
        title: "Exclusive Luxury Tour Experience at Casa Lalla Takerkoust",
      },
    ],
  },
  {
    pageUrl: "/rural-hotel/",
    lastmod: "2026-07-13",
    priority: "0.9",
    images: [
      {
        image: "/images/hotel-marrakech-vue-montagnes-atlas.webp",
        alt: "Snow-capped Atlas Mountains serving as a breathtaking backdrop for guests relaxing at Casa Lalla Hotel Rural.",
        title: "Atlas Mountains View Hotel",
      },
      {
        image: "/images/relaxing-sunbeds-poolside-hotel-lalla-takerkoust.webp",
        alt: "Plush sunbeds aligned by the poolside inviting guests to unwind and slow down.",
        title: "Poolside Sunbeds & Relaxation",
      },
      {
        image: "/images/hotel-vue-lac-lalla-takerkoust-marrakech.webp",
        alt: "Exterior of Casa Lalla Hotel Rural overlooking the shimmering waters of Lake Lalla Takerkoust.",
        title: "Lake View Boutique Hotel",
      },
      {
        image: "/images/piscine-oasis-hotel-rural-lalla-takerkoust.webp",
        alt: "Serene swimming pool oasis surrounded by nature and plush sunbeds at Casa Lalla Hotel Rural near Marrakech.",
        title: "Tranquil lake view",
      },
      {
        image: "/images/hebergement-proche-desert-agafay-oasis.webp",
        alt: "Casa Lalla rural hotel located at the crossroads where the golden Agafay Desert meets Lake Takerkoust.",
        title: "Agafay Desert Accommodation Oasis",
      },
      {
        image: "/images/boutique-hotel-lalla-takerkoust-lake-view.webp",
        alt: "Exterior of Casa Lalla Hotel Rural overlooking the shimmering waters of Lake Lalla Takerkoust.",
        title: "Lake View Boutique Hotel — Casa Lalla Takerkoust",
      },
      {
        image: "/images/patio-sofas-lounge-boutique-hotel-marrakech.webp",
        alt: "Comfortable patio sofas under the shade, ideal for a peaceful afternoon escape.",
        title: "Comfortable Shaded Patio Lounge",
      },
      {
        image: "/images/retro-bohemian-room-boutique-hotel-agafay.webp",
        alt: "Spacious retro-bohemian guest room blending vintage warmth with understated elegance at Casa Lalla.",
        title: "Retro-Bohemian Guest Room — Agafay Area",
      },
      {
        image: "/images/sunset-golden-hour-hotel-rural-lalla-takerkoust.webp",
        alt: "Warm golden hour sunlight bathing the tranquil courtyards of Casa Lalla Hotel Rural.",
        title: "Golden Hour at Casa Lalla Hotel",
      },
      {
        image: "/images/vintage-moroccan-decor-room-marrakech-getaway.webp",
        alt: "Thoughtfully designed bedroom featuring vintage Moroccan decor and cozy textures for a relaxing stay.",
        title: "Vintage Moroccan Room Decor — Casa Lalla",
      },
      {
        image: "/images/atlas-mountains-view-hotel-getaway-marrakech.webp",
        alt: "Snow-capped Atlas Mountains serving as the backdrop for the serene Casa Lalla rural hotel.",
        title: "Atlas Mountains View Hotel Near Marrakech",
      },
    ],
  },
  {
    pageUrl: "/blog/kasbah-dif-agafay-guide-casa-lalla-takerkoust/",
    lastmod: "2026-11-09",
    priority: "0.9",
    images: [
      {
        image: "/images/casa-lalla-takerkoust-day-club-entrance.webp",
        alt: "Whitewashed entrance of Casa Lalla Takerkoust restaurant with green umbrellas, bougainvillea and set tables",
        title:
          "Casa Lalla Takerkoust, lakeside restaurant and day club near Marrakech",
      },
      {
        image: "/images/casa-lalla-takerkoust-grilled-fish-restaurant.webp",
        alt: "Lakeside gastronomy and open-air restaurant at Casa Lalla Takerkoust near Kasbah Dif in Agafay",
        title: "Luxury Dining at Casa Lalla Lake Takerkoust",
      },
      {
        image: "/images/casa-lalla-takerkoust-lake-view-bohemian-lounging.webp",
        alt: "Elegant bohemian table with white flowers under a green umbrella overlooking Lake Takerkoust near Marrakech",
        title: "Lakeside bohemian dining with a view at Casa Lalla Takerkoust",
      },
    ],
  },
  {
    pageUrl: "/blog/agafay-luxury-camp-kasbah-dif-lake-takerkoust-itinerary/",
    lastmod: "2026-11-10",
    priority: "0.9",
    images: [
      {
        image: "/images/casalallatakerkoust-restaurant-lake-view-terrace.webp",
        alt: "Covered wooden terrace with comfortable seating at Casa Lalla Takerkoust restaurant, offering panoramic views of Lake Lalla Takerkoust.",
        title: "Lakeside Dining at Casa Lalla Takerkoust Restaurant",
      },
      {
        image: "/images/agafay-luxury-camp-poolside-lalla-takerkoust.webp",
        alt: "Sun loungers and green vintage parasols by the swimming pool at a luxury camp near the Agafay Desert, overlooking the lake.",
        title: "Luxury Poolside Relaxing Near Agafay",
      },
      {
        image: "/images/kasbah-dif-rooftop-terrace-lake-views.webp",
        alt: "Golden hour cocktails and bohemian waterfront lounge at Casa Lalla Takerkoust overlooking the Atlas Mountains",
        title: "Golden Hour Sunset at Casa Lalla Takerkoust",
      },
      {
        image:
          "/images/casalallatakerkoust-restaurant-arched-patio-dining.webp",
        alt: "Elegant arched outdoor dining patio framed by pink bougainvillea flowers at Casa Lalla Takerkoust restaurant.",
        title: "Beautiful Patio Dining at Casa Lalla Takerkoust",
      },
      {
        image: "/images/lalla-takerkoust-lake-sunset-agafay-desert.webp",
        alt: "Warm sunset glow over Agafay luxury camp dunes and lanterns in the desert near Marrakech",
        title: "Agafay Luxury Camp Desert Sunset Ambiance",
      },
    ],
  },
  {
    pageUrl: "/blog/agafay-luxury-camp-vs-casa-lalla-takerkoust-rural-hotel/",
    lastmod: "2026-11-11",
    priority: "0.9",
    images: [
      {
        image:
          "/images/casalalla-hotel-rural-lalla-takerkoust-living-room-lounge.webp",
        alt: "Cozy indoor lounge and living room featuring a large sofa and artistic decor at Casalalla Hotel Rural in Lalla Takerkoust",
        title: "Spacious Lounge Area at Casalalla Hotel Rural Lalla Takerkoust",
      },
      {
        image:
          "/images/casalalla-hotel-rural-lalla-takerkoust-poolside-loungers.webp",
        alt: "Black sun loungers next to the swimming pool with traditional Moroccan floor tiles at Casalalla Hotel Rural",
        title:
          "Poolside Loungers and Traditional Tiles at Casalalla Hotel Rural",
      },
      {
        image:
          "/images/casalalla-hotel-rural-lalla-takerkoust-dining-courtyard-art.webp",
        alt: "View from the dining area into the sunny courtyard featuring striking wall art at Casalalla Hotel Rural Lalla Takerkoust",
        title:
          "Courtyard View with Wall Art at Casalalla Hotel Rural Lalla Takerkoust",
      },
      {
        image:
          "/images/casalalla-hotel-rural-lalla-takerkoust-swimming-pool.webp",
        alt: "Relaxing swimming pool and courtyard area with lounge chairs at Casalalla Hotel Rural in Lalla Takerkoust",
        title:
          "Swimming Pool and Courtyard at Casalalla Hotel Rural Lalla Takerkoust",
      },
    ],
  },
  {
    pageUrl: "/blog/selman-marrakech-day-trip-casa-lalla-takerkoust/",
    lastmod: "2026-11-16",
    priority: "0.8",
    images: [
      {
        image:
          "/images/elegant-dining-room-lake-lalla-takerkoust-selman-excursion.webp",
        alt: "Elegant dining room with Moroccan lanterns at Casa Lalla Takerkoust, a popular luxury excursion for guests of Selman Marrakech",
        title: "Luxury Dining Excursion from Selman Marrakech",
      },
      {
        image:
          "/images/casa-lalla-takerkoust-architecture-amizmiz-road-selman.webp",
        alt: "Natural wood and white architecture at Casa Lalla Takerkoust, an easy nature escape straight down the road from Selman Marrakech",
        title: "Nature Escape Architecture on Amizmiz Road",
      },
      {
        image:
          "/images/sunny-terrace-restaurant-route-amizmiz-selman-marrakech.webp",
        alt: "Sunlit outdoor dining terrace at Casa Lalla Takerkoust, located directly down the Route d'Amizmiz from Selman Marrakech",
        title: "Sunny Terrace on the Amizmiz Road",
      },
      {
        image: "/images/lakeside-lunch-table-day-trip-selman-marrakech.webp",
        alt: "Rustic dining table setting at Casa Lalla Takerkoust, the perfect lakeside lunch during a day trip from Selman Marrakech",
        title: "Lakeside Lunch Excursion from Selman Marrakech",
      },
      {
        image: "/images/romantic-lake-lunch-getaway-from-selman-marrakech.webp",
        alt: "A cozy, romantic lunch table in dappled sunlight at Casa Lalla Takerkoust, a peaceful getaway from Selman Marrakech",
        title: "Romantic Lunch Getaway at the Lake",
      },
      {
        image: "/images/outdoor-dining-oasis-day-trip-selman-marrakech.webp",
        alt: "Aerial view of the outdoor dining oasis and palm trees at Casa Lalla Takerkoust, the perfect luxury day trip for guests of Selman Marrakech",
        title: "Outdoor Dining Oasis Day Trip from Selman Marrakech",
      },
    ],
  },
  {
    pageUrl: "/blog/fairmont-lake-takerkoust-day-trip/",
    lastmod: "2026-11-30",
    priority: "0.85",
    images: [
      {
        image:
          "/images/fairmont-lake-takerkoust-day-trip-casa-lalla-atlas-terrace.webp",
        alt: "Waterfront wooden dining tables on the terrace at Casa Lalla Takerkoust overlooking Lake Lalla Takerkoust and the snow-capped High Atlas Mountains at golden hour, a 20-minute day trip from Fairmont Marrakech",
        title:
          "Fairmont to Lake Lalla Takerkoust Day Trip — Casa Lalla Terrace",
      },
      {
        image:
          "/images/fairmont-lake-takerkoust-day-trip-whitewashed-courtyard-casa-lalla.webp",
        alt: "Whitewashed courtyard with a wooden dining table, woven rattan chairs, palm trees, and green umbrellas at Casa Lalla Takerkoust, a 20-minute day trip from Fairmont",
        title: "Whitewashed Courtyard Dining at Casa Lalla Takerkoust",
      },
      {
        image:
          "/images/fairmont-marrakech-excursion-turquoise-lake-terrace-casa-lalla-takerkoust.webp",
        alt: "Sunlit gravel terrace with wooden tables and white wire chairs overlooking turquoise Lake Lalla Takerkoust and Atlas foothills, 20 minutes down the Route d'Amizmiz from Fairmont",
        title: "Turquoise Lake Terrace Near Fairmont Marrakech",
      },
      {
        image:
          "/images/casa-lalla-takerkoust-bougainvillea-veranda-lunch-from-fairmont.webp",
        alt: "Covered whitewashed veranda framed by pink bougainvillea with sunlit wooden lunch tables at Casa Lalla Takerkoust, a scenic Route d'Amizmiz escape for Fairmont guests",
        title: "Bougainvillea Veranda Lunch at Casa Lalla Takerkoust",
      },
      {
        image:
          "/images/candlelit-evening-dining-casa-lalla-takerkoust-fairmont-day-trip.webp",
        alt: "Wooden dinner tables glowing with warm table lamps under scalloped umbrellas at Casa Lalla Takerkoust, an intimate evening atmosphere near Fairmont Marrakech",
        title: "Candlelit Evening Dining at Casa Lalla Takerkoust",
      },
    ],
  },
  {
    pageUrl: "/blog/fairmont-day-pass-vs-casa-lalla-takerkoust/",
    lastmod: "2026-11-27",
    priority: "0.85",
    images: [
      {
        image:
          "/images/fairmont-day-pass-alternative-casa-lalla-takerkoust-waterfront-terrace.webp",
        alt: "Bohemian waterfront dining terrace with hanging woven lamps, cushioned benches, and Lake Lalla Takerkoust views at Casa Lalla Takerkoust, a 20-minute alternative to the Fairmont day pass",
        title: "Waterfront Terrace Alternative to Fairmont Day Pass",
      },
      {
        image:
          "/images/barefoot-luxury-lake-bar-casa-lalla-takerkoust-vs-fairmont-day-pass.webp",
        alt: "Guest relaxing at the shaded outdoor wooden bar at Casa Lalla Takerkoust, showcasing barefoot lakeside luxury compared to a formal Fairmont day pass in Marrakech",
        title: "Barefoot Luxury Bar at Casa Lalla Takerkoust",
      },
      {
        image:
          "/images/casa-lalla-takerkoust-moroccan-archway-dining-near-fairmont-marrakech.webp",
        alt: "Round wooden dining table with patterned bistro chairs framed by greenery and a carved Moroccan archway at Casa Lalla Takerkoust, straight down the Route d'Amizmiz from Fairmont",
        title: "Garden Archway Dining Near Fairmont Marrakech",
      },
      {
        image:
          "/images/fairmont-day-pass-vs-casa-lalla-takerkoust-golden-hour-lake-dining.webp",
        alt: "Wooden dining tables with white wire chairs and colorful woven placemats right at the water's edge with golden reflections at Casa Lalla Takerkoust, 20 minutes from Fairmont",
        title: "Golden Hour Waterfront Dining at Casa Lalla Takerkoust",
      },
      {
        image:
          "/images/casa-lalla-takerkoust-cactus-garden-restaurant-near-fairmont.webp",
        alt: "Sunlit gravel courtyard with round wooden tables, woven chairs, and tall cacti at Casa Lalla Takerkoust restaurant, a breezy Route d'Amizmiz escape near Fairmont",
        title: "Cactus Garden Restaurant at Casa Lalla Takerkoust",
      },
      {
        image:
          "/images/fairmont-marrakech-day-pass-vs-casa-lalla-takerkoust-lake-pergola.webp",
        alt: "Shaded wooden pergola dining deck and bar overlooking the golden-hour waters of Lake Lalla Takerkoust at Casa Lalla Takerkoust, 20 minutes south of Fairmont on the Route d'Amizmiz",
        title: "Golden Hour Pergola Overlooking Lake Lalla Takerkoust",
      },
      {
        image:
          "/images/lakeside-lunch-table-route-amizmiz-fairmont-day-pass-alternative.webp",
        alt: "Intimate wooden lunch table shaded by green scalloped umbrellas looking through whitewashed arches toward Lake Lalla Takerkoust at Casa Lalla Takerkoust, an alternative to the Fairmont day pass",
        title: "Shaded Lakeside Lunch Table at Casa Lalla Takerkoust",
      },
    ],
  },
  {
    pageUrl: "/blog/beldi-country-club-day-pass-vs-casa-lalla-takerkoust/",
    lastmod: "2026-11-22",
    priority: "0.85",
    images: [
      {
        image:
          "/images/beldi-country-club-marrakech-sunset-drinks-casa-lalla-takerkoust-terrace.webp",
        alt: "Carved Moroccan doorway glowing with warm lanterns overlooking Lake Lalla Takerkoust at Casa Lalla Takerkoust, a magical golden hour stop down the Route du Barrage from Beldi Country Club",
        title: "Golden Hour & Lanterns at Casa Lalla Takerkoust",
      },
      {
        image:
          "/images/beldi-country-club-day-pass-alternative-casa-lalla-takerkoust-lake-dining.webp",
        alt: "Outdoor wooden dining tables overlooking the turquoise waters of Lake Lalla Takerkoust at Casa Lalla Takerkoust, a scenic Route du Barrage alternative to the Beldi Country Club day pass",
        title: "Lakeside Dining Alternative to Beldi Country Club Day Pass",
      },
      {
        image:
          "/images/route-du-barrage-restaurant-casa-lalla-takerkoust-beldi-country-club-escape.webp",
        alt: "Whitewashed arches, wooden bar, and open-air dining tables at Casa Lalla Takerkoust at sunset, the ideal afternoon escape for guests staying at Beldi Country Club Marrakech",
        title: "Sunset Terrace at Casa Lalla Takerkoust",
      },
      {
        image:
          "/images/casa-lalla-takerkoust-restaurant-bougainvillea-terrace-beldi-day-trip.webp",
        alt: "Warmly lit dining room and outdoor tables framed by pink bougainvillea at Casa Lalla Takerkoust, a top lakeside restaurant excursion from Beldi Country Club",
        title: "Bougainvillea Dining Terrace at Casa Lalla Takerkoust",
      },
      {
        image:
          "/images/candlelit-dinner-casa-lalla-takerkoust-rural-hotel-route-du-barrage.webp",
        alt: "Romantic candlelit wooden dinner tables outdoors at Casa Lalla Takerkoust restaurant and rural hotel, an unforgettable evening escape near Beldi Country Club Marrakech",
        title: "Candlelit Lakeside Dinner at Casa Lalla Takerkoust",
      },
      {
        image:
          "/images/casa-lalla-takerkoust-rural-hotel-suite-balcony-near-beldi-country-club.webp",
        alt: "Bright boutique suite with crisp white linens, traditional artwork, and a private sunlit balcony at Casa Lalla Takerkoust Rural Hotel, an overnight lakeside escape down the Route du Barrage from Beldi Country Club Marrakech",
        title: "Suite with Balcony at Casa Lalla Takerkoust Rural Hotel",
      },
    ],
  },
  {
    pageUrl: "/blog/beldi-country-club-marrakech-lake-takerkoust-day-trip/",
    lastmod: "2026-11-23",
    priority: "0.9",
    images: [
      {
        image:
          "/images/beldi-country-club-marrakech-day-trip-casa-lalla-takerkoust-atlas-view.webp",
        alt: "Panoramic waterfront terrace at Casa Lalla Takerkoust with Lake Lalla Takerkoust and High Atlas Mountain views, just 25 minutes down the Route du Barrage from Beldi Country Club Marrakech",
        title: "Lake & Atlas Views Near Beldi Country Club Marrakech",
      },
      {
        image:
          "/images/beldi-country-club-marrakech-day-trip-waterfront-table-casa-lalla-takerkoust.webp",
        alt: "Shaded wooden dining table with cushions overlooking golden reflections on Lake Lalla Takerkoust at Casa Lalla Takerkoust, a 25-minute day trip from Beldi Country Club Marrakech",
        title: "Waterfront Table at Casa Lalla Takerkoust",
      },
      {
        image:
          "/images/mediterranean-seafood-lunch-casa-lalla-takerkoust-beldi-day-trip.webp",
        alt: "Fresh grilled calamari with herbs, lemon, and cherry tomato salad served on a sunlit wooden table at Casa Lalla Takerkoust, the top lakeside lunch spot from Beldi Country Club Marrakech",
        title: "Fresh Mediterranean Seafood Lunch at Casa Lalla Takerkoust",
      },
      {
        image:
          "/images/beldi-country-club-marrakech-excursion-casa-lalla-takerkoust-sunlit-courtyard.webp",
        alt: "Sunlit courtyard framed by a whitewashed arch with turquoise wrought-iron chairs, tall cacti, and flowering trees at Casa Lalla Takerkoust, a Route du Barrage day trip from Beldi Country Club",
        title: "Sunlit Mediterranean Courtyard at Casa Lalla Takerkoust",
      },
      {
        image:
          "/images/casa-lalla-takerkoust-menu-route-du-barrage-lunch-beldi-country-club.webp",
        alt: "Open wooden Casa Lalla Takerkoust restaurant menu beside wine glasses and ceramic plates in warm afternoon light, welcoming guests driving down the Route du Barrage from Beldi Country Club",
        title: "Casa Lalla Takerkoust Restaurant Menu",
      },
      {
        image:
          "/images/casa-lalla-takerkoust-twilight-dinner-route-du-barrage-beldi-country-club.webp",
        alt: "Long wooden outdoor dining table glowing with warm lamps at twilight under whitewashed arches at Casa Lalla Takerkoust, an evening escape down the Route du Barrage from Beldi Country Club",
        title: "Twilight Lakeside Dining at Casa Lalla Takerkoust",
      },
      {
        image:
          "/images/romantic-evening-table-casa-lalla-takerkoust-near-beldi-country-club.webp",
        alt: "Overhead view of an intimate candlelit wooden table for two with woven placemats and rattan chairs at Casa Lalla Takerkoust, a romantic dinner getaway near Beldi Country Club Marrakech",
        title: "Intimate Night Dining at Casa Lalla Takerkoust",
      },
    ],
  },
];

// Build the XML structure
let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n`;

// Loop through each page
sitePages.forEach((page) => {
  const lastmod = page.lastmod || new Date().toISOString().split("T")[0];
  xml += `  <url>\n`;
  xml += `    <loc>${DOMAIN}${page.pageUrl}</loc>\n`; // The specific page (e.g., /fr/galerie)
  xml += `    <lastmod>${lastmod}</lastmod>\n`;
  xml += `    <priority>${page.priority}</priority>\n`;

  // Loop through the images on that specific page
  page.images.forEach((item) => {
    xml += `    <image:image>\n`;
    xml += `      <image:loc>${DOMAIN}${item.image}</image:loc>\n`;

    // Safely escape the alt text
    const captions = ["Restaurant Casa Lalla Takerkoust agafay vibes"];
    const tags = captions.join(" | ");
    const safeCaption = escapeXML(`${item.alt} | ${tags}`);
    xml += `      <image:caption>${safeCaption}</image:caption>\n`;

    // Safely escape the title (or fallback to alt)
    const rawTitle = item.title ? item.title : item.alt;
    const safeTitle = escapeXML(rawTitle);
    xml += `      <image:title>${safeTitle}</image:title>\n`;
    xml += `      <image:geo_location>Marrakech, Morocco</image:geo_location>\n`;
    xml += `    </image:image>\n`;
  });

  xml += `  </url>\n`;
});

xml += `</urlset>`;

// Save it
fs.writeFileSync(path.join(__dirname, "public", "image-sitemap.xml"), xml);
console.log("✅ Multi-page Image Sitemap generated successfully!");
