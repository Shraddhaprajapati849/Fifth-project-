import React from "react";

const SERVICES = [
  {
    id: 1,
    title: "Product Consultation",
    desc: "Get personalised recommendations based on your health goals and lifestyle. Our experts suggest the right supplements & dosages.",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M12 2v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M21 12h-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 22v-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 12h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Custom Blends",
    desc: "Tailor-made herbal blends created to match your needs — from immunity boosters to sleep support formulas.",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M12 3v18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 12h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Seed Cycling Program",
    desc: "Guided seed-cycling plans for hormonal balance — resources, kits, and follow-up support to track progress.",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M12 2a10 10 0 100 20 10 10 0 000-20z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 4,
    title: "Quality Testing & Certification",
    desc: "All batches undergo rigorous quality checks and third-party lab testing to ensure potency and safety.",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 5,
    title: "Subscriptions & Refill Packs",
    desc: "Auto-refill plans with discounted pricing and convenient scheduling so you never run out of your essentials.",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M21 12a9 9 0 10-9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M21 3v6h-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 6,
    title: "Wholesale & Bulk Orders",
    desc: "Business partnerships and bulk supply for clinics, stores, and online sellers with flexible pricing.",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M3 7h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5 7v10a2 2 0 002 2h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <header className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Our Services</h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            From personalised consultations to bulk orders — we support individuals and businesses with trusted natural solutions.
          </p>
        </header>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <article key={s.id} className="bg-green-50 border border-green-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white rounded-lg shadow-inner text-green-700">{s.icon}</div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{s.title}</h3>
                  <p className="mt-2 text-gray-600 text-sm">{s.desc}</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <a
                  href="/contactus"
                  className="text-sm font-medium text-green-700 hover:underline"
                >
                  Learn more
                </a>

                <button
                  type="button"
                  onClick={() => window.location.href = "/contactus"}
                  className="px-3 py-1 rounded-lg bg-green-700 text-white text-sm hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-green-200"
                >
                  Get Started
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-semibold">Want a custom plan for your needs?</h3>
            <p className="mt-2 text-sm opacity-90">Contact our team for tailored blends, subscription pricing, or business inquiries.</p>
          </div>

          <div className="flex gap-3">
            <a
              href="/contactus"
              className="px-5 py-3 bg-white text-green-700 rounded-md font-medium hover:opacity-95"
            >
              Contact Us
            </a>
            <a
              href="/join"
              className="px-5 py-3 border border-white/40 rounded-md font-medium hover:bg-white/10"
            >
              Join Community
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
