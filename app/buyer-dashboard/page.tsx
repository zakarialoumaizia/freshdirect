"use client";

import DashboardSidebar from "@/components/layout/DashboardSidebar";
import StatCard from "@/components/ui/StatCard";
import ProductCard from "@/components/ui/ProductCard";
import { orders, products } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import { ShoppingCart, DollarSign, Heart, Store, ArrowLeft, TrendingUp, Gift, Package } from "lucide-react";
import Link from "next/link";

export default function BuyerDashboard() {
  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <DashboardSidebar type="buyer" />
      <main className="lg:mr-[280px] p-4 md:p-8">
        <div className="mb-8 animate-fadeIn">
          <h1 className="text-3xl font-black text-gray-900 mb-1">مرحباً، <span className="gradient-text">أحمد</span></h1>
          <p className="text-gray-500">إليك نظرة عامة على حسابك</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard title="إجمالي الطلبات" value={27} change="15%" changeType="up" icon={ShoppingCart} color="green" />
          <StatCard title="إجمالي الإنفاق" value="45,600 د.ج" change="8%" changeType="up" icon={DollarSign} color="orange" />
          <StatCard title="المنتجات المفضلة" value={12} change="3" changeType="up" icon={Heart} color="red" />
          <StatCard title="الموردون المفضلون" value={5} change="2" changeType="up" icon={Store} color="purple" />
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Recent Orders */}
          <div className="lg:col-span-2 card animate-fadeIn">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-gray-800 text-lg">آخر الطلبات</h3>
              <Link href="/orders" className="text-[#2FBF3A] text-sm font-semibold flex items-center gap-1">
                عرض الكل <ArrowLeft size={14} />
              </Link>
            </div>
            <div className="space-y-4">
              {orders.slice(0, 4).map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 transition-colors border border-gray-50">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-[#2FBF3A]">
                      <Package size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">{order.id}</p>
                      <p className="text-xs text-gray-400">{order.supplier} • {order.date}</p>
                    </div>
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-sm text-[#2FBF3A]">{formatPrice(order.total)}</p>
                    <span className={`badge badge-${order.statusColor} text-[10px]`}>{order.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Special Offers */}
          <div className="card animate-fadeIn">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-gray-800 text-lg">عروض خاصة</h3>
              <Gift size={20} className="text-[#FF7A00]" />
            </div>
            <div className="space-y-4">
              {[
                { title: "خصم 20% على الفواكه", desc: "صالح حتى نهاية الشهر", color: "bg-orange-50 text-[#FF7A00]" },
                { title: "توصيل مجاني", desc: "للطلبات فوق 5,000 د.ج", color: "bg-green-50 text-[#2FBF3A]" },
                { title: "اشترِ 3 واحصل على 1", desc: "على منتجات الألبان", color: "bg-blue-50 text-blue-600" },
              ].map((offer, i) => (
                <div key={i} className={`p-4 rounded-xl ${offer.color} bg-opacity-50`}>
                  <p className="font-bold text-sm">{offer.title}</p>
                  <p className="text-xs opacity-70 mt-1">{offer.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-black text-gray-900">توصيات <span className="gradient-text">لك</span></h3>
            <Link href="/marketplace" className="text-[#2FBF3A] text-sm font-semibold flex items-center gap-1">
              عرض المزيد <ArrowLeft size={14} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
