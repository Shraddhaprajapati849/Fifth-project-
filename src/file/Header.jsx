// src/file/Header.jsx
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const btnRef = useRef(null);

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Close when clicking outside menu (and not the button)
  useEffect(() => {
    const onClick = (e) => {
      if (!open) return;
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        btnRef.current &&
        !btnRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  // Prevent body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Top contact bar */}
      <div className="fixed top-0 left-0 w-full z-50">
        <div className="bg-[#f8fafc] border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between h-9 text-xs text-gray-700">
              <div className="hidden sm:block">Natural • Ayurvedic • Trusted</div>
              <div className="flex items-center gap-4 justify-end">
                <a href="tel:+912227890000" className="flex items-center gap-1 hover:text-blue-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5.5C3 6.328 3.672 7 4.5 7h1.5c.828 0 1.5-.672 1.5-1.5V5A2.5 2.5 0 004.5 2.5H4.5A1.5 1.5 0 003 4v1.5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 18.5a2.5 2.5 0 00-2.5-2.5h-1.5c-.828 0-1.5.672-1.5 1.5V19A2.5 2.5 0 0017.5 21H17.5A1.5 1.5 0 0019 19.5V18.5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7l8 10" />
                  </svg>
                  <span className="hidden sm:inline">+91 22 2789 0000</span>
                </a>

                <a href="mailto:vitabio15@gmail.com" className="flex items-center gap-1 hover:text-blue-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.5 5L18 8m0 8V8a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h10a2 2 0 002-2z" />
                  </svg>
                  <span className="hidden sm:inline">vitabio15@gmail.com</span>
                </a>

                <a href="https://www.google.com/maps/search/?api=1&query=305+Arenja+Corner+Vashi" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-blue-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c1.657 0 3-1.343 3-3S13.657 5 12 5 9 6.343 9 8s1.343 3 3 3z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s8-4.5 8-10a8 8 0 10-16 0c0 5.5 8 10 8 10z" />
                  </svg>
                  <span className="hidden sm:inline">Vashi, Navi Mumbai</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Main header below top bar */}
        <header className="bg-white shadow-sm">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between h-16 md:h-20">
              {/* Logo + title */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center">
                  <img src="/Vivid Blue and Red Logo Design.png" alt="Vita Bio" className="h-full w-full object-contain" />
                </div>
                <div className="text-lg md:text-2xl font-extrabold text-gray-900">Vita Bio</div>
              </div>

              {/* Desktop nav */}
              <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
                <Link to="/" className="text-base text-gray-900 font-medium">Home</Link>
                <Link to="/about" className="text-base text-gray-600 hover:text-gray-900">About</Link>
                <Link to="/services" className="text-base text-gray-600 hover:text-gray-900">Services</Link>
                <Link to="/contact" className="text-base text-gray-600 hover:text-gray-900">Contact</Link>
                <Link to="/shop" className="text-base text-gray-600 hover:text-gray-900">Shop</Link>
                <Link to="/join" className="px-4 py-2 rounded-md bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors">Join</Link>
              </nav>

              {/* Mobile hamburger */}
              <div className="md:hidden flex items-center">
                <button
                  ref={btnRef}
                  onClick={() => setOpen((v) => !v)}
                  aria-label="Open menu"
                  aria-expanded={open}
                  className="inline-flex items-center justify-center p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    {open ? (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                    )}
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Backdrop - shown only when open */}
        <div
          aria-hidden={!open}
          onClick={() => setOpen(false)}
          className={`md:hidden fixed inset-0 z-40 transition-opacity duration-200 ${open ? "opacity-60 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
          style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
        />

        {/* Mobile Menu Panel */}
        <div
          ref={menuRef}
          className={`md:hidden fixed left-0 right-0 top-[64px] z-50 transform transition-all duration-200 ${
            open ? "translate-y-0 opacity-100 pointer-events-auto" : "-translate-y-4 opacity-0 pointer-events-none"
          }`}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <nav className="bg-white rounded-b-lg shadow-md overflow-hidden">
              <ul className="flex flex-col py-2">
                <li>
                  <Link to="/" onClick={() => setOpen(false)} className="block px-4 py-3 text-gray-900 font-medium hover:bg-gray-50">
                    Home
                  </Link>
                </li>

                <li>
                  <Link to="/about" onClick={() => setOpen(false)} className="block px-4 py-3 text-gray-700 hover:bg-gray-50">
                    About
                  </Link>
                </li>

                <li>
                  <Link to="/services" onClick={() => setOpen(false)} className="block px-4 py-3 text-gray-700 hover:bg-gray-50">
                    Services
                  </Link>
                </li>

                <li>
                  <Link to="/contact" onClick={() => setOpen(false)} className="block px-4 py-3 text-gray-700 hover:bg-gray-50">
                    Contact
                  </Link>
                </li>

                <li>
                  <Link to="/shop" onClick={() => setOpen(false)} className="block px-4 py-3 text-gray-700 hover:bg-gray-50">
                    Shop
                  </Link>
                </li>

                {/* Join button always visible in mobile menu */}
                <li className="px-4 py-3">
                  <Link
                    to="/join"
                    onClick={() => setOpen(false)}
                    className="block text-center px-4 py-2 rounded-md bg-indigo-600 text-white font-medium hover:bg-indigo-700"
                  >
                    Join
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </>
  );
}
