"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/ui/ProductCard";
import { products, suppliers } from "@/lib/mock-data";
import { Heart, Star, CheckCircle2, Eye, MapPin, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function FavoritesPage() {
  const [activeTab, setActiveTab] = useState("products");
  const tabs = [
    { id: "products", label: "المنتجات المحفوظة" },
    { id: "suppliers", label: "الموردون المفضلون" },
    { id: "viewed", label: "تمت مشاهدتها مؤخراً" },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-black text-gray-900 mb-1"><span className="gradient-text">المفضلة</span></h1>
          <p className="text-gray-500">المنتجات والموردون المحفوظون لديك</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-[#2FBF3A] text-white shadow-sm"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Saved Products */}
        {activeTab === "products" && (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 animate-fadeIn">
            {products.slice(0, 8).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}

        {/* Favorite Suppliers */}
        {activeTab === "suppliers" && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
            {suppliers.map((supplier, i) => (
              <Link
                key={supplier.id}
                href={`/supplier?id=${supplier.id}`}
                className="card group space-y-4"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-base font-bold text-[#2FBF3A] group-hover:scale-110 transition-transform">
                    {supplier.logo}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-gray-800">{supplier.name}</h3>
                      <CheckCircle2 size={16} className="text-[#2FBF3A]" />
                    </div>
                    <p className="text-sm text-gray-500 flex items-center gap-1"><MapPin size={12} />{supplier.city}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <Star size={14} className="fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{supplier.rating}</span>
                  </div>
                  <span className="text-gray-400">{supplier.products} منتج</span>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Recently Viewed */}
        {activeTab === "viewed" && (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 animate-fadeIn">
            {products.slice(4, 12).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
