import React from "react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="bg-blue-100 w-full">
      <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 items-start gap-9">
          {/* left content */}
          <div className="md:col-span-7 mt-20">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-gray-900">
              Natural & <br /> Organic Products
            </h1>

            <p className="mt-6 max-w-xl text-gray-600 text-base md:text-lg">
              Discover our range of natural and organic products designed to
              improve your health and well-being. From supplements to self-care
              oils — we’ve got you covered.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white rounded-md font-medium hover:bg-indigo-700 transition"
              >
                Shop Now
              </Link>

              <Link
                to="/learn"
                className="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-800 rounded-md font-medium hover:bg-gray-50 transition"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* right image */}
          <div className="md:col-span-5 flex justify-center md:justify-end">
            <div className="w-[260px] md:w-[340px] lg:w-[420px]">
              <img
                src="/medicine.webp"
                alt="Product"
                className="w-full h-auto object-contain drop-shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
