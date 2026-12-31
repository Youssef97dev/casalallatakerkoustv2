import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import React from "react";
import Hero from "./Hero";
import Content from "./Content";
import ButtonWtsp from "@/components/ButtonWtsp";
import PageGeoSection from "@/components/PageGeoSection";
import { buildEventsSchema } from "@/lib/schema";
import { geoData } from "@/lib/geoData";

const Loader = () => {
  const jsonLd = buildEventsSchema("fr");

  return (
    <div className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar path="/private-events/" />
      <Hero />
      <Content />
      <PageGeoSection data={geoData.events.fr} />
      <Footer />
      <div className="fixed bottom-7 right-6 text-riad_primary z-50">
        <ButtonWtsp />
      </div>
    </div>
  );
};

export default Loader;
