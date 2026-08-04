import {
  ShieldCheck,
  Truck,
  Camera,
  BatteryCharging,
} from "lucide-react";

const features = [
  {
    icon: Camera,
    title: "كاميرا HD",
    desc: "صورة واضحة لرؤية داخل الأذن بدقة عالية.",
  },
  {
    icon: ShieldCheck,
    title: "آمن 100%",
    desc: "رؤوس سيليكون ناعمة تحمي الأذن من الخدوش.",
  },
  {
    icon: BatteryCharging,
    title: "بطارية قوية",
    desc: "قابلة للشحن وتدوم لفترة طويلة.",
  },
  {
    icon: Truck,
    title: "شحن سريع",
    desc: "توصيل لجميع مدن المملكة.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-4">
          لماذا تختار هذا المنتج؟
        </h2>

        <p className="text-center text-gray-500 mb-14">
          كل ما تحتاجه لتنظيف الأذن بطريقة احترافية وآمنة.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-8 shadow hover:shadow-xl transition"
              >
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-6">
                  <Icon size={32} className="text-blue-600" />
                </div>

                <h3 className="text-2xl font-bold mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-600 leading-8">
                  {item.desc}
                </p>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}