// src/components/common/HelpCard.js
import React from "react";

/**
 * بطاقة المساعدة - مكون مساعد قابل لإعادة الاستخدام
 */
function HelpCard({ title, description, steps }) {
  return (
    <div className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow duration-300 border border-gray-200">
      <h2 className="text-xl font-bold text-gray-800 mb-3">{title}</h2>
      <p className="text-gray-600 mb-4">{description}</p>
      <ul className="space-y-2">
        {steps.map((step, index) => (
          <li key={index} className="flex items-start space-x-2 space-x-reverse">
            <span className="w-5 h-5 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5 flex-shrink-0">
              {index + 1}
            </span>
            <span className="text-gray-700 text-sm">{step}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default HelpCard;