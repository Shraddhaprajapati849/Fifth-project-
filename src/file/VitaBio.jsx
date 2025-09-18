import React from "react";


/**
 * Reusable product card for Vita Bio products.
 *
 * Props:
 * - id: product id (number|string)
 * - title: product title
 * - price: numeric price (displayed with ₹)
 * - description: short description
 * - imageSrc: image path/url
 * - onAdd: optional callback (id) => void when Add clicked
 */
export default function VitaBio({
  id,
  title,
  price,
  description,
  imageSrc,
  onAdd,
}) {
  const handleAddToCart = () => {
    if (typeof onAdd === "function") {
      onAdd(id);
      return;
    }
    // fallback behavior (temporary)
    alert(`${title} added to cart (id: ${id})`);
  };

  return (
    <article className="bg-white rounded-2xl shadow p-4 max-w-sm" aria-labelledby={`vitabio-${id}-title`}>
      <div className="h-48 w-full rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
        <img
  src="/download (5).jpg"
  alt={title}
  className="object-contain h-full w-full"
  loading="lazy"
/>

      </div>

      <div className="mt-4">
        <h3 id={`vitabio-${id}-title`} className="text-lg font-semibold">
          {title}
        </h3>

        {description && <p className="text-sm text-gray-500 mt-1">{description}</p>}

        <div className="mt-4 flex items-center justify-between">
          <div>
            <div className="text-xl font-bold">₹{Number(price).toFixed(0)}</div>
            <div className="text-xs text-gray-500">Inclusive of GST (if applicable)</div>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => (window.location.href = `/product/${id}`)}
              className="px-3 py-1 rounded-lg border text-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            >
              View
            </button>

            <button
              type="button"
              onClick={handleAddToCart}
              className="px-3 py-1 rounded-lg bg-green-600 text-white text-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-300"
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}


