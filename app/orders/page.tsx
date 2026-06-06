"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { orders } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import { Package, CheckCircle2, Truck, Clock, Eye, MapPin } from "lucide-react";

const orderTimeline = [
  { status: "قيد المراجعة", icon: Clock, color: "gray", done: true },
  { status: "تم التأكيد", icon: CheckCircle2, color: "purple", done: true },
  { status: "قيد التحضير", icon: Package, color: "yellow", done: true },
  { status: "جاهز للتوصيل", icon: Package, color: "blue", done: false },
  { status: "في الطريق", icon: Truck, color: "blue", done: false },
  { status: "تم التسليم", icon: CheckCircle2, color: "green", done: false },
];

export default function OrdersPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-black text-gray-900 mb-2">
          <span className="gradient-text">الطلبات</span>
        </h1>
        <p className="text-gray-500 mb-8">تتبع حالة طلباتك</p>

        {/* Order Timeline - Featured Order */}
        <div className="card mb-8 animate-fadeIn">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-gray-800 text-lg">الطلب #ORD-2024-003</h3>
              <p className="text-sm text-gray-500">مجازر الجنوب • 8 منتجات</p>
            </div>
            <span className="badge badge-yellow">قيد التحضير</span>
          </div>

          {/* Timeline */}
          <div className="relative">
            <div className="flex items-center justify-between">
              {orderTimeline.map((item, i) => (
                <div key={i} className="flex flex-col items-center gap-2 relative z-10 flex-1">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    item.done ? "bg-[#2FBF3A] text-white" : "bg-gray-200 text-gray-400"
                  }`}>
                    <item.icon size={18} />
                  </div>
                  <span className={`text-[11px] font-medium text-center ${item.done ? "text-gray-800" : "text-gray-400"}`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
            {/* Progress Line */}
            <div className="absolute top-5 right-[calc(100%/12)] left-[calc(100%/12)] h-0.5 bg-gray-200">
              <div className="h-full bg-[#2FBF3A] rounded-full" style={{ width: "42%" }} />
            </div>
          </div>
        </div>

        {/* Orders List */}
        <div className="card animate-fadeIn">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-gray-100">
                  <th className="text-right py-4 px-4 text-gray-500 font-medium">رقم الطلب</th>
                  <th className="text-right py-4 px-4 text-gray-500 font-medium">التاريخ</th>
                  <th className="text-right py-4 px-4 text-gray-500 font-medium">المورد</th>
                  <th className="text-right py-4 px-4 text-gray-500 font-medium">المنتجات</th>
                  <th className="text-right py-4 px-4 text-gray-500 font-medium">المبلغ</th>
                  <th className="text-right py-4 px-4 text-gray-500 font-medium">الحالة</th>
                  <th className="text-right py-4 px-4 text-gray-500 font-medium">إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4 font-semibold text-gray-800">{order.id}</td>
                    <td className="py-4 px-4 text-gray-500">{order.date}</td>
                    <td className="py-4 px-4 text-gray-600">{order.supplier}</td>
                    <td className="py-4 px-4 text-gray-600">{order.items} منتجات</td>
                    <td className="py-4 px-4 font-bold text-[#2FBF3A]">{formatPrice(order.total)}</td>
                    <td className="py-4 px-4"><span className={`badge badge-${order.statusColor}`}>{order.status}</span></td>
                    <td className="py-4 px-4">
                      <button className="p-2 rounded-lg hover:bg-gray-100 transition-all">
                        <Eye size={18} className="text-gray-500" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
