import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: "/", label: "الرئيسية", icon: "🏠" },
    { path: "/market", label: "السوق", icon: "🛒" },
    { path: "/add-product", label: "أضف منتج", icon: "➕" },
    { path: "/help", label: "المساعدة", icon: "❓" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-gradient-to-r from-emerald-800 to-emerald-700 text-white py-4 shadow-xl fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* الشعار */}
          <Link to="/" className="flex items-center space-x-4 space-x-reverse">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full flex items-center justify-center shadow-lg border-2 border-amber-300">
              <span className="text-amber-800 font-bold text-lg md:text-xl">
                🛒
              </span>
            </div>
            <div className="text-right">
              <h1 className="text-xl md:text-2xl font-bold text-white">
                بدّلها
              </h1>
              <p className="text-emerald-200 text-xs md:text-sm">
                سوق التبادل الأول
              </p>
            </div>
          </Link>

          {/* قائمة التنقل */}
          <nav className="hidden md:flex items-center space-x-2 space-x-reverse">
            <div className="flex items-center space-x-1 space-x-reverse bg-emerald-750 px-6 py-3 rounded-full border border-emerald-600 shadow-lg">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-2 transition-all duration-300 font-medium rounded-full text-sm ${
                    isActive(item.path)
                      ? "bg-emerald-200 text-emerald-800 shadow-md"
                      : "text-emerald-100 hover:text-white hover:bg-emerald-600"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          {/* زر تسجيل الدخول */}
          <div className="flex items-center space-x-3 space-x-reverse">
            <button className="bg-amber-50 text-amber-800 px-4 py-2 md:px-6 md:py-3 rounded-full font-bold hover:transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center space-x-2 space-x-reverse text-sm md:text-base">
              <span className="text-base md:text-lg">👤</span>
              <span>تسجيل الدخول</span>
            </button>

            {/* زر القائمة للجوال */}
            <button
              className="md:hidden w-10 h-10 bg-emerald-750 rounded-full flex items-center justify-center text-amber-100 hover:text-white transition-all duration-300 border border-emerald-600 shadow-lg"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span className="text-lg">{isMenuOpen ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>

        {/* القائمة المنسدلة للجوال */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 bg-emerald-750 rounded-2xl p-4 border border-emerald-600 shadow-2xl">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`py-3 px-4 transition-all duration-300 font-medium rounded-xl flex items-center space-x-3 space-x-reverse ${
                    isActive(item.path)
                      ? "bg-white text-emerald-800"
                      : "text-emerald-100 hover:text-white hover:bg-emerald-600"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      isActive(item.path) ? "bg-emerald-100" : "bg-emerald-600"
                    }`}
                  >
                    <span
                      className={
                        isActive(item.path)
                          ? "text-emerald-800"
                          : "text-amber-200"
                      }
                    >
                      {item.icon}
                    </span>
                  </div>
                  <span className="text-sm">{item.label}</span>
                </Link>
              ))}

              {/* زر تسجيل الدخول في الموبايل */}
              <button className="mt-3 bg-amber-50 text-amber-800 py-3 rounded-xl font-bold hover:bg-amber-100 transition-all duration-300 shadow-lg flex items-center justify-center space-x-2 space-x-reverse text-sm">
                <span className="text-base">👤</span>
                <span>تسجيل الدخول</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
