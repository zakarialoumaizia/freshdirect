"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  ShoppingCart,
  Bell,
  User,
  Menu,
  X,
  Heart,
  MessageSquare,
  ChevronDown,
} from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const navLinks = [
    { href: "/", label: "الرئيسية" },
    { href: "/marketplace", label: "السوق" },
    { href: "/supplier-dashboard", label: "لوحة المورد" },
    { href: "/buyer-dashboard", label: "لوحة المشتري" },
    { href: "/delivery", label: "التوصيل" },
  ];

  return (
    <nav className="sticky top-0 z-50 glass border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image
              src="/logo.png"
              alt="FreshDirect"
              width={160}
              height={45}
              className="h-10 w-auto"
              priority
            />
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden lg:flex flex-1 max-w-xl mx-8">
            <div
              className={`relative w-full transition-all duration-300 ${
                isSearchFocused ? "scale-[1.02]" : ""
              }`}
            >
              <input
                type="text"
                placeholder="ابحث عن منتجات، موردين..."
                className="input-field pr-12 pl-4 py-3 text-sm"
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
              />
              <Search
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
            </div>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-[#2FBF3A] hover:bg-green-50 transition-all duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Action Icons */}
          <div className="hidden lg:flex items-center gap-2 mr-4">
            <Link
              href="/favorites"
              className="relative p-2.5 rounded-xl hover:bg-gray-100 transition-all duration-200 group"
            >
              <Heart
                size={22}
                className="text-gray-500 group-hover:text-[#EF4444] transition-colors"
              />
            </Link>
            <Link
              href="/messages"
              className="relative p-2.5 rounded-xl hover:bg-gray-100 transition-all duration-200 group"
            >
              <MessageSquare
                size={22}
                className="text-gray-500 group-hover:text-[#2FBF3A] transition-colors"
              />
              <span className="absolute -top-0.5 -left-0.5 w-5 h-5 bg-[#EF4444] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                3
              </span>
            </Link>
            <Link
              href="/notifications"
              className="relative p-2.5 rounded-xl hover:bg-gray-100 transition-all duration-200 group"
            >
              <Bell
                size={22}
                className="text-gray-500 group-hover:text-[#FF7A00] transition-colors"
              />
              <span className="absolute -top-0.5 -left-0.5 w-5 h-5 bg-[#FF7A00] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                5
              </span>
            </Link>
            <Link
              href="/cart"
              className="relative p-2.5 rounded-xl hover:bg-gray-100 transition-all duration-200 group"
            >
              <ShoppingCart
                size={22}
                className="text-gray-500 group-hover:text-[#2FBF3A] transition-colors"
              />
              <span className="absolute -top-0.5 -left-0.5 w-5 h-5 bg-[#2FBF3A] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                4
              </span>
            </Link>
            <div className="w-px h-8 bg-gray-200 mx-2" />
            <Link
              href="/login"
              className="btn-primary text-sm py-2.5 px-5"
            >
              <User size={18} />
              تسجيل الدخول
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <Link href="/cart" className="relative p-2">
              <ShoppingCart size={22} className="text-gray-600" />
              <span className="absolute -top-0.5 -left-0.5 w-5 h-5 bg-[#2FBF3A] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                4
              </span>
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-xl hover:bg-gray-100 transition-all"
            >
              {isMenuOpen ? (
                <X size={24} className="text-gray-700" />
              ) : (
                <Menu size={24} className="text-gray-700" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 animate-slideInRight">
          <div className="px-4 py-4">
            {/* Mobile Search */}
            <div className="relative mb-4">
              <input
                type="text"
                placeholder="ابحث عن منتجات..."
                className="input-field pr-12 py-3 text-sm"
              />
              <Search
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
            </div>
            {/* Mobile Links */}
            <div className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block px-4 py-3 rounded-xl text-gray-700 font-medium hover:bg-green-50 hover:text-[#2FBF3A] transition-all"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="border-t border-gray-100 my-2 pt-2">
                <Link
                  href="/favorites"
                  className="block px-4 py-3 rounded-xl text-gray-700 font-medium hover:bg-green-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  المفضلة
                </Link>
                <Link
                  href="/notifications"
                  className="block px-4 py-3 rounded-xl text-gray-700 font-medium hover:bg-green-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  الإشعارات
                </Link>
                <Link
                  href="/messages"
                  className="block px-4 py-3 rounded-xl text-gray-700 font-medium hover:bg-green-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  الرسائل
                </Link>
                <Link
                  href="/profile"
                  className="block px-4 py-3 rounded-xl text-gray-700 font-medium hover:bg-green-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  الملف الشخصي
                </Link>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <Link
                href="/login"
                className="btn-primary w-full text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                تسجيل الدخول
              </Link>
              <Link
                href="/register"
                className="btn-secondary w-full text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                إنشاء حساب
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
