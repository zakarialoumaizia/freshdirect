"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  User,
  ChevronLeft,
  Truck,
  MessageSquare,
  Heart,
} from "lucide-react";

interface SidebarProps {
  type: "supplier" | "buyer" | "delivery";
}

export default function DashboardSidebar({ type }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  const supplierLinks = [
    { href: "/supplier-dashboard", icon: LayoutDashboard, label: "لوحة التحكم" },
    { href: "/supplier-dashboard/products", icon: Package, label: "المنتجات" },
    { href: "/orders", icon: ShoppingCart, label: "الطلبات" },
    { href: "/supplier-dashboard/analytics", icon: BarChart3, label: "التحليلات" },
    { href: "/messages", icon: MessageSquare, label: "الرسائل" },
    { href: "/notifications", icon: Bell, label: "الإشعارات" },
    { href: "/profile", icon: Settings, label: "الإعدادات" },
  ];

  const buyerLinks = [
    { href: "/buyer-dashboard", icon: LayoutDashboard, label: "لوحة التحكم" },
    { href: "/marketplace", icon: Package, label: "السوق" },
    { href: "/orders", icon: ShoppingCart, label: "طلباتي" },
    { href: "/favorites", icon: Heart, label: "المفضلة" },
    { href: "/messages", icon: MessageSquare, label: "الرسائل" },
    { href: "/notifications", icon: Bell, label: "الإشعارات" },
    { href: "/profile", icon: Settings, label: "الإعدادات" },
  ];

  const deliveryLinks = [
    { href: "/delivery", icon: LayoutDashboard, label: "لوحة التحكم" },
    { href: "/orders", icon: Truck, label: "الطلبات النشطة" },
    { href: "/messages", icon: MessageSquare, label: "الرسائل" },
    { href: "/notifications", icon: Bell, label: "الإشعارات" },
    { href: "/profile", icon: Settings, label: "الإعدادات" },
  ];

  const links =
    type === "supplier"
      ? supplierLinks
      : type === "buyer"
      ? buyerLinks
      : deliveryLinks;

  const userInfo = {
    supplier: { name: "مزارع الواحة", role: "مورد معتمد", avatar: "مو" },
    buyer: { name: "أحمد بن علي", role: "مشتري", avatar: "أ" },
    delivery: { name: "مدير التوصيل", role: "إدارة التوصيل", avatar: "مت" },
  };

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="lg:hidden fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#2FBF3A] text-white rounded-2xl shadow-lg flex items-center justify-center hover:bg-[#159A2B] transition-all"
      >
        <Menu size={24} />
      </button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 right-0 h-full bg-white border-l border-gray-100 z-50 transition-all duration-300 flex flex-col
          ${isCollapsed ? "w-[80px]" : "w-[280px]"}
          ${isMobileOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center justify-between">
            {!isCollapsed && (
              <Image
                src="/logo.png"
                alt="FreshDirect"
                width={140}
                height={40}
                className="h-9 w-auto"
              />
            )}
            <button
              onClick={() => {
                if (isMobileOpen) setIsMobileOpen(false);
                else setIsCollapsed(!isCollapsed);
              }}
              className="p-2 rounded-xl hover:bg-gray-100 transition-all"
            >
              {isMobileOpen ? (
                <X size={20} className="text-gray-500" />
              ) : (
                <ChevronLeft
                  size={20}
                  className={`text-gray-500 transition-transform ${
                    isCollapsed ? "rotate-180" : ""
                  }`}
                />
              )}
            </button>
          </div>
        </div>

        {/* User Info */}
        <div className={`p-4 border-b border-gray-100 ${isCollapsed ? "text-center" : ""}`}>
          <div className={`flex items-center gap-3 ${isCollapsed ? "justify-center" : ""}`}>
            <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-sm font-bold text-[#2FBF3A]">
              {userInfo[type].avatar}
            </div>
            {!isCollapsed && (
              <div>
                <p className="font-bold text-sm text-gray-800">
                  {userInfo[type].name}
                </p>
                <p className="text-xs text-gray-500">{userInfo[type].role}</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`sidebar-link ${isActive ? "active" : ""} ${
                  isCollapsed ? "justify-center px-3" : ""
                }`}
                onClick={() => setIsMobileOpen(false)}
                title={isCollapsed ? link.label : undefined}
              >
                <link.icon size={20} />
                {!isCollapsed && <span className="text-sm">{link.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-gray-100">
          <Link
            href="/"
            className={`sidebar-link text-red-500 hover:bg-red-50 hover:text-red-600 ${
              isCollapsed ? "justify-center px-3" : ""
            }`}
          >
            <LogOut size={20} />
            {!isCollapsed && <span className="text-sm">تسجيل الخروج</span>}
          </Link>
        </div>
      </aside>
    </>
  );
}
