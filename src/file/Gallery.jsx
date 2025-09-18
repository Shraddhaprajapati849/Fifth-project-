// src/file/Gallery.jsx
import React, { useState, useEffect } from "react";

const IMAGES = [
  // put these files in public/gallery/
  { src: "public/pexels-kindelmedia-7667900.jpg", alt: "Vita Bio - Herbal Supplement Bottle", category: "Supplements", caption: "Herbal Supplement - 250ml" },
  { src: "public/pexels-noratopicals-7038206.jpg", alt: "Vita Bio - Immunity Oil", category: "Oils", caption: "Immunity Support Oil" },
  { src: "public/pexels-photo-4483862.jpeg", alt: "Vita Bio - Packaging", category: "Packaging", caption: "Sustainable Packaging Design" },
  { src: "public/pexels-photo-4210612.jpeg", alt: "Vita Bio - Capsules", category: "Supplements", caption: "Daily Capsules - 60 count" },
  { src: "public/pexels-johndetochka-8856770.jpg", alt: "Vita Bio - Massage Oil", category: "Oils", caption: "Relaxing Massage Oil" },
  { src: "public/pexels-photo-7309212.jpeg", alt: "Vita Bio - Box Closeup", category: "Packaging", caption: "Product Box Detail" },
  { src: "public/download.jpg", alt: "Vita Bio - Syrup Bottle", category: "Supplements", caption: "Herbal Syrup - 100ml" },
  { src: "public/Vivid Blue and Red Logo Design.png", alt: "Vita Bio - Label Art", category: "Packaging", caption: "Label Artwork" },
];

const CATEGORIES = ["All", ...Array.from(new Set(IMAGES.map((i) => i.category)))];

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [openIndex, setOpenIndex] = useState(null); // null = closed

  const items = IMAGES.filter((img) => filter === "All" ? true : img.category === filter);

  useEffect(() => {
    function onKey(e) {
      if (openIndex === null) return;
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowRight") setOpenIndex((i) => (i === null ? null : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setOpenIndex((i) => (i === null ? null : (i - 1 + items.length) % items.length));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, items.length]);

  function openAt(index) {
    setOpenIndex(index);
  }

  function next() {
    setOpenIndex((i) => (i === null ? null : (i + 1) % items.length));
  }
  function prev() {
    setOpenIndex((i) => (i === null ? null : (i - 1 + items.length) % items.length));
  }

  return (
    <section className="py-12 px-4 md:px-6 bg-white bg-gray-300">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-4">Vita Bio Gallery</h2>
        <p className="text-gray-600 mb-6">Explore our product shots, packaging and oils. Click to enlarge.</p>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                filter === c ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-800 hover:bg-gray-200"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 ">
          {items.map((img, i) => (
            <button
              key={img.src}
              onClick={() => openAt(i)}
              className="group block rounded-lg overflow-hidden focus:outline-none focus:ring-2 focus:ring-indigo-500"
              aria-label={`Open ${img.alt}`}
            >
              <div className="w-full aspect-[4/3]">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition duration-200"
                />
              </div>
              <div className="mt-2 text-left">
                <div className="text-sm font-semibold text-gray-800">{img.caption}</div>
                <div className="text-xs text-gray-500">{img.category}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox modal */}
      {openIndex !== null && items[openIndex] && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setOpenIndex(null)}
            aria-hidden="true"
          />
          <div className="relative max-w-4xl w-full mx-4 md:mx-0">
            <button
              onClick={() => setOpenIndex(null)}
              className="absolute top-3 right-3 z-10 bg-white rounded-full p-2 shadow hover:bg-gray-100"
              aria-label="Close gallery"
            >
              ✕
            </button>

            <div className="bg-white rounded-lg overflow-hidden">
              <div className="relative">
                <img src={items[openIndex].src} alt={items[openIndex].alt} className="w-full max-h-[70vh] object-contain bg-gray-50" />
                {/* prev/next */}
                <button
                  onClick={(e) => { e.stopPropagation(); prev(); }}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 rounded-full p-2 shadow hover:bg-white"
                  aria-label="Previous image"
                >
                  ‹
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); next(); }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 rounded-full p-2 shadow hover:bg-white"
                  aria-label="Next image"
                >
                  ›
                </button>
              </div>

              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900">{items[openIndex].caption}</h3>
                <p className="text-sm text-gray-600">{items[openIndex].alt}</p>
                <div className="mt-3 flex items-center justify-between">
                  <div className="text-xs text-gray-500">{items[openIndex].category}</div>
                  <div className="text-xs text-gray-400">{openIndex + 1} / {items.length}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
