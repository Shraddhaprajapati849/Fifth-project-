// src/file/Products.jsx
import React from "react";


export default function Products() {
  const companies = [
    {
      name: "HARBIN PHARMACEUTICAL GROUP CO., LTD., CHINA",
      image: "/cn.png",
      products: [
        "BENZYL PENICILLIN SODIUM IP (BULK STERILE)",
        "CEFAZOLINE SODIUM IP (BULK STERILE)",
        "CEFTAZIDIME INJECTION IP (BULK STERILE)",
      ],
      subheading: "NEW API's OF HARBIN PHARMA",
      subProducts: [
        "CEFTIZOXIME ACID",
        "CEFOTIAM HYDROCHLORIDE STERILE / CRUDE",
        "CEFOTIAM HCL WITH SODIUM CARBONATE STERILE",
        "CEFTEZOLE SODIUM / ACID",
        "AMINOSALICYLATE SODIUM",
      ],
    },
    {
      name: "SINOPHARM WEIQIDA PHARMACEUTICAL CO. LTD., CHINA",
      image: "/cn.png",
      products: [
        "PEN G / 6 APA / 7 ACA / D7ACA",
        "CEFTRIAXONE SODIUM NON STERILE",
        "CEFUROXIME ACID",
        "POTASSIUM CLAVULANATE DILUTED IP (Potassium Clavulanate with Silicon Dioxide) (1:1)",
        "POTASSIUM CLAVULANATE DILUTED IP (Potassium Clavulanate with Microcrystalline Cellulose) (1:1)",
        "AMOXICILLIN SODIUM WITH POTASSIUM CLAVULANATE (Blend Sterile) (5:1)",
        "AZITHROMYCIN",
      ],
    },
    {
      name: "CHONGQING TIANDI PHARMACEUTICAL CO. LTD.",
      image: "/cn.png",
      products: ["AZTREONAM WITH L ARGININE USP"],
    },
    {
      name: "JIANGSU YUTIAN PHARMACEUTICAL CO LTD., CHINA",
      image: "/cn.png",
      products: ["PRODUCTS UNDER REGISTRATION"],
    },

    // ---- new entries from the image provided ----
    {
      name: "SHANGHAI JINHE BIO-PHARMACEUTICAL CO. LTD., CHINA",
      image: "/cn.png",
      products: ["DOCETAXEL ANHYDROUS", "PACLITAXEL"],
    },
    {
      name: "HAINAN HAIYAO CO., LTD., CHINA",
      image: "/cn.png",
      products: ["MEROPENEM CRUDE"],
    },
    {
      name: "ZHEJIANG STARRY PHARMACEUTICAL CO. LTD., CHINA",
      image: "/cn.png",
      products: ["IOHEXOL", "IODIXANOL", "IOPAMIDOL", "LEVOFLOXACIN"],
    },
    {
      name: "NEW PRODUCTS UNDER DEVELOPMENT",
      image: "/cn.png",
      products: ["IOVERSOL", "IOMPEROL", "GADOBENATE DIMEGLUMINE"],
    },
    {
      name: "SICHUAN RENAN PHARMACEUTICAL CO. LTD.",
      image: "/cn.png",
      products: ["IOPROMIDE"],
    },
    {
      name: "WEINAN MANARECCO PHARMACEUTICAL CO. LTD.",
      image: "/cn.png",
      products: ["GADOBUTROL"],
    },
    {
      name: "POLY ANHUI POLY PHARM CO. LTD",
      image: "/cn.png",
      products: ["GADOTERATE MEGLUMINE", "GADOTERIDOL"],
    },
    {
      name: "SHANGHAI PHARMACEUTICALS INDUSTRY CO. LTD",
      image: "/cn.png",
      products: ["DIATRIZOIC ACID"],
    },
    {
      name: "FUAN PHARMACEUTICAL (GROUP) CO. LTD.",
      image: "/cn.png",
      products: ["NICERGOLINE"],
    },
  ];

  return (
    <section className="bg-gray-50 w-full py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900 mb-12">
          Products Registered with D.C.G.I. <br />
          <span className="text-indigo-600">From World Reputed Manufacturers</span>
        </h2>

        <div className="grid gap-8 md:grid-cols-2">
          {companies.map((company, idx) => (
            <div
              key={idx}
              className="bg-white shadow-md rounded-xl p-6 border border-gray-200 hover:shadow-lg transition"
            >
              {/* Title with image */}
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={company.image}
                  alt="Company logo"
                  className="w-10 h-10 object-contain"
                />
                <h3 className="text-lg md:text-xl font-bold text-indigo-700">
                  {company.name}
                </h3>
              </div>

              {/* Products list */}
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                {company.products.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>

              {/* Subheading if exists */}
              {company.subheading && (
                <>
                  <h4 className="mt-6 font-semibold text-gray-900">
                    {company.subheading}
                  </h4>
                  <ul className="list-disc pl-5 space-y-2 text-gray-700">
                    {company.subProducts?.map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
