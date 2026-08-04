"use client";

import { useState } from "react";
import Image from "next/image";

export default function Hero() {
  const images = [
    "/hero.png",
    "/hero2.png",
    "/hero3.png",
    "/hero4.png",
  ];

  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
  

    <section className="bg-gradient-to-b from-white to-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* النص */}
          <div className="text-center lg:text-right">

            <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-5">
              ⭐ المنتج الأكثر مبيعًا
            </span>

            <h1 className="text-5xl font-extrabold text-gray-900 leading-tight mb-6">
منظف الأذن الذكي بكاميرا HD
            </h1>

            <p className="text-lg text-gray-600 leading-9 mb-8"> 
                شاهد داخل الأذن مباشرة عبر جوالك ونظفها بأمان وبدقة عالية دون ألم آمن على الأذن بطارية قابلة للشحن 
            </p>

            <div className="flex items-center justify-center lg:justify-end gap-4 mb-8">
              
              <span className="text-5xl font-extrabold text-blue-600">
  89 SAR
</span>

              <span className="line-through text-gray-400 text-2xl">
                135 SAR
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-end">

              <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-xl text-lg font-bold transition">
         اطلب الآن
              </button>

              <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-10 py-4 rounded-xl text-lg font-bold transition">
                اعرف المزيد
              </button>

            </div>

            <div className="grid grid-cols-3 gap-6 mt-12 text-center">

              <div>
                <h3 className="text-3xl font-bold text-blue-600">
                  +5000
                </h3>

                <p className="text-gray-500 mt-2">
                  عميل سعيد
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-blue-600">
                  ★★★★★
                </h3>

                <p className="text-gray-500 mt-2">
                  تقييم ممتاز
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-blue-600">
                  24H
                </h3>

                <p className="text-gray-500 mt-2">
                  شحن سريع
                </p>
              </div>

            </div>

          </div>

<div className="relative">

  <div className="bg-white rounded-3xl shadow-2xl p-8">

    <Image
      src={selectedImage}
      alt="SUNUO"
      width={700}
      height={700}
      className="rounded-3xl w-full"
      priority
    />

    <div className="flex justify-center gap-3 mt-5">
      {images.map((img) => (
        <button
          key={img}
          onClick={() => setSelectedImage(img)}
        >
          <Image
            src={img}
            alt=""
            width={70}
            height={70}
            className="rounded-xl border-2 border-gray-200 hover:border-blue-600 transition"
          />
        </button>
      ))}
    </div>

  </div>

</div>

        </div>

      </div>
    </section>
  );
}