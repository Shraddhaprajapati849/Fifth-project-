// src/file/Footer.jsx
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-white text-gray-800 shadow-inner border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row items-center md:justify-between gap-8">
          {/* Left: Logo + Company Name */}
          <div className="flex items-center gap-4">
            <img
              src="/Vivid Blue and Red Logo Design.png"
              alt="Vita Bio logo"
              className="w-16 h-auto object-contain"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <h3 className="text-lg font-bold tracking-wide text-gray-900">
              Vita Bio International Pvt. Ltd.
            </h3>
          </div>

          {/* Right: Address */}
          <div className="text-center md:text-right text-sm space-y-2">
            <p>
              305, Arenja Corner, Plot No.71, Sector - 17, Vashi,
              <br />
              Navi Mumbai - 400 703.
            </p>
          </div>
        </div>

        {/* Divider Line */}
        <div className="my-6 border-t border-red-500"></div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between text-xs text-gray-600">
          {/* Left: © text */}
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-medium">Vita Bio International Pvt. Ltd.</span> — All
            rights reserved.
          </p>

          {/* Right: Email */}
          <p className="mt-2 md:mt-0">
            <strong className="text-gray-700">E-mail:</strong>{" "}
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
      </div>
    </footer>
  );
}
