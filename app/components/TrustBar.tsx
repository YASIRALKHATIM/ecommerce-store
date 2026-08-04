import {
  ShieldCheck,
  Truck,
  RotateCcw,
  BadgeCheck,
} from "lucide-react";

const items = [
  {
    icon: ShieldCheck,
    title: "دفع آمن",
    text: "جميع عمليات الدفع مشفرة وآمنة",
  },
  {
    icon: Truck,
    title: "شحن سريع",
    text: "توصيل لجميع مدن المملكة",
  },
  {
    icon: RotateCcw,
    title: "استرجاع سهل",
    text: "استرجاع خلال 14 يوماً",
  },
  {
    icon: BadgeCheck,
    title: "ضمان الجودة",
    text: "منتجات أصلية ومضمونة",
  },
];

export default function TrustBar() {
  return (
    <section className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-6">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border p-6 text-center hover:shadow-xl transition"
            >
              <Icon
                className="mx-auto mb-4 text-blue-600"
                size={40}
              />

              <h3 className="font-bold text-lg">
                {item.title}
              </h3>

              <p className="text-gray-500 mt-2">
                {item.text}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}