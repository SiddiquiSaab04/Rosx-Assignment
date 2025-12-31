import React from "react";
import { HeroSection } from "../components/heroSection/HeroSection";
import { Banner } from "../components/banner/Banner";
import { Content } from "./Content";
export const Landing = () => {
  return (
    <div>
      <HeroSection />
      <Banner />
      <Content />
    </div>
  );
};
