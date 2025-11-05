import React from "react";

export default function ProductsGrid() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">منتجات للتبادل</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-xl font-bold mb-2">منتج تجريبي</h3>
            <p className="text-gray-600">وصف المنتج</p>
          </div>
        </div>
      </div>
    </section>
  );
}
