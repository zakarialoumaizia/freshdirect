"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/ui/ProductCard";
import { products, categories, cities } from "@/lib/mock-data";
import { getCategoryIcon } from "@/components/ui/CategoryIcons";
import {
  Search,
  SlidersHorizontal,
  Grid3X3,
  List,
  X,
  Star,
  ChevronDown,
} from "lucide-react";

export default function MarketplacePage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const [sortBy, setSortBy] = useState("الأحدث");

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8 animate-fadeIn">
          <h1 className="text-3xl font-black text-gray-900 mb-2">
            السوق <span className="gradient-text">الإلكتروني</span>
          </h1>
          <p className="text-gray-500">
            اكتشف أفضل المنتجات الطازجة من الموردين المعتمدين
          </p>
        </div>

        {/* Search & Controls */}
        <div className="card mb-6 animate-fadeIn">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="ابحث عن منتجات، فئات، موردين..."
                className="input-field pr-12 py-3.5"
              />
              <Search
                size={20}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
            </div>

            {/* Controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl border-2 transition-all font-medium text-sm ${
                  showFilters
                    ? "border-[#2FBF3A] bg-green-50 text-[#2FBF3A]"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                <SlidersHorizontal size={18} />
                الفلاتر
              </button>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none px-5 py-3 pl-10 rounded-xl border-2 border-gray-200 text-sm font-medium text-gray-600 bg-white hover:border-gray-300 transition-all cursor-pointer"
                >
                  <option>الأحدث</option>
                  <option>الأقل سعراً</option>
                  <option>الأعلى سعراً</option>
                  <option>الأعلى تقييماً</option>
                  <option>الأكثر مبيعاً</option>
                </select>
                <ChevronDown
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                />
              </div>

              <div className="hidden sm:flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-3 transition-all ${
                    viewMode === "grid"
                      ? "bg-[#2FBF3A] text-white"
                      : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  <Grid3X3 size={18} />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-3 transition-all ${
                    viewMode === "list"
                      ? "bg-[#2FBF3A] text-white"
                      : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  <List size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-2 scrollbar-hide">
            <button
              onClick={() => setSelectedCategory("الكل")}
              className={`shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                selectedCategory === "الكل"
                  ? "bg-[#2FBF3A] text-white shadow-sm"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              الكل
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.name)}
                className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  selectedCategory === cat.name
                    ? "bg-[#2FBF3A] text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                <span className="flex items-center justify-center">
                  {getCategoryIcon(cat.icon, 16)}
                </span>
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-6">
          {/* Filters Sidebar */}
          {showFilters && (
            <div className="hidden lg:block w-72 shrink-0 animate-slideInRight">
              <div className="card space-y-6 sticky top-24">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-gray-800">الفلاتر</h3>
                  <button className="text-sm text-[#2FBF3A] font-semibold">
                    إعادة تعيين
                  </button>
                </div>

                {/* Price Range */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-gray-700">
                    نطاق السعر
                  </h4>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      placeholder="من"
                      className="input-field text-sm py-2"
                    />
                    <span className="text-gray-400">—</span>
                    <input
                      type="number"
                      placeholder="إلى"
                      className="input-field text-sm py-2"
                    />
                  </div>
                </div>

                {/* City */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-gray-700">المدينة</h4>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {cities.slice(0, 8).map((city) => (
                      <label
                        key={city}
                        className="flex items-center gap-2 cursor-pointer text-sm text-gray-600 hover:text-gray-800"
                      >
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded border-gray-300 accent-[#2FBF3A]"
                        />
                        {city}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Rating */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-gray-700">التقييم</h4>
                  <div className="space-y-2">
                    {[5, 4, 3, 2, 1].map((rating) => (
                      <label
                        key={rating}
                        className="flex items-center gap-2 cursor-pointer text-sm text-gray-600"
                      >
                        <input
                          type="radio"
                          name="rating"
                          className="w-4 h-4 accent-[#2FBF3A]"
                        />
                        <div className="flex items-center gap-0.5">
                          {[...Array(rating)].map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              className="fill-yellow-400 text-yellow-400"
                            />
                          ))}
                          {[...Array(5 - rating)].map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              className="text-gray-300"
                            />
                          ))}
                        </div>
                        <span className="text-gray-400">وأكثر</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Availability */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-gray-700">التوفر</h4>
                  <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-600">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded accent-[#2FBF3A]"
                      defaultChecked
                    />
                    المنتجات المتوفرة فقط
                  </label>
                </div>

                <button className="btn-primary w-full py-3 text-sm">
                  تطبيق الفلاتر
                </button>
              </div>
            </div>
          )}

          {/* Products Grid */}
          <div className="flex-1">
            {/* Results Count */}
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-500">
                عرض <span className="font-bold text-gray-800">{products.length}</span>{" "}
                منتج
              </p>
            </div>

            <div
              className={`grid gap-5 ${
                viewMode === "grid"
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                  : "grid-cols-1"
              }`}
            >
              {products.map((product, i) => (
                <div
                  key={product.id}
                  className="animate-fadeIn"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 mt-12">
              <button className="w-10 h-10 rounded-xl border-2 border-gray-200 text-gray-500 flex items-center justify-center hover:border-[#2FBF3A] hover:text-[#2FBF3A] transition-all">
                ›
              </button>
              {[1, 2, 3, 4, 5].map((page) => (
                <button
                  key={page}
                  className={`w-10 h-10 rounded-xl text-sm font-semibold transition-all ${
                    page === 1
                      ? "bg-[#2FBF3A] text-white shadow-sm"
                      : "border-2 border-gray-200 text-gray-600 hover:border-[#2FBF3A] hover:text-[#2FBF3A]"
                  }`}
                >
                  {page}
                </button>
              ))}
              <button className="w-10 h-10 rounded-xl border-2 border-gray-200 text-gray-500 flex items-center justify-center hover:border-[#2FBF3A] hover:text-[#2FBF3A] transition-all">
                ‹
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
