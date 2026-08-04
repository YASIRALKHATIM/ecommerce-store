import { Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-4 gap-10">

        {/* المتجر */}
        <div>
          <h2 className="text-2xl font-bold mb-4">
          SUNUO  
          </h2>

          <p className="text-gray-400 leading-7">
            متجر متخصص في تقديم منتجات عالية الجودة مع تجربة شراء سهلة وآمنة.
          </p>
        </div>

        {/* روابط */}
        <div>
          <h3 className="font-bold mb-4">
            روابط سريعة
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li>الرئيسية</li>
            <li>المنتج</li>
            <li>الأسئلة الشائعة</li>
            <li>تواصل معنا</li>
          </ul>
        </div>

        {/* خدمة العملاء */}
        <div>
          <h3 className="font-bold mb-4">
            خدمة العملاء
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li>سياسة الاسترجاع</li>
            <li>سياسة الخصوصية</li>
            <li>الشروط والأحكام</li>
          </ul>
        </div>

        {/* التواصل */}
        <div>
          <h3 className="font-bold mb-4">
            تواصل معنا
          </h3>

          <div className="space-y-4 text-gray-400">

            <div className="flex items-center gap-3">
              <Phone size={18} />
              <span>+966 5XXXXXXXX</span>
            </div>

            <div className="flex items-center gap-3">
              <Mail size={18} />
              <span>support@yasserstore.com</span>
            </div>

            <div className="flex gap-4 mt-5">


            </div>

          </div>
        </div>

      </div>

      <div className="border-t border-gray-700 py-6 text-center text-gray-500">
        © 2026 جميع الحقوق محفوظة
      </div>
    </footer>
  );
}