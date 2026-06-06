import React from "react";

export const SproutIcon = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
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
    className={className}
  >
    <path d="M7 20h10" />
    <path d="M10 20c5.5-2.5 8-6.4 8-11.7M18 9.5a5.5 5.5 0 0 0-8-5.3" />
    <path d="M12 20c-5.5-2.5-8-6.4-8-11.7M6 9.5a5.5 5.5 0 0 1 8-5.3" />
  </svg>
);

export const FruitIcon = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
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
    className={className}
  >
    <path d="M12 22a8 8 0 1 0 0-16 8 8 0 0 0 0 16z" />
    <path d="M12 6V2" />
    <path d="M16 2c-2 1-3.5 3-4 4" />
  </svg>
);

export const MeatIcon = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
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
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    <path d="M2 12h20" />
  </svg>
);

export const DairyIcon = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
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
    className={className}
  >
    <path d="M6 18h12M6 22h12M10 2h4M9 6h6M8 6v12M16 6v12M9 22V6M15 22V6" />
  </svg>
);

export const FishIcon = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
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
    className={className}
  >
    <path d="M2 16s9-15 20-4C11 23 2 16 2 16z" />
    <path d="M22 12c-4.5-3-9-3-13.5 0" />
    <circle cx="18" cy="10" r="1" />
  </svg>
);

export const GrainsIcon = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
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
    className={className}
  >
    <path d="M2 22l10-10M12 12l5-5M12 12l-5 5M8 14c0-2.2 1.8-4 4-4s4 1.8 4 4" />
    <circle cx="12" cy="8" r="1" />
    <circle cx="16" cy="4" r="1" />
    <circle cx="8" cy="12" r="1" />
  </svg>
);

export const OilsIcon = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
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
    className={className}
  >
    <path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-11-7-11S5 10.7 5 15a7 7 0 0 0 7 7z" />
  </svg>
);

export const SpicesIcon = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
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
    className={className}
  >
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 1.5 2 2.5 3.5 3a5.05 5.05 0 0 1 2.5 3.5c.5 2.5-1.5 5-4 5a4.92 4.92 0 0 1-4-2z" />
  </svg>
);

export function getCategoryIcon(iconName: string, size = 24, className = "") {
  switch (iconName) {
    case "vegetables":
      return <SproutIcon size={size} className={className} />;
    case "fruits":
      return <FruitIcon size={size} className={className} />;
    case "meat":
      return <MeatIcon size={size} className={className} />;
    case "dairy":
      return <DairyIcon size={size} className={className} />;
    case "fish":
      return <FishIcon size={size} className={className} />;
    case "grains":
      return <GrainsIcon size={size} className={className} />;
    case "oils":
      return <OilsIcon size={size} className={className} />;
    case "spices":
      return <SpicesIcon size={size} className={className} />;
    default:
      return <SproutIcon size={size} className={className} />;
  }
}
