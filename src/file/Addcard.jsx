// src/file/Addcard.jsx
import React from "react";

export default function Addcard({ product, onAddToCart }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition flex flex-col">
      {/* Product Image */}
      <div className="h-44 bg-gray-100 flex items-center justify-center overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="object-cover h-full w-full"
          onError={(e) => {
            e.currentTarget.src = "/placeholder-image.png"; // fallback image
          }}
        />
      </div>

      {/* Product Info */}
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-semibold text-gray-900">{product.title}</h3>
        <p className="text-sm text-gray-500 mt-1 flex-1">{product.desc}</p>

        <div className="mt-4 flex items-center justify-between">
          <div>
            <span className="font-bold text-gray-900">₹{product.price}</span>
            <span className="text-xs text-gray-500 ml-2">/ unit</span>
          </div>

          <button
            onClick={() => onAddToCart(product)}
            className="px-3 py-1 rounded-lg bg-green-600 text-white text-sm hover:bg-green-700"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
