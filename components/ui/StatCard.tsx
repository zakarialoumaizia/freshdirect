import { LucideIcon } from "lucide-react";
import { formatNumber } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "up" | "down";
  icon: LucideIcon;
  color: string;
}

export default function StatCard({
  title,
  value,
  change,
  changeType = "up",
  icon: Icon,
  color,
}: StatCardProps) {
  const colorMap: Record<string, { bg: string; text: string; iconBg: string }> = {
    green: { bg: "bg-green-50", text: "text-[#2FBF3A]", iconBg: "bg-green-100" },
    orange: { bg: "bg-orange-50", text: "text-[#FF7A00]", iconBg: "bg-orange-100" },
    blue: { bg: "bg-blue-50", text: "text-blue-600", iconBg: "bg-blue-100" },
    purple: { bg: "bg-purple-50", text: "text-purple-600", iconBg: "bg-purple-100" },
    red: { bg: "bg-red-50", text: "text-red-500", iconBg: "bg-red-100" },
  };

  const colors = colorMap[color] || colorMap.green;

  return (
    <div className="stat-card animate-fadeIn">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm text-gray-500 font-medium">{title}</p>
          <p className="text-2xl font-bold text-gray-800">
            {typeof value === "number" ? formatNumber(value) : value}
          </p>
          {change && (
            <div className="flex items-center gap-1">
              <span
                className={`text-xs font-semibold ${
                  changeType === "up" ? "text-green-500" : "text-red-500"
                }`}
              >
                {changeType === "up" ? "↑" : "↓"} {change}
              </span>
              <span className="text-xs text-gray-400">مقارنة بالشهر الماضي</span>
            </div>
          )}
        </div>
        <div className={`w-12 h-12 ${colors.iconBg} rounded-2xl flex items-center justify-center`}>
          <Icon size={22} className={colors.text} />
        </div>
      </div>
    </div>
  );
}
