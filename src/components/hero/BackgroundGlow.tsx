import React from "react";

export function BackgroundGlow() {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
      {/* Primary Radial Glow - Electric Blue with subtle pulse */}
      <div
        className="absolute top-[-12%] left-[18%] w-[700px] h-[700px] rounded-full opacity-25 blur-[140px] animate-pulse-glow"
        style={{
          background: "radial-gradient(circle, rgba(59, 130, 246, 0.9) 0%, transparent 70%)",
        }}
      />

      {/* Secondary Radial Glow - Deep Violet Accent */}
      <div
        className="absolute top-[32%] right-[-12%] w-[650px] h-[650px] rounded-full opacity-20 blur-[150px]"
        style={{
          background: "radial-gradient(circle, rgba(139, 92, 246, 0.8) 0%, transparent 70%)",
        }}
      />

      {/* Tertiary Radial Glow - Cyan Spotlight */}
      <div
        className="absolute bottom-[8%] left-[-8%] w-[600px] h-[600px] rounded-full opacity-18 blur-[130px]"
        style={{
          background: "radial-gradient(circle, rgba(6, 182, 212, 0.75) 0%, transparent 70%)",
        }}
      />

      {/* Subtle Central Center Glow */}
      <div
        className="absolute top-[60%] right-[30%] w-[450px] h-[450px] rounded-full opacity-10 blur-[120px]"
        style={{
          background: "radial-gradient(circle, rgba(99, 102, 241, 0.6) 0%, transparent 70%)",
        }}
      />

      {/* Atmospheric High-Precision Grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.28]" />

      {/* Vignette Gradient for high contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#05070d]/30 via-transparent to-[#05070d]" />
    </div>
  );
}
