import React from "react";

export function BackgroundGlow() {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
      {/* Primary Radial Glow - Electric Blue */}
      <div
        className="absolute top-[-10%] left-[20%] w-[650px] h-[650px] rounded-full opacity-20 blur-[130px] animate-pulse-glow"
        style={{
          background: "radial-gradient(circle, #3b82f6 0%, transparent 70%)",
        }}
      />

      {/* Secondary Radial Glow - Deep Violet */}
      <div
        className="absolute top-[35%] right-[-10%] w-[600px] h-[600px] rounded-full opacity-25 blur-[140px]"
        style={{
          background: "radial-gradient(circle, #8b5cf6 0%, transparent 70%)",
        }}
      />

      {/* Tertiary Radial Glow - Cyan */}
      <div
        className="absolute bottom-[10%] left-[-5%] w-[550px] h-[550px] rounded-full opacity-15 blur-[120px]"
        style={{
          background: "radial-gradient(circle, #06b6d4 0%, transparent 70%)",
        }}
      />

      {/* Atmospheric Grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.25]" />

      {/* Subtle vignette gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#05070d]/60 to-[#05070d]" />
    </div>
  );
}

