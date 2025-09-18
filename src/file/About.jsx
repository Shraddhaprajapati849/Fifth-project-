import React from "react";

export default function About() {
  return (
    <section className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-100 to-green-200 py-16 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
          About <span className="text-green-700">Vita Bio</span>
        </h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Your trusted partner in natural wellness. We believe in the power of
          organic solutions to support a healthier lifestyle.
        </p>
      </div>

      {/* About Content */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <div className="flex justify-center">
          <img
            src="public/photo.png" // <-- apna image public folder me daalo
            alt="About Vita Bio"
            className="rounded-2xl shadow-lg w-full max-w-md object-cover"
          />
        </div>

        {/* Text Content */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">
            Who We Are
          </h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            At Vita Bio, we are passionate about bringing natural and organic
            health products to your home. Our mission is to improve your overall
            well-being with herbal supplements, oils, and nutrition products
            crafted from the finest ingredients.
          </p>

          <h3 className="mt-8 text-xl font-semibold text-gray-800">
            Our Values
          </h3>
          <ul className="mt-4 space-y-3 text-gray-600">
            <li>🌿 100% Natural Ingredients</li>
            <li>✨ Transparency & Trust</li>
            <li>💚 Customer-Centric Approach</li>
            <li>🌍 Sustainable & Eco-Friendly</li>
          </ul>
        </div>
      </div>

      {/* Mission Section */}
      <div className="bg-green-50 py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-semibold text-gray-800">Our Mission</h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            Our mission is to empower individuals to live healthier lives by
            making organic wellness products accessible and affordable. We are
            dedicated to spreading awareness about functional health and the
            benefits of plant-based solutions.
          </p>
        </div>
      </div>
    </section>
  );
}
