import Link from "next/link";
import { ArrowLeft, Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-orange-50 flex items-center justify-center p-6">
      <div className="text-center space-y-6 animate-fadeIn max-w-md">
        <div className="w-24 h-24 mx-auto bg-green-100 rounded-3xl flex items-center justify-center text-[#2FBF3A] shadow-lg animate-float">
          <Search size={48} />
        </div>
        <h1 className="text-6xl font-black text-gray-900">404</h1>
        <h2 className="text-2xl font-bold text-gray-700">الصفحة غير موجودة</h2>
        <p className="text-gray-500 leading-relaxed">
          عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها إلى عنوان آخر.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Link href="/" className="btn-primary py-3 px-8">
            <Home size={20} />
            الصفحة الرئيسية
          </Link>
          <Link href="/marketplace" className="btn-secondary py-3 px-8">
            تصفح السوق
            <ArrowLeft size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
