import {
  Smartphone,
  Eye,
  Sparkles,
} from "lucide-react";

const steps = [
  {
    icon: Smartphone,
    title: "١- اربط الجهاز بالجوال",
    desc: "حمّل التطبيق واتصل بالجهاز خلال ثوانٍ.",
  },
  {
    icon: Eye,
    title: "٢- شاهد داخل الأذن",
    desc: "كاميرا HD تعرض الصورة مباشرة على شاشة الجوال.",
  },
  {
    icon: Sparkles,
    title: "٣- نظف بأمان",
    desc: "استخدم الرؤوس السيليكون لإزالة الشمع بسهولة.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-4">
          كيف يعمل؟
        </h2>

        <p className="text-gray-500 text-center mb-14">
          ثلاث خطوات فقط وستتمكن من تنظيف أذنك بسهولة.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-lg p-8 text-center"
              >
                <div className="w-20 h-20 mx-auto rounded-full bg-blue-100 flex items-center justify-center mb-6">
                  <Icon className="text-blue-600" size={40} />
                </div>

                <h3 className="text-2xl font-bold mb-4">
                  {step.title}
                </h3>

                <p className="text-gray-600 leading-8">
                  {step.desc}
                </p>
              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}