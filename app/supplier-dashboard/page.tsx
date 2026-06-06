"use client";

import DashboardSidebar from "@/components/layout/DashboardSidebar";
import StatCard from "@/components/ui/StatCard";
import { orders, topProducts, salesData } from "@/lib/mock-data";
import { formatPrice, formatNumber } from "@/lib/utils";
import {
  Package,
  ShoppingCart,
  DollarSign,
  Users,
  TrendingUp,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";

export default function SupplierDashboard() {
  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <DashboardSidebar type="supplier" />

      <main className="lg:mr-[280px] p-4 md:p-8">
        {/* Header */}
        <div className="mb-8 animate-fadeIn">
          <h1 className="text-3xl font-black text-gray-900 mb-1">
            مرحباً، <span className="gradient-text">مزارع الواحة</span>
          </h1>
          <p className="text-gray-500">إليك نظرة عامة على أداء متجرك اليوم</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard title="إجمالي المنتجات" value={45} change="12%" changeType="up" icon={Package} color="green" />
          <StatCard title="الطلبات النشطة" value={23} change="8%" changeType="up" icon={ShoppingCart} color="orange" />
          <StatCard title="الإيرادات الشهرية" value="1,250,000 د.ج" change="18%" changeType="up" icon={DollarSign} color="blue" />
          <StatCard title="العملاء الجدد" value={156} change="5%" changeType="up" icon={Users} color="purple" />
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Sales Overview */}
          <div className="lg:col-span-2 card animate-fadeIn">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-gray-800 text-lg">نظرة عامة على المبيعات</h3>
              <select className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 text-gray-600">
                <option>هذا الشهر</option>
                <option>هذا الأسبوع</option>
                <option>هذا العام</option>
              </select>
            </div>
            {/* Chart Placeholder */}
            <div className="h-64 bg-gradient-to-t from-green-50 to-white rounded-xl flex items-end justify-around p-4 gap-2">
              {salesData.slice(0, 8).map((data, i) => {
                const maxSales = Math.max(...salesData.map(d => d.sales));
                const height = (data.sales / maxSales) * 100;
                return (
                  <div key={i} className="flex flex-col items-center gap-2 flex-1">
                    <div
                      className="w-full bg-gradient-to-t from-[#2FBF3A] to-[#159A2B] rounded-t-lg transition-all hover:from-[#FF7A00] hover:to-[#E56B00] cursor-pointer"
                      style={{ height: `${height}%` }}
                      title={`${data.month}: ${formatNumber(data.sales)} د.ج`}
                    />
                    <span className="text-[10px] text-gray-400 whitespace-nowrap">{data.month}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stock Status */}
          <div className="card animate-fadeIn">
            <h3 className="font-bold text-gray-800 text-lg mb-6">حالة المخزون</h3>
            <div className="space-y-4">
              {[
                { name: "طماطم طازجة", stock: 85, status: "جيد" },
                { name: "تفاح أخضر", stock: 45, status: "متوسط" },
                { name: "لحم بقري", stock: 15, status: "منخفض" },
                { name: "حليب طازج", stock: 92, status: "جيد" },
                { name: "زيت زيتون", stock: 30, status: "متوسط" },
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-700 font-medium">{item.name}</span>
                    <span className={`text-xs font-semibold ${item.stock > 50 ? "text-green-500" : item.stock > 20 ? "text-yellow-500" : "text-red-500"}`}>
                      {item.stock}%
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${item.stock > 50 ? "bg-[#2FBF3A]" : item.stock > 20 ? "bg-[#F59E0B]" : "bg-[#EF4444]"}`}
                      style={{ width: `${item.stock}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-red-50 rounded-xl flex items-center gap-2 text-sm text-red-600">
              <AlertCircle size={16} />
              <span>3 منتجات بحاجة لإعادة تعبئة</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Orders */}
          <div className="card animate-fadeIn">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-gray-800 text-lg">أحدث الطلبات</h3>
              <Link href="/orders" className="text-[#2FBF3A] text-sm font-semibold flex items-center gap-1">
                عرض الكل <ArrowLeft size={14} />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-right py-3 text-gray-500 font-medium">رقم الطلب</th>
                    <th className="text-right py-3 text-gray-500 font-medium">التاريخ</th>
                    <th className="text-right py-3 text-gray-500 font-medium">المبلغ</th>
                    <th className="text-right py-3 text-gray-500 font-medium">الحالة</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.slice(0, 5).map((order) => (
                    <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                      <td className="py-3 font-medium text-gray-800">{order.id}</td>
                      <td className="py-3 text-gray-500">{order.date}</td>
                      <td className="py-3 font-semibold text-gray-800">{formatPrice(order.total)}</td>
                      <td className="py-3">
                        <span className={`badge badge-${order.statusColor}`}>{order.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Top Products */}
          <div className="card animate-fadeIn">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-gray-800 text-lg">أفضل المنتجات</h3>
              <Link href="/supplier-dashboard/products" className="text-[#2FBF3A] text-sm font-semibold flex items-center gap-1">
                عرض الكل <ArrowLeft size={14} />
              </Link>
            </div>
            <div className="space-y-4">
              {topProducts.map((product, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center font-bold text-[#2FBF3A]">
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800 text-sm">{product.name}</p>
                    <p className="text-xs text-gray-400">{formatNumber(product.sales)} مبيعات</p>
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-sm text-[#2FBF3A]">{formatPrice(product.revenue)}</p>
                    <div className="flex items-center gap-1 text-xs text-green-500">
                      <TrendingUp size={12} />
                      +12%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
