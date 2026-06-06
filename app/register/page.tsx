"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Building2,
  User,
  UtensilsCrossed,
  Coffee,
  Hotel,
  Store,
  Factory,
  Sprout,
} from "lucide-react";

const accountTypes = [
  { id: "supplier", label: "مورد", icon: Sprout, desc: "بيع منتجاتك الطازجة مباشرة للمشترين", color: "from-green-500 to-emerald-600" },
  { id: "citizen", label: "مواطن", icon: User, desc: "اشترِ منتجات طازجة لعائلتك", color: "from-blue-500 to-blue-600" },
  { id: "restaurant", label: "مطعم", icon: UtensilsCrossed, desc: "وفر مطبخك بأفضل المكونات الطازجة", color: "from-orange-500 to-orange-600" },
  { id: "cafe", label: "مقهى", icon: Coffee, desc: "احصل على مكونات طازجة لمشروباتك ووجباتك", color: "from-amber-500 to-amber-600" },
  { id: "hotel", label: "فندق", icon: Hotel, desc: "تزويد فندقك بأجود المنتجات الطازجة", color: "from-purple-500 to-purple-600" },
  { id: "store", label: "محل تجاري", icon: Store, desc: "أعد بيع المنتجات الطازجة في متجرك", color: "from-rose-500 to-rose-600" },
  { id: "factory", label: "مصنع غذائي", icon: Factory, desc: "احصل على المواد الخام بأسعار الجملة", color: "from-cyan-500 to-cyan-600" },
];

export default function RegisterPage() {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50/30">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <Image
                src="/logo.png"
                alt="FreshDirect"
                width={160}
                height={45}
                className="h-10 w-auto"
              />
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">لديك حساب بالفعل؟</span>
              <Link href="/login" className="btn-secondary text-sm py-2 px-5">
                تسجيل الدخول
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold transition-all ${
                  step >= s
                    ? "bg-[#2FBF3A] text-white shadow-lg shadow-green-200"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {step > s ? <CheckCircle2 size={20} /> : s}
              </div>
              <span
                className={`hidden sm:block text-sm font-medium ${
                  step >= s ? "text-gray-800" : "text-gray-400"
                }`}
              >
                {s === 1 ? "نوع الحساب" : s === 2 ? "المعلومات" : "التأكيد"}
              </span>
              {s < 3 && (
                <div
                  className={`w-12 h-1 rounded-full mx-2 ${
                    step > s ? "bg-[#2FBF3A]" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Account Type Selection */}
        {step === 1 && (
          <div className="space-y-8 animate-fadeIn">
            <div className="text-center space-y-3">
              <h1 className="text-3xl md:text-4xl font-black text-gray-900">
                إنشاء حساب <span className="gradient-text">جديد</span>
              </h1>
              <p className="text-gray-500 text-lg">
                اختر نوع حسابك للبدء في استخدام المنصة
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {accountTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={`card text-right space-y-3 group transition-all duration-300 ${
                    selectedType === type.id
                      ? "border-[#2FBF3A] border-2 bg-green-50/50 shadow-lg shadow-green-100"
                      : "hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-[#2FBF3A] group-hover:scale-110 transition-transform">
                      <type.icon size={24} />
                    </div>
                    {selectedType === type.id && (
                      <CheckCircle2
                        size={24}
                        className="text-[#2FBF3A] animate-scaleIn"
                      />
                    )}
                  </div>
                  <h3 className="font-bold text-gray-800 text-lg">{type.label}</h3>
                  <p className="text-sm text-gray-500">{type.desc}</p>
                </button>
              ))}
            </div>

            <div className="flex justify-center">
              <button
                onClick={() => selectedType && setStep(2)}
                className={`btn-primary text-lg py-4 px-12 ${
                  !selectedType ? "opacity-50 cursor-not-allowed" : ""
                }`}
                disabled={!selectedType}
              >
                التالي
                <ArrowLeft size={20} />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Information Form */}
        {step === 2 && (
          <div className="max-w-lg mx-auto space-y-8 animate-fadeIn">
            <div className="text-center space-y-3">
              <h1 className="text-3xl font-black text-gray-900">
                المعلومات الشخصية
              </h1>
              <p className="text-gray-500">أدخل معلوماتك لإنشاء حسابك</p>
            </div>

            <div className="card space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">
                    الاسم الأول
                  </label>
                  <input
                    type="text"
                    placeholder="أدخل اسمك الأول"
                    className="input-field"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">
                    اسم العائلة
                  </label>
                  <input
                    type="text"
                    placeholder="أدخل اسم عائلتك"
                    className="input-field"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  placeholder="example@email.com"
                  className="input-field"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">
                  رقم الهاتف
                </label>
                <input
                  type="tel"
                  placeholder="+213 5XX XXX XXX"
                  className="input-field"
                  dir="ltr"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">
                  المدينة
                </label>
                <select className="input-field">
                  <option value="">اختر المدينة</option>
                  <option>الجزائر العاصمة</option>
                  <option>وهران</option>
                  <option>قسنطينة</option>
                  <option>عنابة</option>
                  <option>البليدة</option>
                  <option>سطيف</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">
                  كلمة المرور
                </label>
                <input
                  type="password"
                  placeholder="أدخل كلمة مرور قوية"
                  className="input-field"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">
                  تأكيد كلمة المرور
                </label>
                <input
                  type="password"
                  placeholder="أعد إدخال كلمة المرور"
                  className="input-field"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <button
                onClick={() => setStep(1)}
                className="btn-secondary py-3 px-6"
              >
                <ArrowRight size={18} />
                السابق
              </button>
              <button
                onClick={() => setStep(3)}
                className="btn-primary py-3 px-8"
              >
                إنشاء الحساب
                <ArrowLeft size={18} />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Success */}
        {step === 3 && (
          <div className="max-w-md mx-auto text-center space-y-8 animate-scaleIn">
            <div className="w-24 h-24 mx-auto bg-green-100 rounded-3xl flex items-center justify-center">
              <CheckCircle2 size={48} className="text-[#2FBF3A]" />
            </div>
            <div className="space-y-3">
              <h1 className="text-3xl font-black text-gray-900">
                تم إنشاء حسابك بنجاح!
              </h1>
              <p className="text-gray-500 text-lg">
                مرحباً بك في FreshDirect. يمكنك الآن البدء في استكشاف
                المنتجات الطازجة
              </p>
            </div>
            <div className="space-y-3">
              <Link href="/marketplace" className="btn-primary w-full py-4 text-lg">
                استكشف السوق
                <ArrowLeft size={20} />
              </Link>
              <Link
                href="/supplier-dashboard"
                className="btn-secondary w-full py-4"
              >
                لوحة التحكم
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
