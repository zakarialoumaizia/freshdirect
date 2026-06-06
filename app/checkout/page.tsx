"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";
import {
  MapPin,
  Truck,
  CreditCard,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Clock,
  Shield,
  Zap,
  Calendar,
  Banknote,
  Building2,
} from "lucide-react";

export default function CheckoutPage() {
  const [step, setStep] = useState(1);

  const steps = [
    { id: 1, label: "العنوان", icon: MapPin },
    { id: 2, label: "التوصيل", icon: Truck },
    { id: 3, label: "الدفع", icon: CreditCard },
    { id: 4, label: "المراجعة", icon: CheckCircle2 },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <Image src="/logo.png" alt="FreshDirect" width={140} height={40} className="h-9 w-auto" />
          </Link>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Shield size={16} className="text-[#2FBF3A]" />
            دفع آمن ومحمي
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {steps.map((s, i) => (
            <div key={s.id} className="flex items-center gap-2">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                  step >= s.id
                    ? "bg-[#2FBF3A] text-white shadow-lg shadow-green-200"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {step > s.id ? <CheckCircle2 size={18} /> : <s.icon size={18} />}
              </div>
              <span className={`hidden sm:block text-sm font-medium ${step >= s.id ? "text-gray-800" : "text-gray-400"}`}>
                {s.label}
              </span>
              {i < steps.length - 1 && (
                <div className={`w-8 md:w-16 h-1 rounded-full mx-1 ${step > s.id ? "bg-[#2FBF3A]" : "bg-gray-200"}`} />
              )}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form Area */}
          <div className="lg:col-span-2">
            {/* Step 1: Address */}
            {step === 1 && (
              <div className="card space-y-6 animate-fadeIn">
                <h2 className="text-xl font-bold text-gray-800">عنوان التوصيل</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">الاسم الكامل</label>
                    <input type="text" placeholder="أحمد بن علي" className="input-field" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">رقم الهاتف</label>
                    <input type="tel" placeholder="+213 5XX XXX XXX" className="input-field" dir="ltr" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">الولاية</label>
                  <select className="input-field">
                    <option>الجزائر العاصمة</option>
                    <option>وهران</option>
                    <option>قسنطينة</option>
                    <option>عنابة</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">العنوان التفصيلي</label>
                  <textarea rows={3} placeholder="حي، شارع، رقم العمارة، الطابق..." className="input-field" />
                </div>
              </div>
            )}

            {/* Step 2: Delivery */}
            {step === 2 && (
              <div className="card space-y-6 animate-fadeIn">
                <h2 className="text-xl font-bold text-gray-800">طريقة التوصيل</h2>
                {[
                  { id: "express", label: "توصيل سريع", time: "خلال 2-4 ساعات", price: 800, icon: Zap },
                  { id: "standard", label: "توصيل عادي", time: "خلال 24 ساعة", price: 500, icon: Truck },
                  { id: "scheduled", label: "توصيل مجدول", time: "اختر الموعد", price: 600, icon: Calendar },
                ].map((option) => (
                  <label key={option.id} className="card cursor-pointer border-2 hover:border-[#2FBF3A] transition-all flex items-center gap-4">
                    <input type="radio" name="delivery" className="w-5 h-5 accent-[#2FBF3A]" defaultChecked={option.id === "standard"} />
                    <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-[#2FBF3A] shrink-0">
                      <option.icon size={22} />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-gray-800">{option.label}</p>
                      <p className="text-sm text-gray-500 flex items-center gap-1"><Clock size={14} />{option.time}</p>
                    </div>
                    <p className="font-bold text-[#2FBF3A]">{formatPrice(option.price)}</p>
                  </label>
                ))}
              </div>
            )}

            {/* Step 3: Payment */}
            {step === 3 && (
              <div className="card space-y-6 animate-fadeIn">
                <h2 className="text-xl font-bold text-gray-800">طريقة الدفع</h2>
                {[
                  { id: "cash", label: "الدفع عند الاستلام", desc: "ادفع نقداً عند استلام الطلب", icon: Banknote },
                  { id: "card", label: "بطاقة بنكية", desc: "ادفع عبر البطاقة البنكية", icon: CreditCard },
                  { id: "ccp", label: "حوالة بريدية CCP", desc: "ادفع عبر الحساب البريدي", icon: Building2 },
                ].map((option) => (
                  <label key={option.id} className="card cursor-pointer border-2 hover:border-[#2FBF3A] transition-all flex items-center gap-4">
                    <input type="radio" name="payment" className="w-5 h-5 accent-[#2FBF3A]" defaultChecked={option.id === "cash"} />
                    <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-[#2FBF3A] shrink-0">
                      <option.icon size={22} />
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">{option.label}</p>
                      <p className="text-sm text-gray-500">{option.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            )}

            {/* Step 4: Review */}
            {step === 4 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="card">
                  <h2 className="text-xl font-bold text-gray-800 mb-4">مراجعة الطلب</h2>
                  <div className="space-y-4">
                    {[
                      { label: "العنوان", value: "حي الأمير، الجزائر العاصمة" },
                      { label: "التوصيل", value: "توصيل عادي - خلال 24 ساعة" },
                      { label: "الدفع", value: "الدفع عند الاستلام" },
                    ].map((item, i) => (
                      <div key={i} className="flex justify-between py-2 border-b border-gray-50">
                        <span className="text-gray-500">{item.label}</span>
                        <span className="font-semibold text-gray-800">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 5: Success */}
            {step === 5 && (
              <div className="card text-center space-y-6 py-12 animate-scaleIn">
               <div className="w-20 h-20 mx-auto bg-green-100 rounded-3xl flex items-center justify-center text-[#2FBF3A]">
                 <CheckCircle2 size={40} />
               </div>
                <h2 className="text-3xl font-black text-gray-900">تم تأكيد طلبك بنجاح!</h2>
                <p className="text-gray-500 text-lg">رقم الطلب: <span className="font-bold text-[#2FBF3A]">ORD-2024-006</span></p>
                <p className="text-gray-500">ستصلك رسالة تأكيد عبر البريد الإلكتروني</p>
                <div className="flex flex-wrap justify-center gap-4 pt-4">
                  <Link href="/orders" className="btn-primary py-3 px-8">تتبع الطلب</Link>
                  <Link href="/marketplace" className="btn-secondary py-3 px-8">مواصلة التسوق</Link>
                </div>
              </div>
            )}

            {/* Navigation */}
            {step < 5 && (
              <div className="flex items-center justify-between mt-6">
                <button
                  onClick={() => setStep(Math.max(1, step - 1))}
                  className={`btn-secondary py-3 px-6 ${step === 1 ? "invisible" : ""}`}
                >
                  <ArrowRight size={18} />
                  السابق
                </button>
                <button
                  onClick={() => setStep(step + 1)}
                  className="btn-primary py-3 px-8"
                >
                  {step === 4 ? "تأكيد الطلب" : "التالي"}
                  <ArrowLeft size={18} />
                </button>
              </div>
            )}
          </div>

          {/* Order Summary */}
          {step < 5 && (
            <div className="card sticky top-24 h-fit space-y-4 animate-slideInLeft">
              <h3 className="font-bold text-gray-800">ملخص الطلب</h3>
              <div className="space-y-3">
                {[
                  { name: "طماطم طازجة × 5", price: 600 },
                  { name: "لحم بقري × 2", price: 3600 },
                  { name: "حليب طازج × 10", price: 500 },
                  { name: "زيت زيتون × 3", price: 2400 },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-gray-600">{item.name}</span>
                    <span className="font-semibold">{formatPrice(item.price)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-3 space-y-2">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>المجموع الفرعي</span>
                  <span>{formatPrice(7100)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>التوصيل</span>
                  <span>{formatPrice(500)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-gray-800 pt-2 border-t border-gray-100">
                  <span>الإجمالي</span>
                  <span className="text-[#2FBF3A]">{formatPrice(7600)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
