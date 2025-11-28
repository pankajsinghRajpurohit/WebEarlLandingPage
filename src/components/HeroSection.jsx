import React from "react";

export default function HeroSection() {
  return (
    <section className="row align-items-center gy-4" style={{ marginTop: 18 }}>
      <div className="col-12 col-lg-5 position-relative">
        <div style={{ background: 'rgba(255,255,255,0.94)', padding: 32, borderRadius: 10, boxShadow: '0 10px 30px rgba(16,24,40,0.08)', maxWidth: 520 }}>
          <h1 className="fw-bold" style={{ fontSize: 44, lineHeight: 1.02 }}>High-Quality<br />Furniture Just<br />For You</h1>
          <p className="text-muted mt-3">Our furniture is made from selected and best quality materials that are suitable for your dream home</p>
          <button style={{ width: 180, height: 48, background: '#e88b5a', borderRadius: 6, marginTop: 18 }} className="btn text-white">shop Now</button>
        </div>
      </div>

      <div className="col-12 col-lg-7">
        <div className="position-relative" style={{ height: 420, borderRadius: 12, overflow: 'hidden', boxShadow: '0 10px 30px rgba(16,24,40,0.08)', background: 'linear-gradient(180deg,#fff,#f3f3f3)'}}>
          <img src="/images/hero.png" alt="sofa" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />

          <div className="position-absolute" style={{ right: 24, bottom: 24, background: 'white', padding: 14, borderRadius: 10, width: 240, boxShadow: '0 8px 20px rgba(0,0,0,0.08)' }}>
            <div className="fw-semibold">Bohauss</div>
            <div className="text-muted small">Luxury big sofa 2-seat</div>
            <div className="fw-bold mt-2">Rp 17.000.000</div>
          </div>

          <div className="position-absolute" style={{ right: 20, top: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <button className="btn" style={{ width:44, height:44, borderRadius: '50%', background: '#ffd9c2', border: 'none' }}>◀</button>
            <button className="btn" style={{ width:44, height:44, borderRadius: '50%', background: '#ffb27f', border: 'none' }}>▶</button>
          </div>
        </div>
      </div>
    </section>
  );
}
