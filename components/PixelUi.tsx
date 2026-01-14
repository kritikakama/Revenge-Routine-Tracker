"use client";
import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: "primary" | "secondary" | "outline" | "danger";
  className?: string;
}

export const PixelButton = ({
  children,
  onClick,
  variant = "primary",
  className = "",
}: ButtonProps) => {
  const themes = {
    primary: "bg-[#8B5CF6] text-white hover:bg-[#7C3AED]",
    secondary: "bg-[#EC4899] text-white hover:bg-[#DB2777]",
    outline: "bg-white text-black hover:bg-gray-100",
    danger: "bg-red-500 text-white hover:bg-red-600",
  };
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 border-4 border-black shadow-pixel active:shadow-none active:translate-x-0.5 active:translate-y-0.5 font-mono text-[10px] uppercase font-bold transition-all ${themes[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export const PixelCard = ({
  children,
  title,
  className = "",
}: {
  children: React.ReactNode;
  title?: string;
  className?: string;
}) => (
  <div
    className={`bg-white border-4 border-black shadow-pixel p-4 ${className}`}
  >
    {title && (
      <h2 className="font-mono text-xs font-black uppercase mb-4 border-b-4 border-black pb-2 italic">
        {title}
      </h2>
    )}
    {children}
  </div>
);
