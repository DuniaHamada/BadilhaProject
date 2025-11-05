import React, { useState, useEffect } from "react";

export default function ProductsGrid() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState("الكل");
  const [activeType, setActiveType] = useState("الكل");

  const [products] = useState([
    {
      id: 1,
      name: "آيفون 13 برو",
      description: "بحالة ممتازة مع جميع الملحقات",
      category: "إلكترونيات",
      type: "تبادل",
      wanted: "لاب توب ماك بوك",
      price: null,
      image: "📱",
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
      image: "⌚",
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
      image: "📷",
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
      image: "🎧",
      rating: 4.7,
    },
    {
      id: 5,
      name: "جهاز بلايستيشن 5",
      description: "مع 5 ألعاب، استخدام خفيف",
      category: "ألعاب",
      type: "تبادل",
      wanted: "تابلت آيباد",
      price: null,
      image: "🎮",
      rating: 4.6,
    },
    {
      id: 6,
      name: "كتب تعليم البرمجة",
      description: "مجموعة كتب شاملة لتعليم البرمجة",
      category: "كتب",
      type: "مجاني",
      wanted: null,
      price: null,
      image: "📚",
      rating: 4.3,
    },
    {
      id: 7,
      name: "أريكة جلوس",
      description: "أريكة قماش بحالة جيدة جدا",
      category: "أثاث",
      type: "بيع",
      wanted: null,
      price: "350 ₪",
      image: "🛋️",
      rating: 4.4,
    },
    {
      id: 8,
      name: "حذاء رياضي نايك",
      description: "مقاس 42، لم يستخدم",
      category: "ملابس",
      type: "تبادل",
      wanted: "حقيبة ظهر",
      price: null,
      image: "👟",
      rating: 4.2,
    },
  ]);

  const filteredProducts = products.filter((product) => {
    const categoryMatch =
      activeFilter === "الكل" || product.category === activeFilter;
    const typeMatch = activeType === "الكل" || product.type === activeType;
    return categoryMatch && typeMatch;
  });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const getTypeColor = (type) => {
    switch (type) {
      case "تبادل":
        return "bg-blue-500";
      case "بيع":
        return "bg-purple-500";
      case "مجاني":
        return "bg-green-500";
      default:
        return "bg-gray-500";
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "تبادل":
        return "🔄";
      case "بيع":
        return "💰";
      case "مجاني":
        return "🎁";
      default:
        return "📦";
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-emerald-50 relative overflow-hidden">
      {/* خلفية متحركة */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-emerald-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-amber-200 rounded-full opacity-15 animate-pulse delay-700"></div>
        <div className="absolute top-1/3 left-1/4 w-32 h-32 bg-emerald-300 rounded-full opacity-10 animate-pulse delay-300"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* العنوان مع حركة */}
        <div className="text-center mb-16">
          <div
            className={`transform transition-all duration-1000 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
              سوق <span className="text-emerald-600">بدّلها</span> المتكامل
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              تبادل، بيع، أو احصل على منتجات مجانية. اختر الطريقة التي تناسبك!
            </p>
          </div>
        </div>

        {/* فلاتر نوع العرض */}
        <div
          className={`flex flex-wrap gap-3 justify-center mb-8 transform transition-all duration-1000 delay-200 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          {["الكل", "تبادل", "بيع", "مجاني"].map((type) => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center gap-2 ${
                activeType === type
                  ? type === "تبادل"
                    ? "bg-blue-500 text-white border-blue-500"
                    : type === "بيع"
                    ? "bg-purple-500 text-white border-purple-500"
                    : type === "مجاني"
                    ? "bg-green-500 text-white border-green-500"
                    : "bg-emerald-500 text-white border-emerald-500"
                  : "bg-white border-2 text-gray-700 border-gray-200 hover:bg-gray-50"
              }`}
            >
              <span className="text-lg">{getTypeIcon(type)}</span>
              <span>{type}</span>
            </button>
          ))}
        </div>

        {/* فلاتر التصنيف */}
        <div
          className={`flex flex-wrap gap-3 justify-center mb-12 transform transition-all duration-1000 delay-300 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          {["الكل", "إلكترونيات", "ملابس", "أثاث", "ألعاب", "كتب", "أخرى"].map(
            (category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-3 rounded-full bg-white border-2 font-medium transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl ${
                  activeFilter === category
                    ? "border-emerald-500 bg-emerald-500 text-white"
                    : "border-emerald-200 text-emerald-700 hover:bg-emerald-500 hover:text-white hover:border-emerald-500"
                }`}
              >
                {category}
              </button>
            )
          )}
        </div>

        {/* شبكة المنتجات */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 transform transition-all duration-1000 delay-500 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 border border-gray-100 overflow-hidden"
            >
              {/* صورة المنتج */}
              <div className="relative h-40 bg-gradient-to-br from-emerald-50 to-blue-50 flex items-center justify-center overflow-hidden">
                <div className="text-4xl transform group-hover:scale-105 transition-transform duration-500">
                  {product.image}
                </div>

                {/* شريط النوع */}
                <div
                  className={`absolute top-3 right-3 ${getTypeColor(
                    product.type
                  )} text-white px-3 py-1 rounded-full text-xs font-medium shadow-md flex items-center gap-1`}
                >
                  <span className="text-xs">{getTypeIcon(product.type)}</span>
                  <span>{product.type}</span>
                </div>

                {/* زر المفضلة */}
                <button className="absolute top-3 left-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-red-50 transition-colors">
                  <span className="text-sm text-gray-600 hover:text-red-500">
                    ❤
                  </span>
                </button>

                {/* التقييم */}
                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                  <span className="text-amber-400 text-xs">★</span>
                  <span className="text-gray-700">{product.rating}</span>
                </div>
              </div>

              {/* محتوى البطاقة */}
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                  {product.description}
                </p>

                {/* معلومات إضافية حسب النوع */}
                <div className="bg-gray-50 rounded-lg p-3 mb-3 border border-gray-200">
                  {product.type === "تبادل" && (
                    <div className="flex items-center gap-2 text-xs text-blue-700">
                      <span className="font-bold">يبادل بـ:</span>
                      <span>{product.wanted}</span>
                    </div>
                  )}
                  {product.type === "بيع" && (
                    <div className="flex items-center gap-2 text-xs text-purple-700">
                      <span className="font-bold">السعر:</span>
                      <span className="text-sm font-bold">{product.price}</span>
                    </div>
                  )}
                  {product.type === "مجاني" && (
                    <div className="flex items-center gap-2 text-xs text-green-700">
                      <span className="font-bold">مجاني:</span>
                      <span>جاهز للتسليم</span>
                    </div>
                  )}
                </div>

                {/* الأزرار حسب النوع */}
                <div className="flex gap-2">
                  <button
                    className={`flex-1 py-2 rounded-lg font-bold transition-all duration-300 text-sm hover:scale-105 shadow-md hover:shadow-lg ${
                      product.type === "تبادل"
                        ? "bg-blue-500 hover:bg-blue-600 text-white"
                        : product.type === "بيع"
                        ? "bg-purple-500 hover:bg-purple-600 text-white"
                        : "bg-green-500 hover:bg-green-600 text-white"
                    }`}
                  >
                    {product.type === "تبادل"
                      ? "عرض التبادل"
                      : product.type === "بيع"
                      ? "اشتري الآن"
                      : "احصل عليه"}
                  </button>
                  <button className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors">
                    <span className="text-sm text-gray-600">💬</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* رسالة إذا لم توجد منتجات */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-4xl mb-4 text-gray-400">📭</div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">
              لا توجد منتجات
            </h3>
            <p className="text-gray-500">
              لم نجد منتجات تطابق بحثك. جرب فلتراً مختلفاً.
            </p>
          </div>
        )}

        {/* زر تحميل المزيد */}
        <div className="text-center mt-12">
          <button className="bg-white text-emerald-600 px-6 py-3 rounded-lg font-bold border-2 border-emerald-200 hover:bg-emerald-50 hover:border-emerald-300 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl text-sm">
            عرض المزيد من المنتجات
          </button>
        </div>

        {/* إحصائيات */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 max-w-2xl mx-auto">
          {[
            { number: "1,247+", label: "منتج نشط" },
            { number: "893+", label: "تبادل ناجح" },
            { number: "564+", label: "مستخدم نشط" },
            { number: "98%", label: "رضى العملاء" },
          ].map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 transform group-hover:-translate-y-0.5">
                <div className="text-lg font-black text-emerald-600 mb-1">
                  {stat.number}
                </div>
                <div className="text-gray-600 text-xs font-medium">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
