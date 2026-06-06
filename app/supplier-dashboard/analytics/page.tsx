"use client";

import DashboardSidebar from "@/components/layout/DashboardSidebar";
import StatCard from "@/components/ui/StatCard";
import { salesData, customerGrowth, topProducts } from "@/lib/mock-data";
import { formatPrice, formatNumber } from "@/lib/utils";
import { DollarSign, ShoppingCart, TrendingUp, Users, ArrowUp, ArrowDown } from "lucide-react";

export default function AnalyticsPage() {
  const maxSales = Math.max(...salesData.map((d) => d.sales));
  const maxCustomers = Math.max(...customerGrowth.map((d) => d.customers));

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <DashboardSidebar type="supplier" />
      <main className="lg:mr-[280px] p-4 md:p-8">
        <div className="mb-8 animate-fadeIn">
          <h1 className="text-3xl font-black text-gray-900 mb-1">تحليلات <span className="gradient-text">المتجر</span></h1>
          <p className="text-gray-500">تتبع أداء متجرك ونمو أعمالك</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard title="الإيرادات السنوية" value="9,830,000 د.ج" change="24%" changeType="up" icon={DollarSign} color="green" />
          <StatCard title="إجمالي الطلبات" value="2,879" change="18%" changeType="up" icon={ShoppingCart} color="orange" />
          <StatCard title="معدل النمو" value="24%" change="5%" changeType="up" icon={TrendingUp} color="blue" />
          <StatCard title="العملاء" value={956} change="12%" changeType="up" icon={Users} color="purple" />
        </div>

        {/* Revenue Chart */}
        <div className="card mb-8 animate-fadeIn">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-gray-800 text-lg">الإيرادات الشهرية</h3>
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 text-gray-600">
              <option>2024</option>
              <option>2023</option>
            </select>
          </div>
          <div className="h-72 flex items-end justify-around gap-2 p-4 bg-gradient-to-t from-green-50/50 to-white rounded-xl">
            {salesData.map((data, i) => {
              const height = (data.sales / maxSales) * 100;
              return (
                <div key={i} className="flex flex-col items-center gap-2 flex-1 group">
                  <div className="text-[10px] text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity font-semibold">
                    {formatNumber(data.sales)}
                  </div>
                  <div
                    className="w-full bg-gradient-to-t from-[#2FBF3A] to-[#22C55E] rounded-t-lg transition-all duration-500 hover:from-[#FF7A00] hover:to-[#FBBF24] cursor-pointer min-w-[20px]"
                    style={{ height: `${height}%` }}
                  />
                  <span className="text-[9px] text-gray-400 whitespace-nowrap">{data.month.slice(0, 3)}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Customer Growth */}
          <div className="card animate-fadeIn">
            <h3 className="font-bold text-gray-800 text-lg mb-6">نمو العملاء</h3>
            <div className="h-52 flex items-end justify-around gap-1 p-4 bg-gradient-to-t from-blue-50/50 to-white rounded-xl">
              {customerGrowth.map((data, i) => {
                const height = (data.customers / maxCustomers) * 100;
                return (
                  <div key={i} className="flex flex-col items-center gap-1 flex-1">
                    <div
                      className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-md transition-all hover:opacity-80 cursor-pointer"
                      style={{ height: `${height}%` }}
                    />
                    <span className="text-[8px] text-gray-400">{data.month.slice(0, 3)}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Top Products Table */}
          <div className="card animate-fadeIn">
            <h3 className="font-bold text-gray-800 text-lg mb-6">أفضل المنتجات أداءً</h3>
            <div className="space-y-4">
              {topProducts.map((product, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center text-sm font-bold text-[#2FBF3A]">
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800 text-sm">{product.name}</p>
                    <div className="w-full h-2 bg-gray-100 rounded-full mt-1">
                      <div
                        className="h-full bg-gradient-to-l from-[#2FBF3A] to-[#22C55E] rounded-full"
                        style={{ width: `${(product.revenue / topProducts[0].revenue) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-left shrink-0">
                    <p className="font-bold text-sm text-gray-800">{formatPrice(product.revenue)}</p>
                    <p className="text-[10px] text-green-500 flex items-center gap-0.5">
                      <ArrowUp size={10} />+{Math.floor(Math.random() * 20 + 5)}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Orders by Status */}
        <div className="card animate-fadeIn">
          <h3 className="font-bold text-gray-800 text-lg mb-6">توزيع الطلبات حسب الحالة</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { label: "قيد المراجعة", value: 23, color: "bg-gray-100 text-gray-600" },
              { label: "تم التأكيد", value: 45, color: "bg-purple-100 text-purple-600" },
              { label: "قيد التحضير", value: 34, color: "bg-yellow-100 text-yellow-600" },
              { label: "جاهز للتوصيل", value: 18, color: "bg-blue-100 text-blue-600" },
              { label: "في الطريق", value: 12, color: "bg-orange-100 text-orange-600" },
              { label: "تم التسليم", value: 2879, color: "bg-green-100 text-green-600" },
            ].map((item, i) => (
              <div key={i} className={`p-4 rounded-2xl ${item.color} text-center`}>
                <p className="text-2xl font-black">{item.value}</p>
                <p className="text-xs font-medium mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
