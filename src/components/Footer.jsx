import React from "react";

export default function Footer() {
  return (
    <footer style={{ background: "#fff", padding: "40px 0 80px" }}>
      <div className="container" style={{ maxWidth: 1200 }}>
        <div className="row gy-4">
          <div className="col-12 col-md-4 col-lg-3">
            <h5 style={{ fontWeight: 800 }}>Funiro.</h5>
            <p style={{ color: "#6b6b6b", fontSize: 14 }}>
              Worldwide furniture store since 2020. We sell over 1000+ branded products on our website
            </p>
            <p style={{ color: "#6b6b6b", fontSize: 14, marginBottom: 4 }}>
              <strong>📍</strong> Sawojajar Malang, Indonesia
            </p>
            <p style={{ color: "#6b6b6b", fontSize: 14, marginBottom: 4 }}>
              <strong>📞</strong> +6289 456 3455
            </p>
            <p style={{ color: "#6b6b6b", fontSize: 14 }}>www.funiro.com</p>
          </div>

          <div className="col-6 col-md-2">
            <h6 style={{ fontWeight: 700 }}>Menu</h6>
            <ul style={{ listStyle: "none", padding: 0, marginTop: 12 }}>
              <li><a href="#products" style={{ color: "#333", textDecoration: "none" }}>Products</a></li>
              <li><a href="#rooms" style={{ color: "#333", textDecoration: "none" }}>Rooms</a></li>
              <li><a href="#inspirations" style={{ color: "#333", textDecoration: "none" }}>Inspirations</a></li>
              <li><a href="#about" style={{ color: "#333", textDecoration: "none" }}>About Us</a></li>
            </ul>
          </div>

          <div className="col-6 col-md-2">
            <h6 style={{ fontWeight: 700 }}>Account</h6>
            <ul style={{ listStyle: "none", padding: 0, marginTop: 12 }}>
              <li><a href="#account" style={{ color: "#333", textDecoration: "none" }}>My Account</a></li>
              <li><a href="#checkout" style={{ color: "#333", textDecoration: "none" }}>Checkout</a></li>
              <li><a href="#cart" style={{ color: "#333", textDecoration: "none" }}>My Cart</a></li>
            </ul>
          </div>

          <div className="col-6 col-md-2">
            <h6 style={{ fontWeight: 700 }}>Stay Connected</h6>
            <ul style={{ listStyle: "none", padding: 0, marginTop: 12 }}>
              <li><a href="#fb" style={{ color: "#333", textDecoration: "none" }}>Facebook</a></li>
              <li><a href="#ig" style={{ color: "#333", textDecoration: "none" }}>Instagram</a></li>
              <li><a href="#tw" style={{ color: "#333", textDecoration: "none" }}>Twitter</a></li>
            </ul>
          </div>

          <div className="col-12 col-md-3">
            <h6 style={{ fontWeight: 700 }}>Stay Updated</h6>
            <p style={{ color: "#6b6b6b", fontSize: 14 }}>Enter your email</p>
            <div className="d-flex" style={{ gap: 8, maxWidth: 360 }}>
              <input className="form-control" placeholder="Enter your email" />
              <button className="btn" style={{ background: "#e88b5a", color: "#fff" }}>➤</button>
            </div>
          </div>
        </div>

        <div className="d-flex justify-content-between align-items-center mt-4 pt-3" style={{ borderTop: "1px solid #eee" }}>
          <small style={{ color: "#8b8b8b" }}>© {new Date().getFullYear()} Funiro. All rights reserved.</small>
          <small style={{ color: "#8b8b8b" }}>Made with ❤️</small>
        </div>
      </div>
    </footer>
  );
}
