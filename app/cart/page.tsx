"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { cartItems } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import { Minus, Plus, Trash2, ShoppingCart, ArrowLeft, Truck, Tag } from "lucide-react";
import Link from "next/link";

export default function CartPage() {
  const [items, setItems] = useState(
    cartItems.map((item) => ({
      ...item,
      qty: item.quantity,
    }))
  );

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0
  );
  const deliveryFee = 500;
  const total = subtotal + deliveryFee;

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-black text-gray-900 mb-2">
          سلة <span className="gradient-text">التسوق</span>
        </h1>
        <p className="text-gray-500 mb-8">
          {items.length} منتجات في سلتك
        </p>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, idx) => (
              <div
                key={item.id}
                className="card flex flex-col sm:flex-row gap-4 animate-fadeIn"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* Product Image */}
                <div className="w-full sm:w-28 h-28 bg-gradient-to-br from-green-50 to-orange-50 rounded-xl overflow-hidden shrink-0">
                  {item.product.image ? (
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-300">
                      <ShoppingCart size={32} />
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-bold text-gray-800">
                          {item.product.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {item.product.supplier} • {item.product.city}
                        </p>
                      </div>
                      <button className="p-2 rounded-lg hover:bg-red-50 transition-all group">
                        <Trash2
                          size={18}
                          className="text-gray-400 group-hover:text-red-500"
                        />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    {/* Quantity */}
                    <div className="flex items-center border-2 border-gray-200 rounded-lg overflow-hidden">
                      <button
                        onClick={() => {
                          const newItems = [...items];
                          newItems[idx].qty = Math.max(1, newItems[idx].qty - 1);
                          setItems(newItems);
                        }}
                        className="px-3 py-2 hover:bg-gray-50"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="px-4 py-2 font-bold text-sm border-x border-gray-200">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => {
                          const newItems = [...items];
                          newItems[idx].qty += 1;
                          setItems(newItems);
                        }}
                        className="px-3 py-2 hover:bg-gray-50"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-left">
                      <p className="text-lg font-bold text-[#2FBF3A]">
                        {formatPrice(item.product.price * item.qty)}
                      </p>
                      <p className="text-xs text-gray-400">
                        {formatPrice(item.product.price)} / {item.product.unit}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card sticky top-24 space-y-6 animate-slideInLeft">
              <h3 className="text-lg font-bold text-gray-800">ملخص الطلب</h3>

              {/* Coupon */}
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    placeholder="كود الخصم"
                    className="input-field pr-10 text-sm py-2.5"
                  />
                  <Tag
                    size={16}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                </div>
                <button className="px-4 py-2.5 bg-gray-100 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-200 transition-all">
                  تطبيق
                </button>
              </div>

              {/* Totals */}
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>المجموع الفرعي</span>
                  <span className="font-semibold">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span className="flex items-center gap-1">
                    <Truck size={14} /> تكلفة التوصيل
                  </span>
                  <span className="font-semibold">{formatPrice(deliveryFee)}</span>
                </div>
                <div className="border-t border-gray-100 pt-3">
                  <div className="flex justify-between text-lg font-bold text-gray-800">
                    <span>الإجمالي</span>
                    <span className="text-[#2FBF3A]">{formatPrice(total)}</span>
                  </div>
                </div>
              </div>

              <Link href="/checkout" className="btn-primary w-full py-4 text-lg">
                متابعة الشراء
                <ArrowLeft size={20} />
              </Link>

              <Link
                href="/marketplace"
                className="block text-center text-sm text-[#2FBF3A] font-semibold hover:text-[#159A2B]"
              >
                مواصلة التسوق
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
