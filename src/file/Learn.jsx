// File: Learn.jsx
import React from "react";
import VitaBio from "./VitaBio"; // ✅ missing import add kiya

export default function Learn() {
  const resources = [
    { id: 1, title: "Introduction to Herbal Supplements", type: "Article", link: "#" },
    { id: 2, title: "Seed Cycling Basics", type: "Video", link: "#" },
    { id: 3, title: "Functional Nutrition for Wellness", type: "Course", link: "#" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6 mt-10">
      <div className="max-w-5xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-semibold">Learn with Vita Bio</h1>
          <p className="text-gray-600 mt-1">
            Curated resources to understand functional health & supplements.
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <section className="col-span-2">
            <div className="bg-white shadow-sm rounded-2xl p-5">
              <h2 className="text-xl font-medium mb-3">Recommended resources</h2>
              <ul className="space-y-3">
                {resources.map((r) => (
                  <li
                    key={r.id}
                    className="flex items-center justify-between p-3 border rounded-lg"
                  >
                    <div>
                      <div className="font-semibold">{r.title}</div>
                      <div className="text-sm text-gray-500">{r.type}</div>
                    </div>
                    <a
                      href={r.link}
                      className="px-3 py-1 rounded-full border text-sm hover:bg-gray-100"
                    >
                      Open
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 bg-white shadow-sm rounded-2xl p-5">
              <h2 className="text-xl font-medium mb-3">Notes</h2>
              <p className="text-gray-600">
                Use this page to collect articles, videos, and product guides.
                Click the VitaBio card to go to the product details or add to cart.
              </p>
            </div>
          </section>

          <aside>
            <VitaBio
              id={101}
              title="Vita Bio - Herbal Supplement"
              price={499}
              description="Immunity & wellness formula. 250ml bottle."
              imageSrc="/images/vitabio-product.jpg"
            />
          </aside>
        </main>
      </div>
    </div>
  );
}
