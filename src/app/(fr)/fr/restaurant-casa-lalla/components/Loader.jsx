import React from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Hero from "./Hero";
import Content from "./Content";
import ButtonWtsp from "@/components/ButtonWtsp";
import PageGeoSection from "@/components/PageGeoSection";
import { buildRestaurantSchema } from "@/lib/schema";
import { geoData } from "@/lib/geoData";

const Loader = () => {
  const jsonLd = buildRestaurantSchema("fr");

  return (
    <div className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar path="/restaurant-casa-lalla/" />
      <Hero />
      <Content />
      <PageGeoSection data={geoData.restaurant.fr} />
      <Footer />
      <div className="fixed bottom-7 right-6 text-riad_primary z-50">
        <ButtonWtsp />
      </div>
    </div>
  );
};

export default Loader;
