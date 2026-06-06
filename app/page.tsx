"use client";

import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/ui/ProductCard";
import { products, categories, suppliers, testimonials } from "@/lib/mock-data";
import { getCategoryIcon } from "@/components/ui/CategoryIcons";
import {
  Truck,
  Shield,
  Clock,
  HeadphonesIcon,
  Star,
  Users,
  Package,
  TrendingUp,
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  Search,
  ShoppingCart,
  CreditCard,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* ===== HERO SECTION ===== */}
      <section className="relative overflow-hidden bg-gradient-to-bl from-green-50 via-white to-orange-50">
        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-[#2FBF3A]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-20 w-96 h-96 bg-[#FF7A00]/10 rounded-full blur-3xl" />
        <div className="absolute top-40 left-1/3 w-40 h-40 bg-green-200/30 rounded-full blur-2xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="space-y-8 animate-fadeIn">
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-green-200 text-sm text-[#2FBF3A] font-semibold shadow-sm">
                <span className="w-2 h-2 bg-[#2FBF3A] rounded-full animate-pulse" />
                المنصة الأولى للمنتجات الطازجة
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-tight">
                منتجات طازجة
                <br />
                <span className="gradient-text">مباشرة من الموردين</span>
                <br />
                إلى بابك
              </h1>

              <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                اكتشف أفضل المنتجات الطازجة من خضروات، فواكه، لحوم وألبان.
                تواصل مباشرة مع الموردين واحصل على أسعار الجملة مع توصيل سريع
                لباب منزلك.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link href="/marketplace" className="btn-primary text-lg py-4 px-8">
                  ابدأ التسوق
                  <ArrowLeft size={20} />
                </Link>
                <Link href="/register" className="btn-orange text-lg py-4 px-8">
                  كن مورداً
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-8 pt-4">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2 space-x-reverse">
                    {["ع", "م", "ف", "س"].map((initial, i) => (
                      <div
                        key={i}
                        className="w-10 h-10 rounded-full bg-green-100 border-2 border-white flex items-center justify-center text-xs font-bold text-[#2FBF3A]"
                      >
                        {initial}
                      </div>
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 font-medium">
                    +2,500 مستخدم نشط
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                  <span className="text-sm text-gray-600 font-medium mr-1">
                    4.9/5
                  </span>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative hidden lg:block animate-slideInLeft">
              <div className="relative w-full h-[500px]">
                {/* Main Product Display */}
                <div className="absolute top-8 right-8 w-72 h-72 bg-gradient-to-br from-green-100 to-green-50 rounded-3xl overflow-hidden shadow-xl animate-float">
                  <img src="/images/tomatoes.png" alt="Tomatoes" className="w-full h-full object-cover" />
                </div>
                <div className="absolute top-0 left-8 w-48 h-48 bg-gradient-to-br from-red-100 to-red-50 rounded-3xl overflow-hidden shadow-lg animate-float delay-200">
                  <img src="/images/apples.png" alt="Apples" className="w-full h-full object-cover" />
                </div>
                <div className="absolute bottom-16 right-0 w-56 h-56 bg-gradient-to-br from-orange-100 to-orange-50 rounded-3xl overflow-hidden shadow-lg animate-float delay-400">
                  <img src="/images/beef.png" alt="Beef" className="w-full h-full object-cover" />
                </div>
                <div className="absolute bottom-0 left-16 w-44 h-44 bg-gradient-to-br from-yellow-100 to-yellow-50 rounded-3xl overflow-hidden shadow-lg animate-float delay-300">
                  <img src="/images/cheese.png" alt="Cheese" className="w-full h-full object-cover" />
                </div>

                {/* Floating Cards */}
                <div className="absolute top-4 left-0 bg-white rounded-2xl p-4 shadow-xl animate-slideInLeft delay-500">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                      <Truck size={20} className="text-[#2FBF3A]" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">توصيل سريع</p>
                      <p className="text-sm font-bold text-gray-800">خلال 24 ساعة</p>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-8 left-4 bg-white rounded-2xl p-4 shadow-xl animate-slideInLeft delay-300">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                      <CheckCircle2 size={20} className="text-[#FF7A00]" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">منتجات مضمونة</p>
                      <p className="text-sm font-bold text-gray-800">جودة عالية 100%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
              تصفح <span className="gradient-text">الفئات</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              اكتشف مجموعة واسعة من المنتجات الطازجة المصنفة بعناية
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
            {categories.map((cat, i) => (
              <Link
                key={cat.id}
                href="/marketplace"
                className="card group text-center space-y-4 hover:border-[#2FBF3A]/30 animate-fadeIn"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="w-16 h-16 mx-auto bg-green-50 rounded-2xl flex items-center justify-center text-[#2FBF3A] group-hover:scale-110 transition-transform duration-300">
                  {getCategoryIcon(cat.icon, 32)}
                </div>
                <h3 className="font-bold text-gray-800 group-hover:text-[#2FBF3A] transition-colors">
                  {cat.name}
                </h3>
                <p className="text-sm text-gray-400">{cat.count} منتج</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
              كيف تعمل <span className="gradient-text">المنصة؟</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              خطوات بسيطة للحصول على منتجات طازجة بأفضل الأسعار
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                icon: Search,
                title: "تصفح المنتجات",
                desc: "استكشف آلاف المنتجات الطازجة من موردين موثوقين",
              },
              {
                step: "02",
                icon: ShoppingCart,
                title: "أضف إلى السلة",
                desc: "اختر المنتجات التي تحتاجها وحدد الكميات المطلوبة",
              },
              {
                step: "03",
                icon: CreditCard,
                title: "أكمل الطلب",
                desc: "أتمم عملية الشراء بأمان مع خيارات دفع متعددة",
              },
              {
                step: "04",
                icon: Truck,
                title: "استلم طلبك",
                desc: "يصلك طلبك طازجاً إلى باب منزلك بأسرع وقت",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="relative text-center space-y-4 animate-fadeIn"
                style={{ animationDelay: `${i * 150}ms` }}
              >
                <div className="relative">
                  <div className="w-24 h-24 mx-auto bg-gradient-to-br from-green-50 to-green-100 rounded-3xl flex items-center justify-center text-[#2FBF3A] shadow-sm">
                    <item.icon size={36} />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 bg-[#2FBF3A] text-white text-sm font-bold rounded-full flex items-center justify-center shadow-md">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-gray-800">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                {i < 3 && (
                  <div className="hidden md:block absolute top-12 -left-4 text-gray-300">
                    <ChevronLeft size={24} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED SUPPLIERS ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-2">
                الموردون <span className="gradient-text">المميزون</span>
              </h2>
              <p className="text-gray-500">أفضل الموردين المعتمدين على المنصة</p>
            </div>
            <Link
              href="/marketplace"
              className="hidden md:flex items-center gap-2 text-[#2FBF3A] font-semibold hover:gap-3 transition-all"
            >
              عرض الكل
              <ArrowLeft size={18} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {suppliers.slice(0, 3).map((supplier, i) => (
              <Link
                key={supplier.id}
                href={`/supplier?id=${supplier.id}`}
                className="card group space-y-4 animate-fadeIn"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl flex items-center justify-center text-lg font-bold text-[#2FBF3A] group-hover:scale-110 transition-transform">
                    {supplier.logo}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-gray-800">{supplier.name}</h3>
                      {supplier.verified && (
                        <CheckCircle2
                          size={16}
                          className="text-[#2FBF3A] fill-[#2FBF3A] stroke-white"
                        />
                      )}
                    </div>
                    <p className="text-sm text-gray-500">{supplier.city}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
                  {supplier.description}
                </p>
                <div className="flex items-center justify-between text-sm pt-3 border-t border-gray-50">
                  <div className="flex items-center gap-1">
                    <Star size={14} className="fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{supplier.rating}</span>
                    <span className="text-gray-400">
                      ({supplier.reviews})
                    </span>
                  </div>
                  <span className="text-gray-400">{supplier.products} منتج</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== POPULAR PRODUCTS ===== */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-2">
                المنتجات <span className="gradient-text">الشائعة</span>
              </h2>
              <p className="text-gray-500">الأكثر طلباً من قبل عملائنا</p>
            </div>
            <Link
              href="/marketplace"
              className="hidden md:flex items-center gap-2 text-[#2FBF3A] font-semibold hover:gap-3 transition-all"
            >
              عرض الكل
              <ArrowLeft size={18} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== ADVANTAGES ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
              لماذا <span className="gradient-text">FreshDirect؟</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              مميزات تجعلنا الخيار الأفضل للمنتجات الطازجة
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Truck,
                title: "توصيل سريع",
                desc: "نوصل طلباتك في أسرع وقت ممكن مع الحفاظ على جودة المنتجات",
                color: "green",
              },
              {
                icon: Shield,
                title: "جودة مضمونة",
                desc: "جميع المنتجات تخضع لرقابة صارمة لضمان أعلى معايير الجودة",
                color: "blue",
              },
              {
                icon: Clock,
                title: "منتجات طازجة يومياً",
                desc: "نضمن لك منتجات طازجة يتم تحديثها يومياً من أفضل الموردين",
                color: "orange",
              },
              {
                icon: HeadphonesIcon,
                title: "دعم متواصل",
                desc: "فريق دعم فني متاح على مدار الساعة لمساعدتك في أي استفسار",
                color: "purple",
              },
            ].map((item, i) => {
              const bgColors: Record<string, string> = {
                green: "bg-green-100",
                blue: "bg-blue-100",
                orange: "bg-orange-100",
                purple: "bg-purple-100",
              };
              const textColors: Record<string, string> = {
                green: "text-[#2FBF3A]",
                blue: "text-blue-600",
                orange: "text-[#FF7A00]",
                purple: "text-purple-600",
              };
              return (
                <div
                  key={i}
                  className="card text-center space-y-4 group hover:border-green-200 animate-fadeIn"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div
                    className={`w-16 h-16 mx-auto ${bgColors[item.color]} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}
                  >
                    <item.icon
                      size={28}
                      className={textColors[item.color]}
                    />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800">{item.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== STATISTICS ===== */}
      <section className="py-20 gradient-bg text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iYSIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVHJhbnNmb3JtPSJyb3RhdGUoNDUpIj48cmVjdCB3aWR0aD0iMSIgaGVpZ2h0PSI0MCIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3QgZmlsbD0idXJsKCNhKSIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIvPjwvc3ZnPg==')] opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              أرقام تتحدث عن <span className="text-yellow-300">نجاحنا</span>
            </h2>
            <p className="text-green-100 text-lg">
              إحصائيات تعكس ثقة عملائنا ونمو منصتنا
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, value: "+2,500", label: "مستخدم نشط" },
              { icon: Package, value: "+5,000", label: "منتج متوفر" },
              { icon: TrendingUp, value: "+15,000", label: "طلب ناجح" },
              { icon: Star, value: "4.9/5", label: "تقييم العملاء" },
            ].map((stat, i) => (
              <div
                key={i}
                className="text-center space-y-3 animate-fadeIn"
                style={{ animationDelay: `${i * 150}ms` }}
              >
                <div className="w-16 h-16 mx-auto bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                  <stat.icon size={28} />
                </div>
                <p className="text-3xl md:text-4xl font-black">{stat.value}</p>
                <p className="text-green-100 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
              آراء <span className="gradient-text">عملائنا</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              ماذا يقول عملاؤنا عن تجربتهم مع FreshDirect
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div
                key={t.id}
                className="card space-y-4 animate-fadeIn"
                style={{ animationDelay: `${i * 150}ms` }}
              >
                <div className="flex items-center gap-1">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star
                      key={j}
                      size={16}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed italic">
                  &quot;{t.text}&quot;
                </p>
                <div className="flex items-center gap-3 pt-3 border-t border-gray-50">
                  <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-base font-bold text-[#2FBF3A]">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">{t.name}</p>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-gradient-to-bl from-green-600 via-[#2FBF3A] to-green-700 rounded-3xl p-12 md:p-16 text-center text-white overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10 space-y-6">
              <h2 className="text-3xl md:text-4xl font-black">
                ابدأ رحلتك مع FreshDirect اليوم
              </h2>
              <p className="text-green-100 text-lg max-w-xl mx-auto">
                سجل الآن واستمتع بأفضل المنتجات الطازجة بأسعار تنافسية مع
                خدمة توصيل سريعة وموثوقة
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/register"
                  className="bg-white text-[#2FBF3A] px-8 py-4 rounded-2xl font-bold text-lg hover:bg-green-50 transition-all hover:scale-105 shadow-lg"
                >
                  سجل كمشتري
                </Link>
                <Link
                  href="/register"
                  className="bg-[#FF7A00] text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-orange-600 transition-all hover:scale-105 shadow-lg"
                >
                  سجل كمورد
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
