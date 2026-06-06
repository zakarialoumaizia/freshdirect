"use client";

import DashboardSidebar from "@/components/layout/DashboardSidebar";
import StatCard from "@/components/ui/StatCard";
import { deliveryOrders, drivers } from "@/lib/mock-data";
import { Truck, Package, MapPin, Clock, Users, CheckCircle2, AlertCircle, Navigation, Star } from "lucide-react";

export default function DeliveryPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <DashboardSidebar type="delivery" />
      <main className="lg:mr-[280px] p-4 md:p-8">
        <div className="mb-8 animate-fadeIn">
          <h1 className="text-3xl font-black text-gray-900 mb-1">إدارة <span className="gradient-text">التوصيل</span></h1>
          <p className="text-gray-500">تتبع وإدارة عمليات التوصيل</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard title="الطلبات النشطة" value={8} change="3%" changeType="up" icon={Package} color="green" />
          <StatCard title="تم التسليم اليوم" value={15} change="12%" changeType="up" icon={CheckCircle2} color="blue" />
          <StatCard title="السائقون النشطون" value={3} icon={Users} color="orange" />
          <StatCard title="متوسط وقت التوصيل" value="45 دقيقة" change="8%" changeType="down" icon={Clock} color="purple" />
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Map Placeholder */}
          <div className="lg:col-span-2 card animate-fadeIn">
            <h3 className="font-bold text-gray-800 text-lg mb-4">خريطة التوصيل</h3>
            <div className="h-80 bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl flex flex-col items-center justify-center gap-4 border-2 border-dashed border-gray-200">
              <div className="w-20 h-20 bg-white rounded-2xl shadow-lg flex items-center justify-center">
                <Navigation size={36} className="text-[#2FBF3A]" />
              </div>
              <p className="text-gray-500 font-medium">خريطة تفاعلية للتوصيل</p>
              <p className="text-sm text-gray-400">تتبع حركة السائقين في الوقت الحقيقي</p>
              <div className="flex gap-4 text-xs">
                <span className="flex items-center gap-1"><span className="w-3 h-3 bg-[#2FBF3A] rounded-full" />نقاط الاستلام</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 bg-[#FF7A00] rounded-full" />نقاط التسليم</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 bg-blue-500 rounded-full" />السائقون</span>
              </div>
            </div>
          </div>

          {/* Delivery Areas */}
          <div className="card animate-fadeIn">
            <h3 className="font-bold text-gray-800 text-lg mb-4">مناطق التوصيل</h3>
            <div className="space-y-3">
              {[
                { area: "الجزائر العاصمة", orders: 45, active: true },
                { area: "البليدة", orders: 23, active: true },
                { area: "وهران", orders: 18, active: true },
                { area: "قسنطينة", orders: 12, active: true },
                { area: "سطيف", orders: 8, active: false },
                { area: "عنابة", orders: 5, active: false },
              ].map((area, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <MapPin size={16} className={area.active ? "text-[#2FBF3A]" : "text-gray-400"} />
                    <span className="text-sm font-medium text-gray-700">{area.area}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400">{area.orders} طلب</span>
                    <span className={`w-2 h-2 rounded-full ${area.active ? "bg-[#2FBF3A]" : "bg-gray-300"}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Active Orders */}
        <div className="card mb-8 animate-fadeIn">
          <h3 className="font-bold text-gray-800 text-lg mb-6">الطلبات النشطة</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-gray-100">
                  <th className="text-right py-3 px-4 text-gray-500 font-medium">رقم التوصيل</th>
                  <th className="text-right py-3 px-4 text-gray-500 font-medium">السائق</th>
                  <th className="text-right py-3 px-4 text-gray-500 font-medium">نقطة الاستلام</th>
                  <th className="text-right py-3 px-4 text-gray-500 font-medium">نقطة التسليم</th>
                  <th className="text-right py-3 px-4 text-gray-500 font-medium">الوقت المتوقع</th>
                  <th className="text-right py-3 px-4 text-gray-500 font-medium">الحالة</th>
                </tr>
              </thead>
              <tbody>
                {deliveryOrders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 font-semibold text-gray-800">{order.id}</td>
                    <td className="py-3 px-4 text-gray-600">{order.driver}</td>
                    <td className="py-3 px-4 text-gray-500 text-xs">{order.pickup}</td>
                    <td className="py-3 px-4 text-gray-500 text-xs">{order.dropoff}</td>
                    <td className="py-3 px-4 text-gray-600">{order.estimatedTime}</td>
                    <td className="py-3 px-4">
                      <span className={`badge ${order.status === "تم التسليم" ? "badge-green" : order.status === "في الطريق" ? "badge-blue" : "badge-orange"} text-xs`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Drivers */}
        <div className="card animate-fadeIn">
          <h3 className="font-bold text-gray-800 text-lg mb-6">السائقون</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {drivers.map((driver) => (
              <div key={driver.id} className="p-4 rounded-xl border border-gray-100 hover:border-green-200 transition-all space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-[#2FBF3A]">
                    <Truck size={22} />
                  </div>
                  <span className={`badge ${driver.status === "نشط" ? "badge-green" : "badge-gray"} text-xs`}>{driver.status}</span>
                </div>
                <h4 className="font-bold text-gray-800 text-sm">{driver.name}</h4>
                <p className="text-xs text-gray-400">{driver.vehicle}</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">{driver.deliveries} توصيلة</span>
                  <span className="flex items-center gap-0.5 text-yellow-500"><Star size={12} className="fill-yellow-500" /> {driver.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
