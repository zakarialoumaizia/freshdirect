import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

interface IconProps {
  size?: number;
}

const Facebook = ({ size = 24 }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Twitter = ({ size = 24 }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const Instagram = ({ size = 24 }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Youtube = ({ size = 24 }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
    <polygon points="10 15 15 12 10 9" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-[#1F2937] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <Image
              src="/logo.png"
              alt="FreshDirect"
              width={180}
              height={50}
              className="h-12 w-auto brightness-0 invert"
            />
            <p className="text-gray-400 text-sm leading-7">
              منصة FreshDirect هي السوق الإلكتروني الرائد لربط الموردين
              بالمشترين. نوفر منتجات طازجة بجودة عالية وأسعار تنافسية مع
              خدمة توصيل سريعة وموثوقة.
            </p>
            <div className="flex items-center gap-3">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-[#2FBF3A] transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">روابط سريعة</h3>
            <ul className="space-y-3">
              {[
                { href: "/marketplace", label: "السوق الإلكتروني" },
                { href: "/register", label: "كن مورداً" },
                { href: "/register", label: "إنشاء حساب" },
                { href: "#", label: "من نحن" },
                { href: "#", label: "سياسة الخصوصية" },
                { href: "#", label: "الشروط والأحكام" },
              ].map((link, i) => (
                <li key={i}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-[#2FBF3A] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-bold mb-6">الفئات</h3>
            <ul className="space-y-3">
              {[
                "خضروات طازجة",
                "فواكه موسمية",
                "لحوم ودواجن",
                "ألبان وأجبان",
                "أسماك بحرية",
                "حبوب وبقوليات",
                "زيوت طبيعية",
                "توابل وأعشاب",
              ].map((cat, i) => (
                <li key={i}>
                  <Link
                    href="/marketplace"
                    className="text-gray-400 hover:text-[#2FBF3A] transition-colors text-sm"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6">تواصل معنا</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin
                  size={20}
                  className="text-[#2FBF3A] mt-0.5 shrink-0"
                />
                <span className="text-gray-400 text-sm">
                  الجزائر العاصمة، حي الأعمال
                  <br />
                  شارع ديدوش مراد، رقم 42
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-[#2FBF3A] shrink-0" />
                <span className="text-gray-400 text-sm" dir="ltr">
                  +213 555 123 456
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-[#2FBF3A] shrink-0" />
                <span className="text-gray-400 text-sm">
                  info@freshdirect.dz
                </span>
              </li>
            </ul>

            {/* Newsletter */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold mb-3">النشرة الإخبارية</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="بريدك الإلكتروني"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-white/10 border border-white/10 text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-[#2FBF3A] transition-all"
                />
                <button className="px-4 py-2.5 rounded-xl bg-[#2FBF3A] text-white text-sm font-semibold hover:bg-[#159A2B] transition-colors">
                  اشترك
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              © 2024 FreshDirect. جميع الحقوق محفوظة.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="#"
                className="text-gray-500 hover:text-gray-300 text-sm transition-colors"
              >
                سياسة الخصوصية
              </Link>
              <Link
                href="#"
                className="text-gray-500 hover:text-gray-300 text-sm transition-colors"
              >
                الشروط والأحكام
              </Link>
              <Link
                href="#"
                className="text-gray-500 hover:text-gray-300 text-sm transition-colors"
              >
                الدعم الفني
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
