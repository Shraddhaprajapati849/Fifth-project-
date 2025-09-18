import React, { useState } from "react";

export default function Join() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return alert("Please enter your email!");
    // Yaha API call kar sakte ho (backend ko bhejne ke liye)
    console.log("User joined with email:", email);
    setJoined(true);
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 flex items-center justify-center px-4">
      <div className="max-w-lg w-full bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center text-indigo-700">
          Join Our Community
        </h1>
        <p className="text-gray-600 text-center mt-2">
          Be the first to know about wellness tips, new products, and exclusive
          offers.
        </p>

        {!joined ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />

            <button
              type="submit"
              className="w-full py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition"
            >
              Join Now
            </button>
          </form>
        ) : (
          <div className="mt-6 text-center">
            <p className="text-green-600 font-medium">
              🎉 Thank you for joining!
            </p>
            <p className="text-gray-500 text-sm mt-1">
              Check your inbox for confirmation.
            </p>
          </div>
        )}

        {/* WhatsApp community CTA */}
        <div className="mt-8 text-center">
          <p className="text-gray-700">Or join our WhatsApp community 👇</p>
          <a
            href="https://chat.whatsapp.com/your-group-link"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-3 px-5 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
          >
            Join on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
