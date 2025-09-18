// src/file/AddcardPage.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import ProductCard from "./Addcard"; // the reusable product-card component

const PRODUCTS = [
  { id: 1, title: "Herbal Supplements - 250ml", price: 249, image: "/download (3).jpg", desc: "Natural herbal formula to boost immunity and vitality." },
  { id: 2, title: "Ayurvedic Oil - 100ml", price: 199, image: "/pexels-yaazhini-17307533.jpg", desc: "Traditional ayurvedic oil for muscle relief & relaxation." },
  { id: 3, title: "Organic Powder - 500g", price: 349, image: "/pexels-photo-4199098.jpeg", desc: "Organic powder blend for digestion and energy." },
  { id: 4, title: "Detox Juice Pack", price: 149, image: "/download (5).jpg", desc: "Fresh detox juice mix for cleansing and refreshment." },
  { id: 5, title: "Skin & Hair Care Set", price: 549, image: "/download (6).jpg", desc: "Ayurvedic skin & hair set for glow and strength." },
  { id: 6, title: "Wellness Program Voucher", price: 999, image: "/download (4).jpg", desc: "Customized wellness consultation & plans." },
];

const STORAGE_KEY = "vitabio_cart";

export default function AddcardPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // cart stored as { productId: qty }
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  // If navigated with state.productId, add that product once and clear state
  useEffect(() => {
    const pid = Number(location.state?.productId);
    if (pid && !Number.isNaN(pid)) {
      setCart((prev) => ({ ...prev, [pid]: (prev[pid] || 0) + 1 }));
      // remove state so refresh won't repeat
      navigate(location.pathname, { replace: true, state: {} });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state]);

  // persist cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {}
  }, [cart]);

  const cartItems = useMemo(() => {
    return Object.entries(cart)
      .map(([id, qty]) => {
        const p = PRODUCTS.find((pp) => pp.id === Number(id));
        return p ? { ...p, qty } : null;
      })
      .filter(Boolean);
  }, [cart]);

  const total = useMemo(() => cartItems.reduce((s, it) => s + it.price * it.qty, 0), [cartItems]);

  const addOne = (id) => setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  const removeOne = (id) =>
    setCart((prev) => {
      const next = { ...prev };
      if (!next[id]) return next;
      next[id] = next[id] - 1;
      if (next[id] <= 0) delete next[id];
      return next;
    });
  const deleteItem = (id) =>
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  const clearCart = () => setCart({});

  return (
    <section className="py-12 bg-gray-50 min-h-[60vh]">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Your Cart</h2>
          <div className="flex items-center gap-3">
            <Link to="/shop" className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300 text-sm">Continue Shopping</Link>
            <button onClick={clearCart} className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm">Clear Cart</button>
          </div>
        </div>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <p className="text-gray-600 mb-4">Your cart is empty.</p>
            <Link to="/shop" className="inline-block px-5 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">Go to Shop</Link>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <ul className="divide-y">
              {cartItems.map((it) => (
                <li key={it.id} className="flex flex-col md:flex-row items-start md:items-center gap-4 p-4">
                  {/* Left: product card preview (fixed width on md+) */}
                  <div className="w-full md:w-64 flex-shrink-0">
                    <ProductCard product={it} onAddToCart={() => addOne(it.id)} />
                  </div>

                  {/* Right: qty & price controls */}
                  <div className="flex-1 w-full">
                    <div className="flex items-start md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="font-semibold">{it.title}</h3>
                        <p className="text-sm text-gray-500 mt-1">{it.desc}</p>
                      </div>

                      <div className="text-right">
                        <div className="font-semibold">₹{it.price * it.qty}</div>
                        <div className="text-xs text-gray-500">₹{it.price} each</div>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button onClick={() => removeOne(it.id)} className="px-2 py-1 bg-gray-100 rounded">-</button>
                        <div className="px-3 py-1 border rounded text-sm">{it.qty}</div>
                        <button onClick={() => addOne(it.id)} className="px-2 py-1 bg-gray-100 rounded">+</button>
                        <button onClick={() => deleteItem(it.id)} className="ml-4 text-sm text-red-600 hover:underline">Remove</button>
                      </div>

                      <div className="text-right">
                        <div className="text-sm text-gray-600">Subtotal</div>
                        <div className="font-bold text-lg">₹{it.price * it.qty}</div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="p-4 border-t flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600">Total (incl. taxes)</div>
                <div className="text-2xl font-bold">₹{total}</div>
              </div>

              <div className="flex items-center gap-3">
                <button onClick={() => alert("Checkout flow not implemented. Integrate payment gateway.")} className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">Proceed to Checkout</button>
                <Link to="/shop" className="px-4 py-2 border rounded-md text-sm hover:bg-gray-50">Continue Shopping</Link>
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 text-xs text-gray-500 text-center">
          Tip: Cart is stored locally in your browser. To keep cart per-user across devices, integrate server-side cart tied to user accounts.
        </div>
      </div>
    </section>
  );
}
