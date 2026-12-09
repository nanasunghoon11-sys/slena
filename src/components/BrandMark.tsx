import React from 'react';

interface BrandMarkProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const CrescentMoonIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M21.8 23.2C16.2 23.2 11.7 18.7 11.7 13.1C11.7 9.6 13.5 6.5 16.2 4.7C10.4 5.2 5.9 10 5.9 16C5.9 22.3 11 27.4 17.3 27.4C21.5 27.4 25.1 25.1 27 21.7C25.4 22.7 23.7 23.2 21.8 23.2Z"
      fill="#D4AF37"
    />
    <path
      d="M23.5 7.5L24.3 9.7L26.5 10.5L24.3 11.3L23.5 13.5L22.7 11.3L20.5 10.5L22.7 9.7L23.5 7.5Z"
      fill="#D4AF37"
    />
  </svg>
);

export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'dark',
  showTagline = false,
  size = 'md',
}) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#6B0F1A]';
  const taglineColor = variant === 'light' ? 'text-[#F4E6E6]/85' : 'text-[#2B2B2B]/65';
  const titleSize =
    size === 'lg' ? 'text-3xl sm:text-4xl' : size === 'sm' ? 'text-lg' : 'text-xl sm:text-2xl';
  const iconSize = size === 'lg' ? 'w-8 h-8' : size === 'sm' ? 'w-5 h-5' : 'w-6 h-6';

  return (
    <div className="inline-flex flex-col">
      <div className="inline-flex items-center gap-2 whitespace-nowrap shrink-0">
        <CrescentMoonIcon className={`${iconSize} shrink-0`} />
        <span className={`font-serif font-semibold tracking-tight ${titleSize} ${textColor}`}>
          Selene Closet
        </span>
      </div>
      {showTagline && (
        <span className={`text-xs tracking-wide mt-1 ${taglineColor}`}>
          Give Pre-loved Treasures a Second Glow
        </span>
      )}
    </div>
  );
};
