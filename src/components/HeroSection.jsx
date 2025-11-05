import React, { useState, useEffect } from "react";

function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section
      className="relative min-h-screen bg-gradient-to-b from-emerald-50 to-white flex items-center justify-center overflow-hidden"
      dir="rtl"
    >
      {/* خلفية دائرية متحركة */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-20 w-80 h-80 bg-emerald-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-32 -left-20 w-96 h-96 bg-amber-200 rounded-full opacity-15 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-emerald-300 rounded-full opacity-10 animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          {/* العنوان مع حركة ظهور */}
          <div
            className={`space-y-6 transform transition-all duration-1000 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <h1 className="text-5xl lg:text-7xl font-black leading-tight">
              <span className="block text-gray-900">بدّل ما</span>
              <span className="block text-emerald-600 mt-4 bg-gradient-to-l from-emerald-500 to-emerald-600 bg-clip-text text-transparent">
                لا تحتاجه
              </span>
              <span className="block text-gray-900 mt-4">بما تريده</span>
            </h1>
          </div>

          {/* الوصف مع حركة تأخير */}
          <div
            className={`transform transition-all duration-1000 delay-300 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <p className="text-xl lg:text-2xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
              <span className="block">
                في{" "}
                <span className="text-emerald-500 font-semibold">"بدّلها"</span>
                ، كل منتج
              </span>
              <span className="block">يمثل فرصة جديدة لتبادل ناجح</span>
            </p>
          </div>

          {/*الأزرار دائرية  */}
          <div
            className={`flex flex-col sm:flex-row gap-6 justify-center transform transition-all duration-1000 delay-500 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <button className="group bg-emerald-500 text-white px-12 py-5 rounded-full font-bold text-lg hover:bg-emerald-600 transition-all duration-300 shadow-2xl hover:shadow-emerald-500/30 transform hover:-translate-y-1 flex items-center justify-center gap-3 min-w-[200px]">
              ابدأ التبادل الآن
            </button>

            <button className="group border-2 border-emerald-500 text-emerald-500 px-12 py-5 rounded-full font-bold text-lg hover:bg-emerald-500 hover:text-white transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-3 min-w-[200px]">
              تصفح المنتجات
            </button>
          </div>

          {/* إحصائيات دائرية */}
          <div
            className={`grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto pt-10 transform transition-all duration-1000 delay-700 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            {[
              { number: "1,247+", label: "منتج" },
              { number: "893+", label: "تبادل" },
              { number: "564+", label: "مستخدم" },
              { number: "98%", label: "رضى" },
            ].map((stat, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className="relative inline-block">
                  <div className="w-20 h-20 bg-white rounded-full shadow-lg border border-emerald-100 flex items-center justify-center group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
                    <div className="text-2xl font-bold text-emerald-600">
                      {stat.number}
                    </div>
                  </div>
                  <div className="absolute inset-0 rounded-full border-2 border-emerald-200 opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-300"></div>
                </div>
                <div className="text-gray-600 text-sm mt-3 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

       
        </div>
      </div>

      {/* موجات في الأسفل */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}

export default HeroSection;
