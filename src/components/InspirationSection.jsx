import React from "react";

export default function InspirationSection() {
  return (
    <section style={{ background: "#fbf6f1", padding: "40px 0" }}>
      <div className="container inspo-section" style={{ maxWidth: 1200 }}>
        <div className="row align-items-center gy-4">
          <div className="col-12 col-lg-4 inspo-left">
            <h2 style={{ fontSize: 32, fontWeight: 800 }}>50+ Beautiful rooms<br />inspiration</h2>
            <p style={{ color: "#7b7b7b", marginTop: 10 }}>Our designer already made a lot of beautiful prototype of rooms that inspire you</p>
            <button className="btn" style={{ background: "#e88b5a", color: "#fff", borderRadius: 6, marginTop: 12 }}>Explore More</button>
          </div>

          <div className="col-12 col-lg-8 inspo-right">
            <div className="row g-3 align-items-center">
              <div className="col-12 col-md-6">
                <div className="big-card" style={{ height: 360, borderRadius: 8, overflow: "hidden", boxShadow: "0 10px 30px rgba(16,24,40,0.06)", background: "#fff", position: "relative" }}>
                  <img src="/images/room1.png" alt="Inner peace" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", left: 18, bottom: 18, background: "rgba(255,255,255,0.95)", padding: "10px 12px", borderRadius: 6, boxShadow: "0 6px 18px rgba(0,0,0,0.06)", width: "70%" }}>
                    <div style={{ fontSize: 12, color: "#8b8b8b" }}>01 — Bed Room</div>
                    <div style={{ fontWeight: 700, fontSize: 18 }}>Inner Peace</div>
                  </div>
                </div>
              </div>

              <div className="col-12 col-md-6">
                <div className="small-card" style={{ height: 360, borderRadius: 8, overflow: "hidden", boxShadow: "0 6px 20px rgba(16,24,40,0.06)", background: "#fff" }}>
                  <img src="/images/room2.png" alt="Dining" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
              </div>

              <div className="col-12 d-flex justify-content-end align-items-center gap-3 mt-2">
                <div style={{ display: "flex", gap: 12 }}>
                  <div style={{ width: 42, height: 42, borderRadius: 42, background: "#fff", display: "grid", placeItems: "center", boxShadow: "0 6px 18px rgba(0,0,0,0.06)" }}>‹</div>
                  <div style={{ width: 42, height: 42, borderRadius: 42, background: "#fff", display: "grid", placeItems: "center", boxShadow: "0 6px 18px rgba(0,0,0,0.06)" }}>›</div>
                </div>
                <div style={{ display: "flex", gap: 8, marginLeft: 12 }}>
                  <span style={{ width: 10, height: 10, borderRadius: 999, background: "#e88b5a" }}></span>
                  <span style={{ width: 10, height: 10, borderRadius: 999, background: "#f3d7c5", opacity: 0.6 }}></span>
                  <span style={{ width: 10, height: 10, borderRadius: 999, background: "#f3d7c5", opacity: 0.6 }}></span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="container tips-section" style={{ paddingTop: 36 }}>
          <div className="text-center mb-4">
            <h3 style={{ fontSize: 26, fontWeight: 800 }}>Tips &amp; Tricks</h3>
          </div>

          <div className="row g-4 align-items-stretch">
            <div className="col-12 col-md-4">
              <div className="tips-card" style={{ borderRadius: 8, overflow: "hidden", background: "#fff", boxShadow: "0 6px 20px rgba(16,24,40,0.06)" }}>
                <img src="/images/p1.png" alt="tip 1" style={{ width: "100%", height: 170, objectFit: "cover" }} />
                <div style={{ padding: 14 }}>
                  <h5 style={{ margin: 0, fontWeight: 700 }}>How to create a living room to love</h5>
                  <p style={{ color: "#7b7b7b", marginTop: 8 }}>Practical tips to make your living room more cozy and beautiful.</p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-4">
              <div className="tips-card" style={{ borderRadius: 8, overflow: "hidden", background: "#fff", boxShadow: "0 6px 20px rgba(16,24,40,0.06)" }}>
                <img src="/images/p2.png" alt="tip 2" style={{ width: "100%", height: 170, objectFit: "cover" }} />
                <div style={{ padding: 14 }}>
                  <h5 style={{ margin: 0, fontWeight: 700 }}>Solution for clean look working</h5>
                  <p style={{ color: "#7b7b7b", marginTop: 8 }}>Create a tidy workspace with minimal effort and great results.</p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-4">
              <div className="tips-card" style={{ borderRadius: 8, overflow: "hidden", background: "#fff", boxShadow: "0 6px 20px rgba(16,24,40,0.06)" }}>
                <img src="/images/p3.png" alt="tip 3" style={{ width: "100%", height: 170, objectFit: "cover" }} />
                <div style={{ padding: 14 }}>
                  <h5 style={{ margin: 0, fontWeight: 700 }}>Make your cooking activity easier</h5>
                  <p style={{ color: "#7b7b7b", marginTop: 8 }}>Smart kitchen layout and setup ideas for everyday cooking.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
