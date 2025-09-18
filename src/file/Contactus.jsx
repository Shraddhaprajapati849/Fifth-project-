// src/file/Contactus.jsx
import React from "react";

export default function Contactus() {
  // Address string used for map query (URL-encoded)
  const mapQuery =
    "305%2C+Arenja+Corner%2C+Plot+No.+71%2C+Sector+17%2C+Vashi%2C+Navi+Mumbai%2C+400703%2C+India";

  return (
    <section className="py-12 bg-gray-100" id="contact">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center text-green-800 mb-10">
          Contact Us
        </h2>

        <div className="grid gap-8 md:grid-cols-2 items-stretch">
          {/* Contact Card */}
          <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-4 mb-4">
                {/* Optional: add logo at public/logo.png */}
                <img
                  src="/logo.png"
                  alt="Vita Bio International Pvt. Ltd. logo"
                  className="w-16 h-16 object-contain"
                  onError={(e) => {
                    // hide image if not available
                    e.currentTarget.style.display = "none";
                  }}
                />
                <div>
                  <h1 className="text-xl font-bold text-gray-800">
                    Vita Bio International Pvt. Ltd.
                  </h1>
                  <p className="text-sm text-gray-500">
                    Basant Shrivastava — Director
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-gray-700">
                <div>
                  <h3 className="font-medium text-gray-800">Address</h3>
                  <address className="not-italic text-sm">
                    305, Arenja Corner, Plot No. 71, Sector 17, Vashi.
                    <br />
                    NAVI MUMBAI - 400 703. INDIA.
                  </address>
                </div>

                <div>
                  <h3 className="font-medium text-gray-800">Phone</h3>
                  <p className="text-sm">
                    Tel.:{" "}
                    <a
                      href="tel:+912227890000"
                      className="text-blue-600 hover:underline"
                    >
                      +91 22 2789 0000
                    </a>{" "}
                    /{" "}
                    <a
                      href="tel:+912227890037"
                      className="text-blue-600 hover:underline"
                    >
                      2789 0037
                    </a>
                  </p>
                  <p className="text-sm">
                    Mob.:{" "}
                    <a
                      href="tel:+919223385088"
                      className="text-blue-600 hover:underline"
                    >
                      +91 92233 85088
                    </a>
                  </p>
                </div>

                <div>
                  <h3 className="font-medium text-gray-800">Email</h3>
                  <p className="text-sm">
                    <a
                      href="mailto:vitabio15@gmail.com"
                      className="text-blue-600 hover:underline"
                    >
                      vitabio15@gmail.com
                    </a>{" "}
                    /{" "}
                    <a
                      href="mailto:shri@vitabio.in"
                      className="text-blue-600 hover:underline"
                    >
                      shri@vitabio.in
                    </a>
                  </p>
                </div>

                <div>
                  <h3 className="font-medium text-gray-800">Office Timings</h3>
                  <p className="text-sm text-gray-600">
                    Mon – Sat: 10:00 AM – 6:00 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-4 py-2 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700"
              >
                Open in Google Maps
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-md">
            <iframe
              title="Vita Bio - Vashi Office Location"
              className="w-full h-full min-h-[400px]"
              frameBorder="0"
              loading="lazy"
              allowFullScreen
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
