import React, { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="py-3" style={{ width: "100%" }}>
      <div className="d-flex align-items-center justify-content-between" style={{ gap: "200px" }}>
        <div className="d-flex align-items-center gap-3">
          <div className="fw-bold fs-4">Funiro.</div>

          {/* desktop nav */}
          <nav className="d-none d-md-flex gap-3 text-muted">
            <a className="nav-link p-0" href="#products">Products ▾</a>
            <a className="nav-link p-0" href="#rooms">Rooms ▾</a>
            <a className="nav-link p-0" href="#inspirations">Inspirations</a>
          </nav>
        </div>

        <div className="d-flex align-items-center gap-3" style={{ width: "50%" }}>
          <div className="flex-grow-1 mx-3 d-none d-lg-block" style={{ minWidth: 220, maxWidth: 520 }}>
            <input type="search" className="form-control" placeholder="Search for minimalist chair" />
          </div>

          <div className="d-none d-md-flex align-items-center gap-2 me-2">
            <button className="btn btn-link text-decoration-none">♡</button>
            <button className="btn btn-link text-decoration-none">🛒</button>
            <div style={{
              width: 44, height: 44, borderRadius: '50%',
              backgroundSize: 'cover', backgroundPosition: 'center',
              backgroundImage: `url('/images/avatar.jpg')`
            }} />
          </div>

          {/* hamburger for small screens */}
          <button
            className="btn d-md-none"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
            style={{
              border: "1px solid rgba(0,0,0,0.06)",
              width: 44, height: 44, display: "inline-grid",
              placeItems: "center", borderRadius: 8, background: "white"
            }}
          >
            <span style={{
              display: "inline-block",
              width: 20,
              height: 2,
              background: "#111",
              position: "relative"
            }}>
              <span style={{ position: "absolute", left: 0, top: -6, width: 20, height: 2, background: "#111" }} />
              <span style={{ position: "absolute", left: 0, top: 6, width: 20, height: 2, background: "#111" }} />
            </span>
          </button>
        </div>
      </div>

      {/* mobile collapsible */}
      {open && (
        <div className="d-md-none mt-3">
          <div style={{ background: "white", padding: 14, borderRadius: 8, boxShadow: "0 6px 18px rgba(0,0,0,0.04)" }}>
            <nav className="d-flex flex-column gap-2 mb-3">
              <a className="nav-link p-0 text-muted" href="#products" onClick={() => setOpen(false)}>Products ▾</a>
              <a className="nav-link p-0 text-muted" href="#rooms" onClick={() => setOpen(false)}>Rooms ▾</a>
              <a className="nav-link p-0 text-muted" href="#inspirations" onClick={() => setOpen(false)}>Inspirations</a>
            </nav>

            <div className="mb-3">
              <input type="search" className="form-control" placeholder="Search for minimalist chair" />
            </div>

            <div className="d-flex align-items-center gap-3">
              <button className="btn btn-link p-0">♡</button>
              <button className="btn btn-link p-0">🛒</button>
              <div style={{
                width: 40, height: 40, borderRadius: '50%',
                backgroundSize: 'cover', backgroundPosition: 'center',
                backgroundImage: `url('/images/avatar.jpg')`
              }} />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
