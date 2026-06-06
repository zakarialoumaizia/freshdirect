"use client";

import { useState } from "react";
import DashboardSidebar from "@/components/layout/DashboardSidebar";
import { CheckCircle2, Upload, ArrowLeft, ArrowRight, Plus, X, Package } from "lucide-react";
import Link from "next/link";

export default function AddProductPage() {
  const [step, setStep] = useState(1);
  const totalSteps = 6;

  const stepLabels = ["المعلومات الأساسية", "الصور", "التسعير", "المخزون", "المراجعة", "نجاح العملية"];

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <DashboardSidebar type="supplier" />
      <main className="lg:mr-[280px] p-4 md:p-8">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-black text-gray-900 mb-1">إضافة <span className="gradient-text">منتج جديد</span></h1>
            <p className="text-gray-500">أضف منتجاتك الطازجة لعرضها في السوق</p>
          </div>

          {/* Progress */}
          {step < 6 && (
            <div className="flex items-center justify-between mb-8 overflow-x-auto pb-2">
              {stepLabels.slice(0, 5).map((label, i) => (
                <div key={i} className="flex items-center gap-1 shrink-0">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold ${step > i + 1 ? "bg-[#2FBF3A] text-white" : step === i + 1 ? "bg-[#2FBF3A] text-white shadow-lg shadow-green-200" : "bg-gray-200 text-gray-500"}`}>
                    {step > i + 1 ? <CheckCircle2 size={16} /> : i + 1}
                  </div>
                  <span className={`hidden md:block text-xs font-medium ${step >= i + 1 ? "text-gray-800" : "text-gray-400"}`}>{label}</span>
                  {i < 4 && <div className={`w-6 md:w-12 h-0.5 mx-1 ${step > i + 1 ? "bg-[#2FBF3A]" : "bg-gray-200"}`} />}
                </div>
              ))}
            </div>
          )}

          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="card space-y-6 animate-fadeIn">
              <h2 className="text-xl font-bold text-gray-800">المعلومات الأساسية</h2>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">اسم المنتج</label>
                <input type="text" placeholder="مثال: طماطم طازجة عضوية" className="input-field" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">الفئة</label>
                <select className="input-field">
                  <option value="">اختر الفئة</option>
                  <option>خضروات</option>
                  <option>فواكه</option>
                  <option>لحوم</option>
                  <option>ألبان</option>
                  <option>أسماك</option>
                  <option>حبوب وبقوليات</option>
                  <option>زيوت</option>
                  <option>توابل</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">الوصف</label>
                <textarea rows={4} placeholder="أضف وصفاً مفصلاً للمنتج..." className="input-field" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">وحدة القياس</label>
                <select className="input-field">
                  <option>كيلوغرام (كغ)</option>
                  <option>لتر</option>
                  <option>قطعة</option>
                  <option>صندوق</option>
                  <option>كيس</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 2: Images */}
          {step === 2 && (
            <div className="card space-y-6 animate-fadeIn">
              <h2 className="text-xl font-bold text-gray-800">صور المنتج</h2>
              <div className="border-2 border-dashed border-gray-300 rounded-2xl p-12 text-center hover:border-[#2FBF3A] transition-all cursor-pointer group">
                <div className="w-16 h-16 mx-auto bg-green-50 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Upload size={28} className="text-[#2FBF3A]" />
                </div>
                <p className="font-semibold text-gray-700 mb-1">اسحب الصور هنا أو انقر للرفع</p>
                <p className="text-sm text-gray-400">PNG, JPG, WEBP - حد أقصى 5 صور</p>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="relative h-24 bg-green-50 rounded-xl flex items-center justify-center text-3xl">
                    🍅
                    <button className="absolute -top-2 -left-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600">
                      <X size={12} />
                    </button>
                  </div>
                ))}
                <button className="h-24 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center hover:border-[#2FBF3A] transition-all">
                  <Plus size={24} className="text-gray-400" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Pricing */}
          {step === 3 && (
            <div className="card space-y-6 animate-fadeIn">
              <h2 className="text-xl font-bold text-gray-800">التسعير</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">السعر (د.ج)</label>
                  <input type="number" placeholder="120" className="input-field" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">السعر قبل الخصم (د.ج)</label>
                  <input type="number" placeholder="150" className="input-field" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">نسبة الخصم (%)</label>
                <input type="number" placeholder="20" className="input-field" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">الحد الأدنى للطلب</label>
                <input type="number" placeholder="1" className="input-field" />
              </div>
              <div className="p-4 bg-green-50 rounded-xl text-sm text-gray-600">
                💡 حدد سعراً تنافسياً لجذب المزيد من المشترين. يمكنك تعديل الأسعار في أي وقت.
              </div>
            </div>
          )}

          {/* Step 4: Inventory */}
          {step === 4 && (
            <div className="card space-y-6 animate-fadeIn">
              <h2 className="text-xl font-bold text-gray-800">المخزون</h2>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">الكمية المتوفرة</label>
                <input type="number" placeholder="500" className="input-field" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">حد التنبيه (عند انخفاض المخزون)</label>
                <input type="number" placeholder="50" className="input-field" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">المدينة</label>
                <select className="input-field">
                  <option>الجزائر العاصمة</option>
                  <option>وهران</option>
                  <option>قسنطينة</option>
                  <option>البليدة</option>
                </select>
              </div>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="w-5 h-5 rounded accent-[#2FBF3A]" defaultChecked />
                <span className="text-sm text-gray-700">متوفر للبيع فوراً</span>
              </label>
            </div>
          )}

          {/* Step 5: Review */}
          {step === 5 && (
            <div className="card space-y-6 animate-fadeIn">
              <h2 className="text-xl font-bold text-gray-800">مراجعة المنتج</h2>
              <div className="flex gap-6">
                <div className="w-32 h-32 bg-green-50 rounded-2xl flex items-center justify-center text-6xl shrink-0">🍅</div>
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-gray-800">طماطم طازجة عضوية</h3>
                  <span className="badge badge-green">خضروات</span>
                  <p className="text-sm text-gray-500">طماطم طازجة 100% من المزرعة مباشرة...</p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-xl text-sm">
                {[
                  { label: "السعر", value: "120 د.ج / كغ" },
                  { label: "الخصم", value: "20%" },
                  { label: "الكمية", value: "500 كغ" },
                  { label: "المدينة", value: "الجزائر العاصمة" },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-500">{item.label}</span>
                    <span className="font-semibold text-gray-800">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 6: Success */}
          {step === 6 && (
            <div className="card text-center space-y-6 py-12 animate-scaleIn">
              <div className="w-20 h-20 mx-auto bg-green-100 rounded-3xl flex items-center justify-center">
                <CheckCircle2 size={40} className="text-[#2FBF3A]" />
              </div>
              <h2 className="text-3xl font-black text-gray-900">تمت إضافة المنتج بنجاح! 🎉</h2>
              <p className="text-gray-500 text-lg">منتجك الآن متاح في السوق الإلكتروني</p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/supplier-dashboard/products" className="btn-primary py-3 px-8">
                  <Package size={20} />
                  عرض المنتجات
                </Link>
                <button onClick={() => setStep(1)} className="btn-secondary py-3 px-8">
                  <Plus size={20} />
                  إضافة منتج آخر
                </button>
              </div>
            </div>
          )}

          {/* Navigation */}
          {step < 6 && (
            <div className="flex items-center justify-between mt-6">
              <button onClick={() => setStep(Math.max(1, step - 1))} className={`btn-secondary py-3 px-6 ${step === 1 ? "invisible" : ""}`}>
                <ArrowRight size={18} /> السابق
              </button>
              <button onClick={() => setStep(step + 1)} className="btn-primary py-3 px-8">
                {step === 5 ? "نشر المنتج" : "التالي"} <ArrowLeft size={18} />
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
