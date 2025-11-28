import React from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ProductsSection from "./components/ProductSection.jsx";
import InspirationSection from "./components/InspirationSection";
import GallerySection from "./components/GallerySection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div style={{ background: "#fbf6f1", fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial" }}>
      <div className="container" style={{ maxWidth: 1200, padding: "28px 16px" }}>
        <Header />
        <HeroSection />
        <ProductsSection />
        <InspirationSection />
      </div>

      {/* gallery and footer are full width sections */}
      <GallerySection />
      <Footer />
    </div>
  );
}
