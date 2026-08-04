import { Star } from "lucide-react";

const reviews = [
  {
    name: "محمد",
    city: "الرياض",
    text: "المنتج ممتاز جدًا، الصورة واضحة وسهل الاستخدام، أنصح فيه.",
  },
  {
    name: "أحمد",
    city: "جدة",
    text: "وصلني بسرعة والجودة أفضل مما توقعت، يستحق الشراء.",
  },
  {
    name: "عبدالله",
    city: "الدمام",
    text: "كنت متردد بالبداية لكن الجهاز فعلاً عملي وسهل التنظيف.",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <span className="text-blue-600 font-semibold">
            آراء العملاء
          </span>

          <h2 className="text-4xl font-bold mt-3">
            ماذا قال عملاؤنا؟
          </h2>

          <p className="text-gray-500 mt-4">
            أكثر من 5000 عميل استخدم المنتج.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-3xl p-8 shadow"
            >
              <div className="flex mb-4">
                {[1,2,3,4,5].map((i)=>(
                  <Star
                    key={i}
                    size={18}
                    className="text-yellow-500 fill-yellow-500"
                  />
                ))}
              </div>

              <p className="text-gray-600 leading-8">
                "{review.text}"
              </p>

              <div className="mt-6">
                <h3 className="font-bold">{review.name}</h3>
                <p className="text-sm text-gray-500">{review.city}</p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}