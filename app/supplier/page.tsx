"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/ui/ProductCard";
import { suppliers, products } from "@/lib/mock-data";
import { formatNumber } from "@/lib/utils";
import { Star, CheckCircle2, MapPin, Calendar, Package, ShoppingCart, TrendingUp, MessageSquare, User, Leaf } from "lucide-react";
import Link from "next/link";

export default function SupplierProfilePage() {
  const supplier = suppliers[0];
  const supplierProducts = products.slice(0, 6);

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Navbar />

      {/* Banner */}
      <div className="relative h-48 md:h-64 gradient-bg overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 flex items-center justify-center text-white/10">
          <Leaf size={160} className="opacity-10" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="relative -mt-16 mb-8 animate-fadeIn">
          <div className="card flex flex-col md:flex-row items-start gap-6">
            <div className="w-24 h-24 md:w-32 md:h-32 bg-green-100 rounded-2xl flex items-center justify-center text-3xl font-black text-[#2FBF3A] -mt-12 shadow-xl border-4 border-white">
              {supplier.logo}
            </div>
            <div className="flex-1 space-y-3">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl md:text-3xl font-black text-gray-900">{supplier.name}</h1>
                    <CheckCircle2 size={22} className="text-[#2FBF3A] fill-[#2FBF3A] stroke-white" />
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                    <span className="flex items-center gap-1"><MapPin size={14} />{supplier.city}</span>
                    <span className="flex items-center gap-1"><Calendar size={14} />عضو منذ {supplier.joinDate.split("-")[0]}</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Link href="/messages" className="btn-secondary py-2.5 px-5 text-sm">
                    <MessageSquare size={18} /> مراسلة
                  </Link>
                  <button className="btn-primary py-2.5 px-5 text-sm">متابعة</button>
                </div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">{supplier.description}</p>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className={i < Math.floor(supplier.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} />
                ))}
                <span className="font-bold text-gray-800 mr-1">{supplier.rating}</span>
                <span className="text-sm text-gray-400">({supplier.reviews} تقييم)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Package, label: "المنتجات", value: supplier.products, color: "green" },
            { icon: ShoppingCart, label: "الطلبات", value: formatNumber(supplier.totalOrders), color: "blue" },
            { icon: Star, label: "التقييم", value: supplier.rating, color: "yellow" },
            { icon: TrendingUp, label: "معدل الرضا", value: "98%", color: "purple" },
          ].map((stat, i) => (
            <div key={i} className="card text-center space-y-2 animate-fadeIn" style={{ animationDelay: `${i * 100}ms` }}>
              <stat.icon size={24} className="mx-auto text-[#2FBF3A]" />
              <p className="text-2xl font-black text-gray-800">{stat.value}</p>
              <p className="text-xs text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Products */}
        <div className="mb-12">
          <h2 className="text-2xl font-black text-gray-900 mb-6">
            منتجات <span className="gradient-text">{supplier.name}</span>
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
            {supplierProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div className="mb-12">
          <h2 className="text-2xl font-black text-gray-900 mb-6">التقييمات</h2>
          <div className="space-y-4">
            {[
              { name: "كريم عبد الله", rating: 5, date: "منذ يومين", text: "منتجات ممتازة وطازجة دائماً. التوصيل سريع والأسعار معقولة." },
              { name: "ليلى حسين", rating: 5, date: "منذ أسبوع", text: "أفضل مورد تعاملت معه. جودة لا تضاهى ومعاملة راقية." },
              { name: "عمر فاروق", rating: 4, date: "منذ شهر", text: "منتجات جيدة جداً والتواصل ممتاز. أنصح بالتعامل معهم." },
            ].map((review, i) => (
              <div key={i} className="card animate-fadeIn" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-[#2FBF3A]">
                      <User size={18} />
                    </div>
                    <div>
                      <p className="font-bold text-gray-800 text-sm">{review.name}</p>
                      <p className="text-xs text-gray-400">{review.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(review.rating)].map((_, j) => (
                      <Star key={j} size={14} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 text-sm">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
