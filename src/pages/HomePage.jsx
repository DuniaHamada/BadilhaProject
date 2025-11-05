// src/pages/HomePage.js
import React from "react";
import HeroSection from "../components/HeroSection";
import ProductCarousel from "../components/ProductCarousel";
import ExchangeSystem from "../components/ExchangeSystem";
import RatingSystem from "../components/RatingSystem";

/**
 * الصفحة الرئيسية - تجمع جميع أقسام التطبيق
 */
function HomePage() {
  return (
    <main>
      <HeroSection />
      <ProductCarousel />
      <ExchangeSystem />
      <RatingSystem />
    </main>
  );
}

export default HomePage;