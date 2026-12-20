import React, { useState, useEffect } from 'react';

interface LogoProps {
  variant?: 'full' | 'icon' | 'light' | 'vertical';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  logoUrl?: string;
}

/**
 * AB YAPI Official Transparent Brand Logo
 * - Transparent vector emblem (3 architectural towers) + crisp brand typography
 * - Never wrapped in a white box; adapts cleanly to dark (#1A1C1E) and light (#F7F5F0) surfaces
 */
export const Logo: React.FC<LogoProps> = ({
  variant = 'full',
  className = '',
  size = 'md',
  logoUrl,
}) => {
  const [imageError, setImageError] = useState(false);

  // Ignore legacy white-background raster paths so the transparent vector logo is always used
  const legacyRasterPaths = ['/logo.png', '/logo-light.png', '/logo-horizontal.png', '/logo-horizontal-light.png', '/logo-horizontal-light.svg'];
  const hasCustomUploadedLogo = Boolean(
    logoUrl && !legacyRasterPaths.includes(logoUrl.trim())
  );

  useEffect(() => {
    setImageError(false);
  }, [logoUrl]);

  const isLight = variant === 'light';

  const emblemSizes = {
    sm: 'h-9 sm:h-10',
    md: 'h-12 md:h-14',
    lg: 'h-14 md:h-16',
    xl: 'h-20 md:h-24',
  };

  const titleSizes = {
    sm: 'text-lg sm:text-xl',
    md: 'text-2xl md:text-3xl',
    lg: 'text-2xl md:text-3xl',
    xl: 'text-3xl md:text-4xl',
  };

  const sloganSizes = {
    sm: 'text-[8px] sm:text-[9px] tracking-[0.18em]',
    md: 'text-[10px] tracking-[0.2em]',
    lg: 'text-[10px] sm:text-[11px] tracking-[0.22em]',
    xl: 'text-xs tracking-[0.24em]',
  };

  if (hasCustomUploadedLogo && !imageError && logoUrl) {
    return (
      <div className={`inline-flex items-center select-none ${className}`}>
        <img
          src={logoUrl}
          alt="AB YAPI - Güvene Yükselen Yapılar"
          className={`${emblemSizes[size]} w-auto max-w-full object-contain shrink-0 bg-transparent`}
          draggable={false}
          onError={() => setImageError(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={`inline-flex ${variant === 'vertical' ? 'flex-col text-center' : 'flex-row'} items-center gap-2.5 sm:gap-3 select-none bg-transparent ${className}`}
    >
      {/* Transparent Vector 3-Tower Emblem */}
      <svg
        viewBox="0 0 196 206"
        className={`${emblemSizes[size]} w-auto shrink-0`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Left Tower: Brightened Steel Slate on dark surfaces, Deep Charcoal on light */}
        <polygon points="0,74 28,52 28,82" fill={isLight ? '#94A3B8' : '#374751'} />
        <polygon points="28,52 56,74 28,82" fill={isLight ? '#CBD5E1' : '#51646F'} />
        <polygon points="0,74 28,82 28,196 0,182" fill={isLight ? '#64748B' : '#222F37'} />
        <polygon points="28,82 56,74 56,182 28,196" fill={isLight ? '#94A3B8' : '#435560'} />

        {/* Center Tower: Petroleum Teal */}
        <polygon points="64,26 98,0 98,36" fill={isLight ? '#2DD4BF' : '#15727F'} />
        <polygon points="98,0 132,26 98,36" fill={isLight ? '#5EEAD4' : '#2DAABB'} />
        <polygon points="64,26 98,36 98,206 64,190" fill={isLight ? '#0F766E' : '#0F5A65'} />
        <polygon points="98,36 132,26 132,190 98,206" fill={isLight ? '#14B8A6' : '#2397A7'} />

        {/* Right Tower: Warm Architectural Amber Gold */}
        <polygon points="140,62 168,38 168,70" fill="#E7951F" />
        <polygon points="168,38 196,62 168,70" fill="#FFB83C" />
        <polygon points="140,62 168,70 168,196 140,182" fill="#D78416" />
        <polygon points="168,70 196,62 196,182 168,196" fill="#F4A52B" />
      </svg>

      {variant !== 'icon' && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-extrabold tracking-wide uppercase font-outfit leading-none ${titleSizes[size]} ${
              isLight ? 'text-white' : 'text-stone-950'
            }`}
          >
            AB YAPI
          </span>
          <span
            className={`font-bold uppercase leading-tight mt-0.5 ${sloganSizes[size]} ${
              isLight ? 'text-amber-400/95' : 'text-teal-800'
            }`}
          >
            GÜVENE YÜKSELEN YAPILAR
          </span>
        </div>
      )}
    </div>
  );
};
