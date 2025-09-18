// src/file/Shopnow.jsx
import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";

const PRODUCTS = [
  {
    id: 1,
    title: "Herbal Supplements - 250ml",
    price: 249,
    category: "Supplements",
    image: "/download (3).jpg",
    desc: "Natural herbal formula to boost immunity and vitality.",
  },
  {
    id: 2,
    title: "Ayurvedic Oil - 100ml",
    price: 199,
    category: "Oils",
    image: "/pexels-yaazhini-17307533.jpg",
    desc: "Traditional ayurvedic oil for muscle relief & relaxation.",
  },
  {
    id: 3,
    title: "Organic Powder - 500g",
    price: 349,
    category: "Powders",
    image: "/pexels-photo-4199098.jpeg",
    desc: "Organic powder blend for digestion and energy.",
  },
  {
    id: 4,
    title: "Detox Juice Pack",
    price: 149,
    category: "Juices",
    image: "/download (5).jpg",
    desc: "Fresh detox juice mix for cleansing and refreshment.",
  },
  {
    id: 5,
    title: "Skin & Hair Care Set",
    price: 549,
    category: "Personal Care",
    image: "/download (6).jpg",
    desc: "Ayurvedic skin & hair set for glow and strength.",
  },
  {
    id: 6,
    title: "Wellness Program Voucher",
    price: 999,
    category: "Programs",
    image: "/download (4).jpg",
    desc: "Customized wellness consultation & plans.",
  },
];

export default function Shopnow() {
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState({}); // { productId: qty }
  const [showCart, setShowCart] = useState(false);

  const categories = useMemo(() => {
    const cats = new Set(PRODUCTS.map((p) => p.category));
    return ["All", ...Array.from(cats)];
  }, []);

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesQuery =
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.desc.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === "All" ? true : p.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [query, category]);

  const addToCart = (productId) => {
    setCart((prev) => {
      const next = { ...prev };
      next[productId] = (next[productId] || 0) + 1;
      return next;
    });
  };

  // === FIXED: navigate to /addcard and pass productId in state ===
  const handleAddAndGo = (productId) => {
    // navigate to Addcard page and pass productId so Addcard.jsx can add it
    navigate("/addcard", { state: { productId } });
  };

  const removeFromCart = (productId) => {
    setCart((prev) => {
      const next = { ...prev };
      if (!next[productId]) return prev;
      next[productId] = next[productId] - 1;
      if (next[productId] <= 0) delete next[productId];
      return next;
    });
  };

  const clearCart = () => setCart({});
  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);

  const cartItems = useMemo(() => {
    return Object.entries(cart).map(([id, qty]) => {
      const prod = PRODUCTS.find((p) => p.id === Number(id));
      return { ...prod, qty };
    });
  }, [cart]);

  const cartTotal = useMemo(() => {
    return cartItems.reduce((sum, it) => sum + it.price * it.qty, 0);
  }, [cartItems]);

  return (
    <section id="shopnow" className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Shop Now</h2>
            <p className="text-sm text-gray-600 mt-1">Natural & ayurvedic products by Vita Bio.</p>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex items-center gap-2 bg-white rounded-lg p-2 shadow-sm">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
                className="outline-none text-sm px-2 py-1 w-48"
              />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="text-sm px-2 py-1 outline-none"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={() => setShowCart((s) => !s)}
              className="relative inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700"
              aria-label="Open cart"
            >
              Cart
              <span className="text-xs bg-white text-green-700 rounded-full px-2 py-0.5 font-semibold">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Products grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition flex flex-col"
            >
              <div className="h-44 bg-gray-100 flex items-center justify-center overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="object-cover h-full w-full"
                  onError={(e) => {
                    e.currentTarget.src = "/placeholder-image.png";
                  }}
                />
              </div>

              <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-semibold text-gray-900">{p.title}</h3>
                <p className="text-sm text-gray-500 mt-1 flex-1">{p.desc}</p>

                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-gray-900">₹{p.price}</span>
                    <span className="text-xs text-gray-500 ml-2">/ unit</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Add to cart then navigate to /addcard (passes productId) */}
                    <button
                      onClick={() => handleAddAndGo(p.id)}
                      className="px-3 py-1 rounded-lg bg-blue-600 text-white text-sm hover:bg-blue-700"
                    >
                      Add to cart
                    </button>

                    {/* Quick Buy */}
                    <button
                      onClick={() => {
                        addToCart(p.id);
                        setShowCart(true);
                      }}
                      className="px-3 py-1 rounded-lg border text-sm"
                    >
                      Buy
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Cart drawer / modal (simple) */}
        {showCart && (
          <div className="fixed inset-0 z-40 flex items-end md:items-center justify-center md:justify-end">
            {/* backdrop */}
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => setShowCart(false)}
            />

            <div className="relative bg-white w-full md:w-96 max-h-[80vh] overflow-y-auto rounded-t-lg md:rounded-l-lg md:rounded-r-none shadow-xl p-4 z-50">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold">Your Cart ({cartCount})</h4>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      clearCart();
                    }}
                    className="text-sm text-red-600 hover:underline"
                  >
                    Clear
                  </button>
                  <button
                    onClick={() => setShowCart(false)}
                    className="px-3 py-1 rounded bg-gray-100 text-sm"
                  >
                    Close
                  </button>
                </div>
              </div>

              {cartItems.length === 0 ? (
                <p className="text-sm text-gray-500">Your cart is empty.</p>
              ) : (
                <div className="space-y-3">
                  {cartItems.map((it) => (
                    <div
                      key={it.id}
                      className="flex items-center gap-3 border rounded p-2"
                    >
                      <img
                        src={it.image}
                        alt={it.title}
                        className="w-14 h-14 object-cover rounded"
                        onError={(e) => (e.currentTarget.src = "/placeholder-image.png")}
                      />
                      <div className="flex-1">
                        <div className="font-medium text-sm">{it.title}</div>
                        <div className="text-xs text-gray-500">₹{it.price} x {it.qty}</div>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => removeFromCart(it.id)}
                            className="px-2 py-1 bg-gray-100 rounded"
                          >
                            -
                          </button>
                          <span className="px-2 text-sm">{it.qty}</span>
                          <button
                            onClick={() => addToCart(it.id)}
                            className="px-2 py-1 bg-gray-100 rounded"
                          >
                            +
                          </button>
                        </div>
                        <div className="text-sm font-semibold">₹{it.price * it.qty}</div>
                      </div>
                    </div>
                  ))}

                  <div className="border-t pt-3 flex items-center justify-between">
                    <div className="text-sm font-medium">Total</div>
                    <div className="text-lg font-bold">₹{cartTotal}</div>
                  </div>

                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => {
                        // placeholder checkout
                        alert("Checkout flow not implemented. Use backend/payment gateway.");
                      }}
                      className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg"
                    >
                      Proceed to Checkout
                    </button>
                    <button
                      onClick={() => setShowCart(false)}
                      className="px-4 py-2 border rounded-lg"
                    >
                      Continue Shopping
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
