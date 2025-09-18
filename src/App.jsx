import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./file/Header";
import Home from "./file/Home";
import Hero from "./file/Hero";
import Products from "./file/Products";
import About from "./file/About";
import Services from "./file/Services";
import Contact from "./file/Contact";
import Gallery from "./file/Gallery";
import Service from "./file/Service.jsx";
import Contactus from "./file/Contactus.jsx";
import Footer from "./file/Footer.jsx";
import Shopnow from "./file/Shopnow.jsx";
import Addcard from "./file/Addcard.jsx";
import AddcardPage from "./file/AddcardPage";
import Learn from "./file/Learn.jsx";
import Join from "./file/Join.jsx";

function App() {
  return (
    <BrowserRouter>
      <Header />

      {/* top padding equals header height so header doesn't overlap content */}
      <main className="pt-20">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Products />
                <Gallery />
                <Service />
                <Contactus />
                <Footer />
              </>
            }
          />

          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products" element={<Products />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/service" element={<Service />} />
          <Route path="/contactus" element={<Contactus />} />
          <Route path="/footer" element={<Footer />} />
          <Route path="/shop" element={<Shopnow />} />
          <Route path="/addcard" element={<Addcard />} />
          <Route path="/addcardpage" element={<AddcardPage />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/join" element={<Join />} />
          <Route path="/about" element={<About />} />

        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
