"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { notifications } from "@/lib/mock-data";
import { Bell, CheckCheck, Trash2, Settings, Package, MessageSquare, Tag, CheckCircle2 } from "lucide-react";

function getNotificationIcon(type: string) {
  switch (type) {
    case "order":
      return <Package size={20} className="text-[#2FBF3A]" />;
    case "message":
      return <MessageSquare size={20} className="text-blue-500" />;
    case "offer":
      return <Tag size={20} className="text-orange-500" />;
    case "system":
      return <Settings size={20} className="text-purple-500" />;
    default:
      return <Bell size={20} className="text-gray-500" />;
  }
}

export default function NotificationsPage() {
  const [activeTab, setActiveTab] = useState("all");
  const tabs = [
    { id: "all", label: "الكل" },
    { id: "order", label: "الطلبات" },
    { id: "message", label: "الرسائل" },
    { id: "offer", label: "العروض" },
    { id: "system", label: "النظام" },
  ];

  const filteredNotifications = activeTab === "all"
    ? notifications
    : notifications.filter((n) => n.type === activeTab);

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-gray-900 mb-1"><span className="gradient-text">الإشعارات</span></h1>
            <p className="text-gray-500">{notifications.filter((n) => !n.read).length} إشعارات غير مقروءة</p>
          </div>
          <div className="flex gap-2">
            <button className="p-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 transition-all" title="تحديد الكل كمقروء">
              <CheckCheck size={18} className="text-gray-500" />
            </button>
            <button className="p-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 transition-all" title="الإعدادات">
              <Settings size={18} className="text-gray-500" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-[#2FBF3A] text-white shadow-sm"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {filteredNotifications.map((notif, i) => (
            <div
              key={notif.id}
              className={`card flex items-start gap-4 cursor-pointer transition-all animate-fadeIn ${
                !notif.read ? "border-r-4 border-r-[#2FBF3A] bg-green-50/30" : ""
              }`}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0">
                {getNotificationIcon(notif.type)}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className={`font-bold text-sm ${!notif.read ? "text-gray-900" : "text-gray-700"}`}>
                    {notif.title}
                  </h4>
                  <span className="text-xs text-gray-400 shrink-0">{notif.time}</span>
                </div>
                <p className="text-sm text-gray-500 mt-1">{notif.message}</p>
              </div>
              {!notif.read && (
                <div className="w-2.5 h-2.5 bg-[#2FBF3A] rounded-full shrink-0 mt-2" />
              )}
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
