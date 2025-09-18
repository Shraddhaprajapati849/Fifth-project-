// src/file/Service.jsx
import React from "react";

const services = [
  {
    id: 1,
    title: "Herbal Supplements",
    description:
      "Maharashtra ke liye specially crafted herbal supplements jo immunity aur health ko boost karte hain.",
    image: "/download (3).jpg",
  },
  {
    id: 2,
    title: "Ayurvedic Oils",
    description:
      "Traditional ayurvedic oils jo stress relief aur body wellness ke liye popular hain.",
    image: "/pexels-yaazhini-17307533.jpg",
  },
  {
    id: 3,
    title: "Organic Powders",
    description:
      "Natural aur organic powders jo digestion aur energy improve karte hain.",
    image: "/pexels-photo-4199098.jpeg",
  },
  {
    id: 4,
    title: "Wellness Programs",
    description:
      "Customized health & wellness programs Maharashtra ke lifestyle ke hisaab se.",
    image: "/download (4).jpg",
  },
  {
    id: 5,
    title: "Detox Juices",
    description:
      "Fresh herbal detox juices jo body ko cleanse aur refresh karte hain.",
    image: "public/download (5).jpg",
  },
  {
    id: 6,
    title: "Skin & Hair Care",
    description:
      "Ayurvedic skin aur hair care products jo natural glow aur strong hair ke liye bane hain.",
    image: "public/download (6).jpg",
  },
];


export default function Service() {
  return (
    <section className="py-12 bg-gray-50" id="services bg-navy-200" >
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-green-800 mb-8">
          Vita Bio Services in Maharashtra
        </h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-green-700">
                  {service.title}
                </h3>
                <p className="text-gray-600 mt-2">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
