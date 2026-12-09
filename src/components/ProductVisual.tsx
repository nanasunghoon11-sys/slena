import React, { useState } from 'react';
import { SvgPlateType } from '../types';
import { CrescentMoonIcon } from './BrandMark';

interface ProductVisualProps {
  image?: string;
  svgPlate?: SvgPlateType;
  name: string;
  className?: string;
}

const LuxurySvgPlate: React.FC<{ plate: SvgPlateType }> = ({ plate }) => {
  if (plate === 'perfume') {
    return (
      <svg viewBox="0 0 400 300" className="w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="bgPerfume" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5EFEF" />
            <stop offset="100%" stopColor="#EADCDC" />
          </linearGradient>
          <linearGradient id="glassBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#F4E6E6" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#E6C9C9" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="perfumeLiquid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D6959A" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#9A3F4B" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id="goldCap" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#B88E22" />
            <stop offset="45%" stopColor="#EBD078" />
            <stop offset="100%" stopColor="#A67E18" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#bgPerfume)" />
        <ellipse cx="200" cy="252" rx="76" ry="12" fill="#6B0F1A" fillOpacity="0.12" />
        <rect x="108" y="238" width="184" height="22" rx="3" fill="#E8DED9" stroke="#D8CBC5" strokeWidth="1" />
        <rect x="150" y="108" width="100" height="130" rx="14" fill="url(#glassBody)" stroke="#CBB7B7" strokeWidth="1.5" />
        <rect x="156" y="128" width="88" height="104" rx="10" fill="url(#perfumeLiquid)" />
        <rect x="168" y="148" width="64" height="54" rx="3" fill="#FAF8F8" stroke="#D4AF37" strokeWidth="1" />
        <text x="200" y="170" textAnchor="middle" fill="#6B0F1A" fontSize="9" fontFamily="Georgia, serif" letterSpacing="1.5">MAISON</text>
        <text x="200" y="185" textAnchor="middle" fill="#2B2B2B" fontSize="8" fontFamily="sans-serif" letterSpacing="1">ROSE NOCTURNE</text>
        <rect x="184" y="88" width="32" height="20" fill="url(#goldCap)" />
        <rect x="176" y="54" width="48" height="34" rx="4" fill="url(#goldCap)" />
        <path d="M180 100 C166 105, 162 122, 168 134" stroke="#6B0F1A" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M220 100 C234 105, 238 122, 232 134" stroke="#6B0F1A" strokeWidth="4" fill="none" strokeLinecap="round" />
        <circle cx="200" cy="100" r="6" fill="#6B0F1A" />
        <path d="M160 118 L166 118 L166 226 L160 226 Z" fill="#FFFFFF" fillOpacity="0.35" />
      </svg>
    );
  }

  if (plate === 'velvet-dress') {
    return (
      <svg viewBox="0 0 400 300" className="w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="bgVelvet" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5F0EE" />
            <stop offset="100%" stopColor="#EBE2E0" />
          </linearGradient>
          <linearGradient id="velvetDressGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#800000" />
            <stop offset="50%" stopColor="#6B0F1A" />
            <stop offset="100%" stopColor="#4A0710" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#bgVelvet)" />
        <path d="M200 22 C200 16, 206 14, 208 18 C210 22, 204 26, 200 30" stroke="#B89334" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M200 30 L152 54 C148 56, 152 60, 158 58 L242 58 C248 60, 252 56, 248 54 Z" stroke="#B89334" strokeWidth="2.5" fill="none" />
        <path
          d="M174 56 L160 110 L175 130 L200 94 L225 130 L240 110 L226 56 L214 56 L200 92 L186 56 Z"
          fill="url(#velvetDressGrad)"
        />
        <path
          d="M175 130 C168 175, 146 226, 138 266 C168 272, 232 272, 262 266 C254 226, 232 175, 225 130 Z"
          fill="url(#velvetDressGrad)"
        />
        <path d="M175 130 L225 130 L222 138 L178 138 Z" fill="#46060D" />
        <path d="M200 138 C196 175, 186 225, 178 268" stroke="#9B323E" strokeWidth="1.5" strokeOpacity="0.65" fill="none" />
        <path d="M214 138 C220 180, 232 225, 242 266" stroke="#42050C" strokeWidth="2" strokeOpacity="0.6" fill="none" />
        <path d="M178 135 C166 154, 162 174, 165 190" stroke="#6B0F1A" strokeWidth="5" strokeLinecap="round" fill="none" />
      </svg>
    );
  }

  if (plate === 'cardigan') {
    return (
      <svg viewBox="0 0 400 300" className="w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="bgCardigan" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F6F2F0" />
            <stop offset="100%" stopColor="#ECE3E1" />
          </linearGradient>
          <linearGradient id="cashmereRose" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E4C1C3" />
            <stop offset="100%" stopColor="#C99A9D" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#bgCardigan)" />
        <path
          d="M158 58 L112 96 L84 188 L112 198 L138 118 L142 242 L258 242 L262 118 L288 198 L316 188 L288 96 L242 58 L220 52 L200 108 L180 52 Z"
          fill="url(#cashmereRose)"
          stroke="#B58589"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <line x1="200" y1="108" x2="200" y2="242" stroke="#AD7D81" strokeWidth="1.5" />
        <rect x="142" y="232" width="116" height="10" fill="#BA8B8F" fillOpacity="0.5" />
        <circle cx="200" cy="126" r="4" fill="#FAF8F8" stroke="#D4AF37" strokeWidth="0.9" />
        <circle cx="200" cy="152" r="4" fill="#FAF8F8" stroke="#D4AF37" strokeWidth="0.9" />
        <circle cx="200" cy="178" r="4" fill="#FAF8F8" stroke="#D4AF37" strokeWidth="0.9" />
        <circle cx="200" cy="204" r="4" fill="#FAF8F8" stroke="#D4AF37" strokeWidth="0.9" />
      </svg>
    );
  }

  // scarf
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="bgScarf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5F0EE" />
          <stop offset="100%" stopColor="#EADDDD" />
        </linearGradient>
        <linearGradient id="scarfMaroon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7C1421" />
          <stop offset="100%" stopColor="#560B14" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bgScarf)" />
      <g transform="translate(200 150) rotate(-14)">
        <rect x="-105" y="-82" width="210" height="164" rx="6" fill="#FAF5F0" stroke="#6B0F1A" strokeWidth="6" />
        <rect x="-92" y="-70" width="184" height="140" rx="2" fill="url(#scarfMaroon)" stroke="#D4AF37" strokeWidth="2" />
        <circle cx="0" cy="0" r="46" fill="none" stroke="#D4AF37" strokeWidth="1.5" strokeDasharray="4 4" />
        <path
          d="M12 -22 C-2 -22, -13 -11, -13 3 C-13 17, -2 28, 12 28 C18 28, 24 26, 28 22 C22 24, 15 22, 10 17 C2 9, 2 -5, 10 -13 C15 -18, 22 -20, 28 -18 C24 -21, 18 -22, 12 -22 Z"
          fill="#D4AF37"
        />
        <circle cx="-55" cy="-42" r="2.5" fill="#F4E6E6" />
        <circle cx="58" cy="-38" r="2" fill="#D4AF37" />
        <circle cx="-62" cy="44" r="2" fill="#D4AF37" />
        <circle cx="52" cy="42" r="2.5" fill="#F4E6E6" />
      </g>
    </svg>
  );
};

export const ProductVisual: React.FC<ProductVisualProps> = ({
  image,
  svgPlate,
  name,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (svgPlate) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#F2ECEA] ${className}`}>
        <LuxurySvgPlate plate={svgPlate} />
      </div>
    );
  }

  if (!image || hasError) {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#F4E6E6] to-[#EAD7D7] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <CrescentMoonIcon className="w-10 h-10 mb-3 opacity-80" />
        <span className="font-serif text-sm text-[#6B0F1A] font-medium line-clamp-2">{name}</span>
      </div>
    );
  }

  return (
    <img
      src={image}
      alt={name}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
};
