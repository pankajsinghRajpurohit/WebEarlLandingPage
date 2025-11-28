import React from "react";
import products from "../data/products";
import "../index.css"

export default function ProductsSection() {
  return (

<section>  
<div className="py-5 mt-4" style={{ background: "#fff" }}>
    
      <style>{`
        .products-header { text-align:center; margin-bottom:2.2rem; }
        .product-card { position:relative; overflow:hidden; border: 1px solid #eef0f2; border-radius:6px; background:#fff; }
        .product-card .img-wrap { height: 210px; background:#f6f6f6; display:flex; align-items:center; justify-content:center; }
        .product-card img { width:100%; height:100%; object-fit:cover; display:block; }
        .product-badge { position:absolute; top:12px; right:12px; background:#f86a4b; color:#fff; padding:6px 10px; border-radius:999px; font-size:13px; box-shadow:0 6px 18px rgba(0,0,0,0.08); }
        .product-badge.new { background:#14c38e; }
        .card-overlay { position:absolute; inset:0; background: rgba(0,0,0,0.55); display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px; opacity:0; transition:opacity .18s ease; }
        .product-card:hover .card-overlay { opacity:1; }
        .overlay-btn { background:#fff; border: none; padding:10px 18px; border-radius:4px; font-weight:600; }
        .overlay-actions { display:flex; gap:12px; margin-top:6px; color:#fff; align-items:center; }
        .card-body { padding:14px; background: #fafafa; }
        .title { font-weight:700; margin-bottom:4px; }
        .subtitle { color:#8d8d8d; font-size:14px; margin-bottom:8px; }
        .price { font-weight:700; }
        .old-price { color:#b7b7b7; text-decoration:line-through; margin-left:8px; font-weight:500; font-size:14px; }
      `}</style>

      <div className="container" style={{ maxWidth: 1200 }}>
        <div className="products-header">
          <h2 style={{ fontWeight: 700, fontSize: 28, marginBottom: 6 }}>Our Products</h2>
          <p style={{ color: "#8a8a8a", margin: 0 }}>Popular picks from our catalog</p>
        </div>

        <div className="row g-4">
          {products.map((p) => (
            <div key={p.id} className="col-12 col-sm-6 col-md-6 col-lg-3">
              <div className="product-card">
                <div className="img-wrap">
                 
                  <img src={p.img} alt={p.title} />
                </div>

               
                {p.badge && (
                  <div className={`product-badge ${p.badge.toLowerCase() === "new" ? "new" : ""}`}>
                    {p.badge}
                  </div>
                )}

                
                <div className="card-overlay">
                  <button className="overlay-btn">Add to cart</button>
                  <div className="overlay-actions">
                    <button className="btn btn-outline-light btn-sm">Share</button>
                    <button className="btn btn-outline-light btn-sm">♡ Like</button>
                  </div>
                </div>

              
                <div className="card-body">
                  <div className="title">{p.title}</div>
                  <div className="subtitle">{p.subtitle}</div>
                  <div>
                    <span className="price">{p.price}</span>
                    {p.oldPrice && <span className="old-price">{p.oldPrice}</span>}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>


 </section>
  );
}
