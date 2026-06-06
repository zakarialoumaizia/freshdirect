"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/ui/ProductCard";
import { products, suppliers } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import {
  Star,
  Heart,
  ShoppingCart,
  Truck,
  Shield,
  MessageSquare,
  MapPin,
  CheckCircle2,
  Minus,
  Plus,
  Share2,
  ArrowLeft,
  User,
} from "lucide-react";
import Link from "next/link";

export default function ProductDetailPage() {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  const product = products[0]; // Mock: using first product
  const relatedProducts = products.slice(1, 5);
  const supplierInfo = suppliers.find(s => s.id === product.supplierId);
  const supplierLogo = supplierInfo ? supplierInfo.logo : "مو";

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-[#2FBF3A]">الرئيسية</Link>
          <span>/</span>
          <Link href="/marketplace" className="hover:text-[#2FBF3A]">السوق</Link>
          <span>/</span>
          <span className="text-gray-800 font-medium">{product.name}</span>
        </div>

        {/* Product Content */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Image Gallery */}
          <div className="space-y-4 animate-fadeIn">
            <div className="card p-0 overflow-hidden">
              <div className="relative h-80 md:h-[450px] bg-gradient-to-br from-green-50 to-orange-50 overflow-hidden flex items-center justify-center">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-[140px]">🍅</span>
                )}
                {product.discount > 0 && (
                  <div className="absolute top-4 right-4 bg-[#EF4444] text-white text-sm font-bold px-4 py-2 rounded-xl shadow-lg">
                    خصم {product.discount}%
                  </div>
                )}
                <div className="absolute top-4 left-4 flex gap-2">
                  <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white transition-all shadow-sm">
                    <Heart size={18} className="text-gray-500" />
                  </button>
                  <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white transition-all shadow-sm">
                    <Share2 size={18} className="text-gray-500" />
                  </button>
                </div>
              </div>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`h-20 rounded-xl bg-gradient-to-br from-green-50 to-orange-50 overflow-hidden cursor-pointer border-2 transition-all ${
                    i === 1
                      ? "border-[#2FBF3A]"
                      : "border-transparent hover:border-gray-300"
                  }`}
                >
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-3xl">🍅</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6 animate-slideInLeft">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="badge badge-green">{product.category}</span>
                <span className="badge badge-blue">متوفر</span>
              </div>
              <h1 className="text-3xl font-black text-gray-900">
                {product.name}
              </h1>
              <p className="text-gray-500 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={
                      i < Math.floor(product.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }
                  />
                ))}
              </div>
              <span className="font-bold text-gray-800">{product.rating}</span>
              <span className="text-gray-400">({product.reviews} تقييم)</span>
            </div>

            {/* Price */}
            <div className="card bg-green-50/50 border-green-100">
              <div className="flex items-center gap-4">
                <span className="text-3xl font-black text-[#2FBF3A]">
                  {formatPrice(product.price)}
                </span>
                <span className="text-gray-400">/ {product.unit}</span>
                {product.discount > 0 && (
                  <span className="text-lg text-gray-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
            </div>

            {/* Quantity */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">
                الكمية ({product.unit})
              </label>
              <div className="flex items-center gap-3">
                <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-3 hover:bg-gray-50 transition-all"
                  >
                    <Minus size={18} className="text-gray-600" />
                  </button>
                  <span className="px-6 py-3 font-bold text-gray-800 border-x-2 border-gray-200 min-w-[60px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-3 hover:bg-gray-50 transition-all"
                  >
                    <Plus size={18} className="text-gray-600" />
                  </button>
                </div>
                <span className="text-sm text-gray-500">
                  المتوفر: {product.quantity} {product.unit}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button className="btn-primary flex-1 py-4 text-lg">
                <ShoppingCart size={22} />
                أضف إلى السلة
              </button>
              <button className="btn-orange py-4 px-6">
                <Truck size={22} />
                اطلب التوصيل
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Truck, text: "توصيل سريع" },
                { icon: Shield, text: "جودة مضمونة" },
                { icon: CheckCircle2, text: "منتج طازج" },
                { icon: MessageSquare, text: "دعم متواصل" },
              ].map((f, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 text-sm text-gray-600"
                >
                  <f.icon size={16} className="text-[#2FBF3A]" />
                  {f.text}
                </div>
              ))}
            </div>

            {/* Supplier Info */}
            <div className="card">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-sm font-bold text-[#2FBF3A]">
                    {supplierLogo}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-gray-800">
                        {product.supplier}
                      </h4>
                      <CheckCircle2
                        size={16}
                        className="text-[#2FBF3A] fill-[#2FBF3A] stroke-white"
                      />
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <MapPin size={14} />
                      {product.city}
                    </div>
                  </div>
                </div>
                <Link
                  href={`/supplier?id=${product.supplierId}`}
                  className="btn-secondary text-sm py-2 px-4"
                >
                  زيارة المتجر
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="card mb-8">
          <div className="flex border-b border-gray-100 mb-6 overflow-x-auto">
            {[
              { id: "description", label: "الوصف" },
              { id: "reviews", label: `التقييمات (${product.reviews})` },
              { id: "supplier", label: "معلومات المورد" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 text-sm font-semibold border-b-2 transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? "text-[#2FBF3A] border-[#2FBF3A]"
                    : "text-gray-500 border-transparent hover:text-gray-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === "description" && (
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>{product.description}</p>
              <p>
                منتج طازج 100% يتم قطفه يومياً من المزارع مباشرة. نضمن لكم
                أعلى جودة وأفضل الأسعار مع خدمة توصيل سريعة وموثوقة.
              </p>
              <ul className="space-y-2 list-disc list-inside">
                <li>منتج عضوي خالٍ من المواد الكيميائية</li>
                <li>يتم قطفه وتوصيله في نفس اليوم</li>
                <li>مناسب للطبخ والسلطات</li>
                <li>تخزين في درجة حرارة مناسبة</li>
              </ul>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="space-y-6">
              {[
                {
                  name: "سمير بن عمر",
                  rating: 5,
                  date: "منذ 3 أيام",
                  text: "جودة ممتازة والمنتج طازج جداً. سأطلب مرة أخرى بالتأكيد.",
                },
                {
                  name: "خالد محمدي",
                  rating: 4,
                  date: "منذ أسبوع",
                  text: "منتج جيد جداً والتوصيل كان سريع. الحجم ممتاز.",
                },
                {
                  name: "فاطمة بوعلي",
                  rating: 5,
                  date: "منذ أسبوعين",
                  text: "أفضل طماطم جربتها! طازجة ونكهتها ممتازة.",
                },
              ].map((review, i) => (
                <div key={i} className="border-b border-gray-50 pb-6 last:border-0">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-[#2FBF3A]">
                        <User size={18} />
                      </div>
                      <div>
                        <p className="font-bold text-gray-800 text-sm">
                          {review.name}
                        </p>
                        <p className="text-xs text-gray-400">{review.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {[...Array(review.rating)].map((_, j) => (
                        <Star
                          key={j}
                          size={14}
                          className="fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">{review.text}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === "supplier" && (
            <div className="space-y-4 text-gray-600">
              <p>
                <strong>المورد:</strong> {product.supplier}
              </p>
              <p>
                <strong>المدينة:</strong> {product.city}
              </p>
              <p>
                <strong>التقييم:</strong> {product.rating}/5 ({product.reviews}{" "}
                تقييم)
              </p>
              <p>
                <strong>الوصف:</strong> مزارع متخصصة في الخضروات العضوية
                الطازجة منذ أكثر من 15 سنة. نلتزم بأعلى معايير الجودة.
              </p>
            </div>
          )}
        </div>

        {/* Related Products */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-black text-gray-900">
              منتجات <span className="gradient-text">مشابهة</span>
            </h2>
            <Link
              href="/marketplace"
              className="flex items-center gap-2 text-[#2FBF3A] font-semibold text-sm"
            >
              عرض المزيد
              <ArrowLeft size={16} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
