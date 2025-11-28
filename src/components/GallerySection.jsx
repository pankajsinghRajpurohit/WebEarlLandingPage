import React from "react";
import galleryImages from "../data/gallery";

export default function GallerySection() {
  return (
    <div>
      <section style={{ padding: "64px 0 48px", background: "#fff" }}>
        <div className="container" style={{ maxWidth: 1200 }}>
          <div className="text-center mb-4">
            <p style={{ margin: 0, color: "#6b6b6b" }}>Share your setup with</p>
            <h2 style={{ marginTop: 6, fontWeight: 800 }}>#FuniroFurniture</h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 12 }}>
            <div style={{ gridColumn: "span 5" }}>
              <img src={galleryImages[0]} alt="g1" style={{ width: "100%", height: 260, objectFit: "cover", borderRadius: 6 }} />
            </div>

            <div style={{ gridColumn: "span 7" }}>
              <img src={galleryImages[1]} alt="g2" style={{ width: "100%", height: 260, objectFit: "cover", borderRadius: 6 }} />
            </div>

            <div style={{ gridColumn: "span 3" }}>
              <img src={galleryImages[2]} alt="g3" style={{ width: "100%", height: 200, objectFit: "cover", borderRadius: 6 }} />
            </div>

            <div style={{ gridColumn: "span 6" }}>
              <img src={galleryImages[3]} alt="g4" style={{ width: "100%", height: 200, objectFit: "cover", borderRadius: 6 }} />
            </div>

            <div style={{ gridColumn: "span 3" }}>
              <img src={galleryImages[4]} alt="g5" style={{ width: "100%", height: 200, objectFit: "cover", borderRadius: 6 }} />
            </div>

            <div style={{ gridColumn: "span 4" }}>
              <img src={galleryImages[5]} alt="g6" style={{ width: "100%", height: 220, objectFit: "cover", borderRadius: 6 }} />
            </div>

            <div style={{ gridColumn: "span 4" }}>
              <img src={galleryImages[6]} alt="g7" style={{ width: "100%", height: 220, objectFit: "cover", borderRadius: 6 }} />
            </div>

            <div style={{ gridColumn: "span 4" }}>
              <img src={galleryImages[7]} alt="g8" style={{ width: "100%", height: 220, objectFit: "cover", borderRadius: 6 }} />
            </div>
          </div>
        </div>
      </section>

      <div style={{ height: 1, background: "#eee" }} />
    </div>
  );
}
