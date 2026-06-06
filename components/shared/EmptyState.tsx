import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface EmptyStateProps {
  icon: string;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}

export default function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  actionHref,
}: EmptyStateProps) {
  return (
    <div className="empty-state animate-fadeIn">
      <div className="text-7xl mb-6 animate-float">{icon}</div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-500 max-w-sm mb-6">{description}</p>
      {actionLabel && actionHref && (
        <Link href={actionHref} className="btn-primary py-3 px-8">
          {actionLabel}
          <ArrowLeft size={18} />
        </Link>
      )}
    </div>
  );
}
