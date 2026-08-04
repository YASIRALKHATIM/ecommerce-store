"use client";

import { useState } from "react";
import Image from "next/image";

const images = [
  "/hero.png",
  "/hero2.png",
  "/hero3.png",
  "/hero4.png",
];

export default function Gallery() {
  const [selected, setSelected] = useState(images[0]);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          صور المنتج
        </h2>

        <div className="flex justify-center">
          <Image
            src={selected}
            alt="SUNUO"
            width={650}
            height={650}
            className="rounded-3xl shadow-xl"
          />
        </div>

        <div className="flex justify-center gap-4 mt-8 flex-wrap">
          {images.map((img) => (
            <button
              key={img}
              onClick={() => setSelected(img)}
            >
              <Image
                src={img}
                alt=""
                width={100}
                height={100}
                className="rounded-xl border-2 hover:border-blue-600"
              />
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}