"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import { conversations, chatMessages } from "@/lib/mock-data";
import { Send, Paperclip, Phone, MoreVertical, Search, ArrowRight, CheckCircle2 } from "lucide-react";

export default function MessagesPage() {
  const [selectedConv, setSelectedConv] = useState(0);
  const [message, setMessage] = useState("");

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="card p-0 overflow-hidden h-[calc(100vh-140px)] flex">
          {/* Conversations List */}
          <div className="w-full md:w-80 border-l border-gray-100 flex flex-col">
            <div className="p-4 border-b border-gray-100">
              <h2 className="font-bold text-gray-800 text-lg mb-3">الرسائل</h2>
              <div className="relative">
                <input type="text" placeholder="ابحث عن محادثة..." className="input-field pr-10 text-sm py-2.5" />
                <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {conversations.map((conv, i) => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedConv(i)}
                  className={`w-full text-right p-4 flex items-center gap-3 hover:bg-gray-50 transition-all border-b border-gray-50 ${
                    selectedConv === i ? "bg-green-50/50 border-r-2 border-r-[#2FBF3A]" : ""
                  }`}
                >
                  <div className="relative">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-sm font-bold text-[#2FBF3A]">
                      {conv.avatar}
                    </div>
                    {conv.online && (
                      <span className="absolute -bottom-0.5 -left-0.5 w-3.5 h-3.5 bg-[#2FBF3A] border-2 border-white rounded-full" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-sm text-gray-800 truncate">{conv.name}</h4>
                      <span className="text-[10px] text-gray-400 shrink-0">{conv.time}</span>
                    </div>
                    <p className="text-xs text-gray-500 truncate mt-0.5">{conv.lastMessage}</p>
                  </div>
                  {conv.unread > 0 && (
                    <span className="w-5 h-5 bg-[#2FBF3A] text-white text-[10px] font-bold rounded-full flex items-center justify-center shrink-0">
                      {conv.unread}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div className="hidden md:flex flex-1 flex-col">
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-xs font-bold text-[#2FBF3A]">
                  {conversations[selectedConv].avatar}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-gray-800 text-sm">{conversations[selectedConv].name}</h4>
                    <CheckCircle2 size={14} className="text-[#2FBF3A]" />
                  </div>
                  <p className="text-xs text-gray-400">
                    {conversations[selectedConv].online ? "متصل الآن" : "غير متصل"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-lg hover:bg-gray-100"><Phone size={18} className="text-gray-500" /></button>
                <button className="p-2 rounded-lg hover:bg-gray-100"><MoreVertical size={18} className="text-gray-500" /></button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50/50">
              {chatMessages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === "me" ? "justify-start" : "justify-end"}`}>
                  <div className={`max-w-[70%] p-3 rounded-2xl text-sm ${
                    msg.sender === "me"
                      ? "bg-[#2FBF3A] text-white rounded-br-sm"
                      : "bg-white text-gray-800 rounded-bl-sm shadow-sm"
                  }`}>
                    <p>{msg.text}</p>
                    <p className={`text-[10px] mt-1 ${msg.sender === "me" ? "text-green-200" : "text-gray-400"}`}>
                      {msg.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-100 bg-white">
              <div className="flex items-center gap-3">
                <button className="p-2.5 rounded-xl hover:bg-gray-100 transition-all">
                  <Paperclip size={20} className="text-gray-500" />
                </button>
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="اكتب رسالتك..."
                  className="flex-1 input-field py-3 text-sm"
                />
                <button className="w-11 h-11 bg-[#2FBF3A] text-white rounded-xl flex items-center justify-center hover:bg-[#159A2B] transition-all">
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
