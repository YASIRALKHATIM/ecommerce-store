export default function CartPage() {
  return (
    <main className="min-h-screen bg-slate-100 py-20">

      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-10">

        <h1 className="text-4xl font-bold mb-10">
          🛒 سلة التسوق
        </h1>

        <div className="flex flex-col md:flex-row items-center justify-between border-b pb-8">

          <div>
            <h2 className="text-2xl font-bold">
              اسم المنتج
            </h2>

            <p className="text-gray-500 mt-2">
              الكمية: 1
            </p>
          </div>

          <h3 className="text-3xl font-bold text-blue-600">
            299 ر.س
          </h3>

        </div>

        <div className="flex justify-between mt-10">

          <h2 className="text-3xl font-bold">
            الإجمالي
          </h2>

          <h2 className="text-3xl font-bold text-blue-600">
            299 ر.س
          </h2>

        </div>

        <button
          className="w-full mt-10 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl text-xl font-bold transition"
        >
          متابعة إلى الدفع
        </button>

      </div>

    </main>
  );
}