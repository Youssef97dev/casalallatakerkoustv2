import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "./Hero";
import ButtonWtsp from "@/components/ButtonWtsp";
import Content from "./Content";
import PageGeoSection from "@/components/PageGeoSection";
import { buildHotelSchema } from "@/lib/schema";
import { geoData } from "@/lib/geoData";

const Container = () => {
  const jsonLd = buildHotelSchema("en");

  return (
    <div className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar path="/fr/rural-hotel/" change={true} />
      <Hero />
      <Content />
      <PageGeoSection data={geoData.hotel.en} />
      <Footer />
      <div className="fixed bottom-7 right-6 z-50">
        <ButtonWtsp />
      </div>
    </div>
  );
};

export default Container;
