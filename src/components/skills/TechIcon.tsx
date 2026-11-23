import React from "react";

interface TechIconProps {
  name: string;
  className?: string;
}

export function TechIcon({ name, className = "w-5 h-5" }: TechIconProps) {
  const normalized = name.toLowerCase().replace(/[^a-z0-9]/g, "");

  switch (normalized) {
    case "c":
      return (
        <svg viewBox="0 0 128 128" className={className} fill="currentColor">
          <path fill="#659AD2" d="M115.4 30.7L67.1 2.9c-.8-.5-1.9-.7-3.1-.7-1.2 0-2.3.3-3.1.7l-48.3 28c-1.6 1-2.6 2.8-2.6 4.8v55.7c0 1.9 1 3.7 2.6 4.8l48.3 27.9c.8.5 1.9.7 3.1.7 1.2 0 2.3-.3 3.1-.7l48.3-27.9c1.6-1 2.6-2.8 2.6-4.8V35.5c0-2-1-3.8-2.6-4.8zM64 15.3l37.8 21.9L64 59 26.2 37.2 64 15.3zm-42 71.9V45.8l37 21.4v41.6L22 87.2zm79 0l-37 21.4V67.2l37-21.4v41.4z" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 128 128" className={className}>
          <path fill="#3776AB" d="M63.2 4.1c-15.3 0-24.8 6.7-24.8 19.8v14.5h25.4v3.6H25.3C11.3 42 0 53.6 0 71.5c0 17.6 11.5 28.3 25.3 28.3h8.3v-12.7c0-14.8 12.5-27.8 27.3-27.8h25.4c1.9 0 3.6-1.6 3.6-3.6V23.9c0-13.1-11.8-19.8-26.7-19.8zm-10.7 7.7a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4z" />
          <path fill="#FFD43B" d="M64.8 123.9c15.3 0 24.8-6.7 24.8-19.8V89.6H64.2V86h38.5c14 0 25.3-11.6 25.3-29.5 0-17.6-11.5-28.3-25.3-28.3h-8.3v12.7c0 14.8-12.5 27.8-27.3 27.8H43c-1.9 0-3.6 1.6-3.6 3.6v31.8c0 13.1 11.8 19.8 26.7 19.8zm10.7-7.7a4.2 4.2 0 1 1 0-8.4 4.2 4.2 0 0 1 0 8.4z" />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 128 128" className={className}>
          <path fill="#F7DF1E" d="M0 0h128v128H0z" />
          <path fill="#000" d="M67.3 99.4c0 7.8 4.6 12.8 12 12.8 5 0 8.5-2.5 10.3-6.6l12.4 7.2c-4.4 8.7-13.1 13.7-23.2 13.7-16.1 0-25.7-9.7-25.7-26.3 0-16.1 9.7-26.4 25.4-26.4 17.5 0 24.5 13.6 22.4 25.6H67.3zm4.5-9.3h22.6c-.6-5.8-3.7-10.1-9.9-10.1-6.1 0-10.6 4-12.7 10.1zm-39.7 9.8c0 9.8 6.4 16.3 16 16.3 6.4 0 11.2-2.3 14.3-6.3l-10.6-6.6c-1.3 1.9-3.8 3.3-6.8 3.3-4.1 0-6.7-2.3-6.7-6.7v-26h24.8V64H41.6v-17H26.8v17H14.1v9.8h12.7v25.7z" />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 128 128" className={className}>
          <path fill="#3178C6" d="M0 0h128v128H0z" />
          <path fill="#FFF" d="M37.8 71.9h14.7v44.8h17.9V71.9H85V57.3H37.8v14.6zm51.4 25.2c4.4 2.6 9.6 4.2 15.1 4.2 6.5 0 9.9-2.6 9.9-6.4 0-4-3.4-5.8-11.8-9-12.3-4.7-18.7-11-18.7-21.7 0-12.3 9.7-21.3 24.6-21.3 6.9 0 13.4 1.8 18.7 5l-5.6 12.4c-4.2-2.4-8.8-3.7-13.4-3.7-5.3 0-8.3 2.6-8.3 5.7 0 3.7 3.3 5.3 11.9 8.6 13.2 5.1 18.6 11.7 18.6 22.1 0 13.3-10.2 22.4-26.6 22.4-8.2 0-16.1-2.4-22.3-6.6l5.7-13.2z" />
        </svg>
      );
    case "react":
    case "reactjs":
      return (
        <svg viewBox="-11.5 -10.23174 23 20.46348" className={className} fill="#61DAFB">
          <circle cx="0" cy="0" r="2.05" />
          <g stroke="#61DAFB" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 180 180" className={className} fill="none">
          <mask id="next-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="180" style={{ maskType: "alpha" }}>
            <circle cx="90" cy="90" r="90" fill="black" />
          </mask>
          <g mask="url(#next-mask)">
            <circle cx="90" cy="90" r="90" fill="black" stroke="#333" strokeWidth="6" />
            <path d="M149.5 174L63.5 63.6H46.5V126.4H58.6V79.2L138.8 182.2C142.6 179.8 146.2 177 149.5 174Z" fill="url(#next-paint0)" />
            <rect x="122.5" y="63.6" width="12" height="62.8" fill="url(#next-paint1)" />
          </g>
          <defs>
            <linearGradient id="next-paint0" x1="109" y1="116.5" x2="144.5" y2="160.5" gradientUnits="userSpaceOnUse">
              <stop stopColor="white" />
              <stop offset="1" stopColor="white" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="next-paint1" x1="128.5" y1="63.6" x2="128.5" y2="108.5" gradientUnits="userSpaceOnUse">
              <stop stopColor="white" />
              <stop offset="1" stopColor="white" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      );
    case "mongodb":
    case "mongodbatlas":
    case "mongoose":
      return (
        <svg viewBox="0 0 128 128" className={className}>
          <path fill="#47A248" d="M63.7 1.5c-1.8 1.8-19.1 27.2-19.1 58.7 0 25.5 14.5 45.4 18.2 49.9 1 1.2 2 1.3 2.9 0 3.7-4.5 18.2-24.4 18.2-49.9 0-31.5-18.4-56.9-20.2-58.7z" />
          <path fill="#499D4A" d="M63.7 1.5v110.1c1.2-.4 1.8-.9 2.5-1.7 3.7-4.5 18.2-24.4 18.2-49.9 0-31.5-18.4-56.9-20.2-58.7-.2.1-.4.2-.5.2z" />
        </svg>
      );
    case "flask":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 2v7.31a2 2 0 0 1-.37 1.17l-5.26 7.89A2 2 0 0 0 6 21h12a2 2 0 0 0 1.63-2.63l-5.26-7.89A2 2 0 0 1 14 9.31V2" />
          <path d="M8.5 2h7" />
          <path d="M14 9.3a6.5 6.5 0 1 1-4 0" />
        </svg>
      );
    case "sqlite":
    case "sqlalchemy":
      return (
        <svg viewBox="0 0 128 128" className={className}>
          <path fill="#003B57" d="M121.7 34.6c0-10.4-19.8-18.9-57.7-18.9S6.3 24.2 6.3 34.6v58.8c0 10.4 19.8 18.9 57.7 18.9s57.7-8.5 57.7-18.9V34.6z" />
          <ellipse cx="64" cy="34.6" rx="57.7" ry="18.9" fill="#007ACC" />
        </svg>
      );
    case "git":
    case "github":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
      );
    case "google":
    case "googleortools":
    case "ortools":
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
          <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z" />
          <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.04 0 12s.45 3.82 1.25 5.42l4.03-3.15z" />
          <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z" />
        </svg>
      );
    case "capacitor":
      return (
        <svg viewBox="0 0 512 512" className={className} fill="#119EFF">
          <path d="M433.9 196.2L262.1 24.4c-3.6-3.6-9.4-3.6-13 0L77.3 196.2c-3.6 3.6-3.6 9.4 0 13l171.8 171.8c3.6 3.6 9.4 3.6 13 0l171.8-171.8c3.6-3.6 3.6-9.4 0-13zm-178.3 98.8L129.8 169.2l125.8-125.8 125.8 125.8-125.8 125.8z" />
        </svg>
      );
    case "vercel":
      return (
        <svg viewBox="0 0 1155 1000" className={className} fill="#FFF">
          <path d="m577.3 0 577.4 1000H0z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
  }
}

