// src/pages/HelpPage.js
import React from "react";
import HelpCard from "../components/common/HelpCard";

/**
 * صفحة المساعدة والشروط
 */
function HelpPage() {
  const helpSections = [
    {
      title: "كيفية التبادل",
      description: "تعلم كيفية تبادل المنتجات بسهولة وأمان",
      steps: [
        "انشر منتجك مع وصف واضح",
        "اختر المنتجات التي ترغب في تبادلها",
        "تواصل مع البائع للاتفاق",
        "أكمل عملية التبادل بأمان"
      ]
    },
    {
      title: "الشروط والأحكام",
      description: "اطلع على شروط استخدام المنصة",
      steps: [
        "يجب أن تكون المنتجات أصلية",
        "الالتزام بالأمانة في الوصف",
        "احترام أوقات الاتفاق",
        "الحفاظ على خصوصية المستخدمين"
      ]
    },
    {
      title: "نصائح الأمان",
      description: "نصائح لتبادل آمن وناجح",
      steps: [
        "التقابل في أماكن عامة",
        "فحص المنتج قبل التبادل",
        "التواصل عبر المنصة",
        "الإبلاغ عن أي مخالفات"
      ]
    },
    {
      title: "الدعم الفني",
      description: "كيف تحصل على المساعدة",
      steps: [
        "الاتصال بالدعم عبر المنصة",
        "الإبلاغ عن المشاكل التقنية",
        "اقتراح تحسينات",
        "التواصل عبر البريد الإلكتروني"
      ]
    }
  ];

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <header className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              مركز المساعدة
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              دليلك الشامل لاستخدام منصة بدّلها بكل سهولة وأمان
            </p>
          </header>

          <div className="grid md:grid-cols-2 gap-6">
            {helpSections.map((section, index) => (
              <HelpCard
                key={index}
                title={section.title}
                description={section.description}
                steps={section.steps}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HelpPage;