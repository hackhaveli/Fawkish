'use client';

import React, { memo } from 'react';

interface AppLogoProps {
  size?: number;
  className?: string;
  onClick?: () => void;
}

const AppLogo = memo(function AppLogo({
  size = 36,
  className = '',
  onClick,
}: AppLogoProps) {
  return (
    <div
      onClick={onClick}
      className={`flex items-center justify-center bg-foreground text-primary-foreground font-serif font-bold shadow-sm ${
        onClick ? 'cursor-pointer hover:opacity-90 transition-opacity' : ''
      } ${className}`}
      style={{ width: size, height: size, fontSize: Math.floor(size * 0.52) }}
    >
      F
    </div>
  );
});

export default AppLogo;
