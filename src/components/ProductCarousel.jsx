import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function ProductCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const featuredProducts = [
    {
      id: 1,
      name: "آيفون 13 برو",
      description: "بحالة ممتازة مع جميع الملحقات",
      category: "إلكترونيات",
      type: "تبادل",
      wanted: "لاب توب ماك بوك",
      price: null,
      rating: 4.8,
    },
    {
      id: 2,
      name: "ساعة أبل سيريس 6",
      description: "شاشة دائرة بالكامل، بحالة جديدة",
      category: "إلكترونيات",
      type: "تبادل",
      wanted: "سماعات لاسلكية",
      price: null,
      rating: 4.5,
    },
    {
      id: 3,
      name: "كاميرا كانون EOS",
      description: "كاميرا احترافية مع 3 عدسات",
      category: "إلكترونيات",
      type: "بيع",
      wanted: null,
      price: "1,200 ₪",
      rating: 4.9,
    },
    {
      id: 4,
      name: "سماعات سوني WH-1000XM4",
      description: "إلغاء ضوضاء، لون أسود",
      category: "إلكترونيات",
      type: "مجاني",
      wanted: null,
      price: null,
      rating: 4.7,
    },
  ];

  useEffect(() => {
    setIsVisible(true);

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredProducts.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredProducts.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + featuredProducts.length) % featuredProducts.length
    );
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const getTypeColor = (type) => {
    switch (type) {
      case "تبادل":
        return "bg-emerald-500";
      case "بيع":
        return "bg-amber-500";
      case "مجاني":
        return "bg-blue-500";
      default:
        return "bg-gray-500";
    }
  };

  const getTypeTextColor = (type) => {
    switch (type) {
      case "تبادل":
        return "text-emerald-600";
      case "بيع":
        return "text-amber-600";
      case "مجاني":
        return "text-blue-600";
      default:
        return "text-gray-600";
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "تبادل":
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z"
              clipRule="evenodd"
            />
          </svg>
        );
      case "بيع":
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5V6a2 2 0 10-4 0v1h4zm-6 3a1 1 0 112 0 1 1 0 01-2 0zm7-1a1 1 0 100 2 1 1 0 000-2z"
              clipRule="evenodd"
            />
          </svg>
        );
      case "مجاني":
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        );
      default:
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5V6a2 2 0 10-4 0v1h4zm-6 3a1 1 0 112 0 1 1 0 01-2 0zm7-1a1 1 0 100 2 1 1 0 000-2z"
              clipRule="evenodd"
            />
          </svg>
        );
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case "إلكترونيات":
        return (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
              clipRule="evenodd"
            />
          </svg>
        );
      default:
        return (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5V6a2 2 0 10-4 0v1h4zm-6 3a1 1 0 112 0 1 1 0 01-2 0zm7-1a1 1 0 100 2 1 1 0 000-2z"
              clipRule="evenodd"
            />
          </svg>
        );
    }
  };

  return (
    <section className="py-16 bg-gradient-to-b from-emerald-50 to-white relative overflow-hidden">
      {/* خلفية دائرية متحركة */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-amber-200 rounded-full opacity-15 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-40 h-40 bg-blue-200 rounded-full opacity-10 animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* العنوان الرئيسي */}
        <div className="text-center mb-12">
          <div
            className={`transform transition-all duration-1000 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              منتجات <span className="text-emerald-600">مميزة</span> للتبادل
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              اكتشف أحدث المنتجات المتاحة للتبادل والبيع والمجانية
            </p>
          </div>
        </div>

        {/* السلايدر الدائري */}
        <div
          className={`relative max-w-4xl mx-auto transform transition-all duration-1000 delay-300 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          {/* الحاوية الرئيسية للسلايدر */}
          <div className="relative h-96  overflow-hidden  ">

            {/* المنتجات في دائرة */}
            {featuredProducts.map((product, index) => {
              const angle = (index * 360) / featuredProducts.length;
              const radius = 140;
              const currentAngle =
                (angle - (currentSlide * 360) / featuredProducts.length) % 360;

              const x = Math.cos((currentAngle * Math.PI) / 180) * radius;
              const y = Math.sin((currentAngle * Math.PI) / 180) * radius;

              const scale = Math.abs(currentAngle) < 45 ? 1 : 0.7;
              const opacity = Math.abs(currentAngle) < 60 ? 1 : 0.5;
              const zIndex = Math.abs(currentAngle) < 45 ? 20 : 10;

              return (
                <div
                  key={product.id}
                  className={`absolute top-1/2 left-1/2 transition-all duration-700 ease-in-out transform -translate-x-1/2 -translate-y-1/2 ${
                    Math.abs(currentAngle) < 45 ? "cursor-pointer" : ""
                  }`}
                  style={{
                    transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${scale})`,
                    opacity: opacity,
                    zIndex: zIndex,
                  }}
                >
                  <div className="bg-white rounded-xl shadow-md border border-gray-200 p-3 w-40 transition-all duration-300 hover:shadow-lg hover:border-emerald-200">
                    {/* أيقونة المنتج */}
                    <div className="relative h-24 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg mb-2 flex items-center justify-center">
                      <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                        {getCategoryIcon(product.category)}
                      </div>

                      {/* شارة النوع */}
                      <div
                        className={`absolute top-1 right-1 ${getTypeColor(
                          product.type
                        )} text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1`}
                      >
                        {getTypeIcon(product.type)}
                      </div>

                      {/* التقييم */}
                      <div className="absolute bottom-1 left-1 bg-white/90 px-2 py-1 rounded-full text-xs flex items-center gap-1">
                        <svg
                          className="w-3 h-3 text-amber-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-gray-700 text-xs">
                          {product.rating}
                        </span>
                      </div>
                    </div>

                    {/* معلومات المنتج */}
                    <div className="text-center">
                      <h3 className="font-bold text-gray-900 text-xs mb-1 truncate">
                        {product.name}
                      </h3>
                      <p className="text-gray-600 text-xs mb-2 line-clamp-2 leading-tight">
                        {product.description}
                      </p>

                      {product.type === "بيع" && (
                        <div className="text-amber-600 font-bold text-sm">
                          {product.price}
                        </div>
                      )}
                      {product.type === "تبادل" && (
                        <div className="text-emerald-600 text-xs">
                          {product.wanted}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* المنتج المركزي (المكبر) */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30">
              <div className="bg-white rounded-2xl shadow-xl border-2 border-emerald-200 p-6 w-64 transform scale-110 transition-all duration-500">
                <div className="relative h-32 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl mb-4 flex items-center justify-center">
                  <div className="w-14 h-14 bg-emerald-200 rounded-full flex items-center justify-center text-emerald-600">
                    {getCategoryIcon(featuredProducts[currentSlide].category)}
                  </div>

                  <div
                    className={`absolute top-3 right-3 ${getTypeColor(
                      featuredProducts[currentSlide].type
                    )} text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1`}
                  >
                    {getTypeIcon(featuredProducts[currentSlide].type)}
                    <span>{featuredProducts[currentSlide].type}</span>
                  </div>

                  {/* التقييم */}
                  <div className="absolute bottom-3 left-3 bg-white/90 px-2 py-1 rounded-full text-xs flex items-center gap-1">
                    <svg
                      className="w-3 h-3 text-amber-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-gray-700">
                      {featuredProducts[currentSlide].rating}
                    </span>
                  </div>
                </div>

                <div className="text-center">
                  <h3 className="font-bold text-gray-900 text-lg mb-2">
                    {featuredProducts[currentSlide].name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                    {featuredProducts[currentSlide].description}
                  </p>

                  {/* معلومات إضافية حسب النوع */}
                  <div className="mb-4">
                    {featuredProducts[currentSlide].type === "بيع" && (
                      <div className="text-amber-600 font-bold text-xl">
                        {featuredProducts[currentSlide].price}
                      </div>
                    )}
                    {featuredProducts[currentSlide].type === "تبادل" && (
                      <div className="text-emerald-700 text-sm bg-emerald-50 rounded-lg p-2">
                        <span className="font-bold">يبادل بـ:</span>{" "}
                        {featuredProducts[currentSlide].wanted}
                      </div>
                    )}
                    {featuredProducts[currentSlide].type === "مجاني" && (
                      <div className="text-blue-600 font-bold text-lg bg-blue-50 rounded-lg p-2">
                        🎁 منتج مجاني
                      </div>
                    )}
                  </div>

                  <Link
                    to="/market"
                    className="bg-emerald-500 text-white px-6 py-2 rounded-full font-bold hover:bg-emerald-600 transition-all duration-300 transform hover:scale-105 inline-block text-sm"
                  >
                    عرض التفاصيل
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* أزرار التنقل */}
          <button
            onClick={prevSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-emerald-50 transition-all duration-300 hover:scale-110 border border-emerald-200"
          >
            <svg
              className="w-5 h-5 text-emerald-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          <button
            onClick={nextSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-emerald-50 transition-all duration-300 hover:scale-110 border border-emerald-200"
          >
            <svg
              className="w-5 h-5 text-emerald-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* مؤشرات السلايدر */}
          <div className="flex justify-center mt-8 space-x-2">
            {featuredProducts.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  currentSlide === index
                    ? "bg-emerald-500 w-6"
                    : "bg-emerald-200"
                }`}
              />
            ))}
          </div>
        </div>

        {/* زر الذهاب لصفحة السوق */}
        <div className="text-center mt-12">
          <Link
            to="/market"
            className="inline-flex items-center space-x-2 space-x-reverse bg-emerald-500 text-white px-8 py-3 rounded-full font-bold hover:bg-emerald-600 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg border border-emerald-400"
          >
            <span>استعرض جميع المنتجات</span>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
