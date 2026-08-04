"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "كم مدة الشحن؟",
    answer: "عادةً من 2 إلى 5 أيام عمل داخل المملكة.",
  },
  {
    question: "هل يوجد ضمان؟",
    answer: "نعم، جميع منتجاتنا تشمل ضمانًا ضد عيوب التصنيع.",
  },
  {
    question: "هل يمكن الاسترجاع؟",
    answer: "يمكنك الاسترجاع خلال 14 يومًا حسب سياسة المتجر.",
  },
  {
    question: "ما هي طرق الدفع؟",
    answer: "ندعم مدى، فيزا، ماستركارد، Apple Pay (بعد ربط بوابة الدفع).",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          الأسئلة الشائعة
        </h2>

        {faqs.map((faq, index) => (
          <div
            key={index}
            className="mb-4 rounded-2xl border bg-white overflow-hidden"
          >
            <button
              onClick={() => setOpen(open === index ? null : index)}
              className="w-full flex justify-between items-center p-5 text-right font-bold"
            >
              <span>{faq.question}</span>

              <ChevronDown
                className={`transition ${
                  open === index ? "rotate-180" : ""
                }`}
              />
            </button>

            {open === index && (
              <div className="px-5 pb-5 text-gray-600 leading-8">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}