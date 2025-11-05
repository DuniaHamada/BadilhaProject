// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import MarketPage from "./pages/MarketPage";
import AddProductPage from "./pages/AddProductPage";
import HelpPage from "./pages/HelpPage";

/**
 * المكون الرئيسي للتطبيق
 */
function App() {
  return (
    <Router>
      <div
        className="min-h-screen bg-gradient-to-b from-gray-50 to-white"
        dir="rtl"
      >
        <Navbar />
        {/* إضافة padding-top لجميع الصفحات */}
        <div className="pt-24">
          {" "}
          {/* يتناسب مع ارتفاع النافبار الثابت */}
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/market" element={<MarketPage />} />

            <Route path="/add-product" element={<AddProductPage />} />
            <Route path="/help" element={<HelpPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
