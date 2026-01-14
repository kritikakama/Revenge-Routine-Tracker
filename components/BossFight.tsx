"use client";
import { Ghost } from "lucide-react";

// 1. Define the shape of the component's props
interface BossFightProps {
  weeklyProgress: number;
}

// 2. Apply the interface to the component parameters
export default function BossFight({ weeklyProgress }: BossFightProps) {
  // Ensure HP doesn't go below 0
  const bossHp = Math.max(100 - weeklyProgress, 0);

  return (
    <div className="bg-black text-white p-4 border-4 border-white shadow-pixel">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <Ghost className="text-red-500 animate-bounce" size={20} />
          <span className="font-mono text-[10px] uppercase tracking-tighter">
            Weekly Boss
          </span>
        </div>
        <span className="font-mono text-[10px] text-red-500">
          {Math.round(bossHp)} HP
        </span>
      </div>

      {/* HP Bar Container */}
      <div className="w-full h-4 bg-gray-800 border-2 border-white relative overflow-hidden">
        {/* The Actual HP Bar */}
        <div
          className="h-full bg-red-600 transition-all duration-1000 ease-out"
          style={{ width: `${bossHp}%` }}
        />

        {/* Optional: Add a "cracked" overlay effect for low HP */}
        {bossHp < 30 && (
          <div className="absolute inset-0 bg-white/10 animate-pulse pointer-events-none" />
        )}
      </div>

      <p className="text-[8px] mt-3 font-mono leading-tight opacity-70 uppercase italic">
        {bossHp === 0
          ? "BOSS DEFEATED! YOU ARE A LEGEND!"
          : "MISSION: FINISH 40 TASKS THIS WEEK TO BANISH THE SLOTH GHOST!"}
      </p>
    </div>
  );
}
