export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <h1 className="text-3xl font-extrabold text-blue-600">
          SUNUO 
        </h1>

        {/* Menu */}
        <nav className="hidden md:flex gap-8 font-medium text-gray-700">
          <a href="#" className="hover:text-blue-600 transition">
            الرئيسية
          </a>

          <a href="#features" className="hover:text-blue-600 transition">
            المميزات
          </a>

          <a href="#reviews" className="hover:text-blue-600 transition">
            التقييمات
          </a>

          <a href="#faq" className="hover:text-blue-600 transition">
            الأسئلة
          </a>
        </nav>

        {/* Buttons */}
        <div className="flex items-center gap-3">

          <button className="border border-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition">
            EN
          </button>

          <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
            اطلب الآن
          </button>

        </div>

      </div>
    </header>
  );
}