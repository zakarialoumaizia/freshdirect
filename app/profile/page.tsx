"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { User, Building2, MapPin, CreditCard, Shield, Settings, Camera, Save, Banknote } from "lucide-react";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("personal");
  const tabs = [
    { id: "personal", label: "المعلومات الشخصية", icon: User },
    { id: "business", label: "النشاط التجاري", icon: Building2 },
    { id: "addresses", label: "العناوين", icon: MapPin },
    { id: "payment", label: "وسائل الدفع", icon: CreditCard },
    { id: "security", label: "الأمان", icon: Shield },
    { id: "preferences", label: "التفضيلات", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-black text-gray-900 mb-8">الملف <span className="gradient-text">الشخصي</span></h1>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar Tabs */}
          <div className="lg:col-span-1">
            <div className="card p-2 space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-right ${
                    activeTab === tab.id
                      ? "bg-[#2FBF3A] text-white shadow-md"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <tab.icon size={18} />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {activeTab === "personal" && (
              <div className="card space-y-6 animate-fadeIn">
                <h2 className="text-xl font-bold text-gray-800">المعلومات الشخصية</h2>
                {/* Avatar */}
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center text-[#2FBF3A]">
                      <User size={36} />
                    </div>
                    <button className="absolute -bottom-1 -left-1 w-8 h-8 bg-[#2FBF3A] text-white rounded-xl flex items-center justify-center shadow-md hover:bg-[#159A2B]">
                      <Camera size={14} />
                    </button>
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">أحمد بن علي</p>
                    <p className="text-sm text-gray-500">ahmed@email.com</p>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">الاسم الأول</label>
                    <input type="text" defaultValue="أحمد" className="input-field" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">اسم العائلة</label>
                    <input type="text" defaultValue="بن علي" className="input-field" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">البريد الإلكتروني</label>
                  <input type="email" defaultValue="ahmed@email.com" className="input-field" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">رقم الهاتف</label>
                  <input type="tel" defaultValue="+213 555 123 456" className="input-field" dir="ltr" />
                </div>
                <button className="btn-primary py-3"><Save size={18} />حفظ التغييرات</button>
              </div>
            )}

            {activeTab === "business" && (
              <div className="card space-y-6 animate-fadeIn">
                <h2 className="text-xl font-bold text-gray-800">معلومات النشاط التجاري</h2>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">اسم المؤسسة</label>
                  <input type="text" defaultValue="مطعم الوليمة" className="input-field" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">نوع النشاط</label>
                  <select className="input-field"><option>مطعم</option><option>مقهى</option><option>فندق</option><option>محل تجاري</option></select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">رقم السجل التجاري</label>
                  <input type="text" placeholder="أدخل رقم السجل التجاري" className="input-field" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">الرقم الجبائي</label>
                  <input type="text" placeholder="أدخل الرقم الجبائي" className="input-field" />
                </div>
                <button className="btn-primary py-3"><Save size={18} />حفظ التغييرات</button>
              </div>
            )}

            {activeTab === "addresses" && (
              <div className="space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-800">العناوين المحفوظة</h2>
                  <button className="btn-primary text-sm py-2.5">إضافة عنوان</button>
                </div>
                {[
                  { label: "المنزل", address: "حي الأمير عبد القادر، شارع 12، الجزائر العاصمة", default: true },
                  { label: "العمل", address: "المنطقة الصناعية، بئر خادم، الجزائر العاصمة", default: false },
                ].map((addr, i) => (
                  <div key={i} className={`card flex items-start gap-4 ${addr.default ? "border-[#2FBF3A] border-2" : ""}`}>
                    <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-[#2FBF3A] shrink-0">
                      <MapPin size={22} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-gray-800">{addr.label}</h4>
                        {addr.default && <span className="badge badge-green text-xs">الافتراضي</span>}
                      </div>
                      <p className="text-sm text-gray-500 mt-1">{addr.address}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "payment" && (
              <div className="space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-800">وسائل الدفع</h2>
                  <button className="btn-primary text-sm py-2.5">إضافة وسيلة دفع</button>
                </div>
                {[
                  { type: "نقدي عند الاستلام", icon: Banknote, desc: "الدفع نقداً عند التسليم", active: true },
                  { type: "بطاقة CIB", icon: CreditCard, desc: "**** **** **** 4532", active: true },
                  { type: "حساب بريدي CCP", icon: Building2, desc: "حساب رقم: ****789", active: false },
                ].map((method, i) => (
                  <div key={i} className="card flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-[#2FBF3A] shrink-0">
                      <method.icon size={22} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800 text-sm">{method.type}</h4>
                      <p className="text-xs text-gray-400">{method.desc}</p>
                    </div>
                    <span className={`badge ${method.active ? "badge-green" : "badge-gray"} text-xs`}>
                      {method.active ? "نشط" : "غير نشط"}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "security" && (
              <div className="card space-y-6 animate-fadeIn">
                <h2 className="text-xl font-bold text-gray-800">الأمان</h2>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">كلمة المرور الحالية</label>
                  <input type="password" placeholder="أدخل كلمة المرور الحالية" className="input-field" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">كلمة المرور الجديدة</label>
                  <input type="password" placeholder="أدخل كلمة المرور الجديدة" className="input-field" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">تأكيد كلمة المرور</label>
                  <input type="password" placeholder="أعد إدخال كلمة المرور الجديدة" className="input-field" />
                </div>
                <button className="btn-primary py-3"><Save size={18} />تغيير كلمة المرور</button>
              </div>
            )}

            {activeTab === "preferences" && (
              <div className="card space-y-6 animate-fadeIn">
                <h2 className="text-xl font-bold text-gray-800">التفضيلات</h2>
                {[
                  { label: "إشعارات الطلبات", desc: "تلقي إشعارات عند تحديث حالة الطلب", checked: true },
                  { label: "إشعارات العروض", desc: "تلقي إشعارات عن العروض والخصومات", checked: true },
                  { label: "إشعارات الرسائل", desc: "تلقي إشعارات عند وصول رسائل جديدة", checked: true },
                  { label: "النشرة الإخبارية", desc: "تلقي آخر الأخبار والتحديثات عبر البريد", checked: false },
                ].map((pref, i) => (
                  <label key={i} className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 cursor-pointer transition-all">
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">{pref.label}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{pref.desc}</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-all ${pref.checked ? "bg-[#2FBF3A]" : "bg-gray-300"} relative`}>
                      <div className={`w-5 h-5 bg-white rounded-full absolute top-1 transition-all shadow-sm ${pref.checked ? "left-1" : "right-1"}`} />
                    </div>
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
