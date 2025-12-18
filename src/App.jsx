import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/layouts/Navbar.jsx";
import Footer from "./Homepage/Footer.jsx";
import HomePage from "./components/pages/HomePage.jsx";
import AboutPage from "./components/pages/AboutPage.jsx";
import ContactPage from "./components/pages/ContactPage.jsx";
import PageNotFound from "./components/pages/PageNotFound.jsx";


export default function App() {
  return (
    <>
      <Navbar />
      <main className="min-h-[70vh]">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<PageNotFound />} />
        
        </Routes>
      </main>

      <Footer />
    </>
  );
}
