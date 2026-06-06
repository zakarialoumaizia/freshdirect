"use client";

import { useState } from "react";
import DashboardSidebar from "@/components/layout/DashboardSidebar";
import { products } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import { Plus, Search, Grid3X3, List, Edit, Trash2, Eye, MoreVertical } from "lucide-react";
import Link from "next/link";

export default function ProductsPage() {
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <DashboardSidebar type="supplier" />
      <main className="lg:mr-[280px] p-4 md:p-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-black text-gray-900 mb-1">إدارة <span className="gradient-text">المنتجات</span></h1>
            <p className="text-gray-500">{products.length} منتج في متجرك</p>
          </div>
          <Link href="/supplier-dashboard/products/add" className="btn-primary py-3">
            <Plus size={20} />
            إضافة منتج
          </Link>
        </div>

        {/* Search & Controls */}
        <div className="card mb-6 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <input type="text" placeholder="ابحث عن منتج..." className="input-field pr-12 py-3" />
            <Search size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
          <div className="flex items-center gap-2">
            <select className="input-field py-3 w-auto text-sm">
              <option>جميع الفئات</option>
              <option>خضروات</option>
              <option>فواكه</option>
              <option>لحوم</option>
              <option>ألبان</option>
            </select>
            <div className="flex border-2 border-gray-200 rounded-xl overflow-hidden">
              <button onClick={() => setViewMode("grid")} className={`p-3 ${viewMode === "grid" ? "bg-[#2FBF3A] text-white" : "text-gray-400"}`}>
                <Grid3X3 size={18} />
              </button>
              <button onClick={() => setViewMode("table")} className={`p-3 ${viewMode === "table" ? "bg-[#2FBF3A] text-white" : "text-gray-400"}`}>
                <List size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Grid View */}
        {viewMode === "grid" && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {products.map((product, i) => (
              <div key={product.id} className="card-product group animate-fadeIn" style={{ animationDelay: `${i * 50}ms` }}>
                <div className="relative h-40 bg-gradient-to-br from-green-50 to-orange-50 overflow-hidden flex items-center justify-center">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-5xl">🍅</span>
                  )}
                  <div className="absolute top-2 left-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="w-8 h-8 bg-white rounded-lg shadow-sm flex items-center justify-center hover:bg-blue-50"><Edit size={14} className="text-blue-500" /></button>
                    <button className="w-8 h-8 bg-white rounded-lg shadow-sm flex items-center justify-center hover:bg-red-50"><Trash2 size={14} className="text-red-500" /></button>
                  </div>
                  <span className={`absolute bottom-2 right-2 badge ${product.inStock ? "badge-green" : "badge-red"} text-xs`}>
                    {product.inStock ? "متوفر" : "غير متوفر"}
                  </span>
                </div>
                <div className="p-4 space-y-2">
                  <span className="text-xs text-[#2FBF3A] font-medium">{product.category}</span>
                  <h3 className="font-bold text-gray-800 text-sm">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#2FBF3A]">{formatPrice(product.price)}</span>
                    <span className="text-xs text-gray-400">الكمية: {product.quantity}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Table View */}
        {viewMode === "table" && (
          <div className="card overflow-x-auto animate-fadeIn">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-gray-100">
                  <th className="text-right py-4 px-3 text-gray-500 font-medium">المنتج</th>
                  <th className="text-right py-4 px-3 text-gray-500 font-medium">الفئة</th>
                  <th className="text-right py-4 px-3 text-gray-500 font-medium">السعر</th>
                  <th className="text-right py-4 px-3 text-gray-500 font-medium">الكمية</th>
                  <th className="text-right py-4 px-3 text-gray-500 font-medium">الحالة</th>
                  <th className="text-right py-4 px-3 text-gray-500 font-medium">إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-50 rounded-lg overflow-hidden flex items-center justify-center">
                          {product.image ? (
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="text-lg">🍅</span>
                          )}
                        </div>
                        <span className="font-medium text-gray-800">{product.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-gray-600">{product.category}</td>
                    <td className="py-3 px-3 font-semibold text-[#2FBF3A]">{formatPrice(product.price)}</td>
                    <td className="py-3 px-3 text-gray-600">{product.quantity}</td>
                    <td className="py-3 px-3"><span className={`badge ${product.inStock ? "badge-green" : "badge-red"} text-xs`}>{product.inStock ? "متوفر" : "غير متوفر"}</span></td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-1">
                        <button className="p-2 rounded-lg hover:bg-gray-100"><Eye size={16} className="text-gray-500" /></button>
                        <button className="p-2 rounded-lg hover:bg-blue-50"><Edit size={16} className="text-blue-500" /></button>
                        <button className="p-2 rounded-lg hover:bg-red-50"><Trash2 size={16} className="text-red-500" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
