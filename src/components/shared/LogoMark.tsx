'use client';

import React from 'react';

interface LogoMarkProps {
  src: string;
  alt: string;
  needsLightTreatment?: boolean;
  className?: string;
}

export default function LogoMark({
  src,
  alt,
  needsLightTreatment = false,
  className = 'h-6 w-6',
}: LogoMarkProps) {
  if (src.startsWith('badge:')) {
    const code = src.slice('badge:'.length).toUpperCase();
    return (
      <span
        aria-hidden="true"
        className={`${className} inline-flex items-center justify-center rounded-md border border-[#38BDF8]/40 bg-[#040814] font-mono text-[9px] font-bold leading-none tracking-tighter text-[#BAE6FD] select-none`}
      >
        {code.slice(0, 4)}
      </span>
    );
  }

  return (
    // Using native img for crisp local SVG rendering without next/image rasterization overhead
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      decoding="async"
      className={`${className} object-contain select-none ${
        needsLightTreatment ? 'brightness-0 invert' : ''
      }`}
    />
  );
}
