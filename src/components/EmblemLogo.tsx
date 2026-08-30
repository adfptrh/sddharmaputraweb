import React from 'react';

interface EmblemLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export const EmblemLogo: React.FC<EmblemLogoProps> = ({ size = 'md', showText = true }) => {
  const sizeMap = {
    sm: 'w-9 h-9',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
  };

  return (
    <div className="flex items-center gap-3">
      {/* SVG Emblem SD Dharma Putra using Blue, Gold/Yellow, and Red */}
      <div className={`relative ${sizeMap[size]} shrink-0 rounded-full p-0.5 bg-gradient-to-tr from-amber-400 via-blue-900 to-red-600 shadow-md flex items-center justify-center`}>
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Outer Shield / Circle with Navy Blue Background */}
          <circle cx="60" cy="60" r="56" fill="#1e3a8a" stroke="#f59e0b" strokeWidth="4" />
          
          {/* Red Accent Ring */}
          <circle cx="60" cy="60" r="50" fill="none" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="4 2" />

          {/* Inner Buddhist Yellow/Gold Glow */}
          <circle cx="60" cy="60" r="44" fill="#0f172a" />

          {/* Dharma Wheel (Dharmachakra) 8 Spoke Radiance */}
          <circle cx="60" cy="60" r="28" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
          <circle cx="60" cy="60" r="6" fill="#f59e0b" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <line
              key={i}
              x1="60"
              y1="60"
              x2={60 + 26 * Math.cos((angle * Math.PI) / 180)}
              y2={60 + 26 * Math.sin((angle * Math.PI) / 180)}
              stroke="#fbbf24"
              strokeWidth="2"
            />
          ))}

          {/* White & Pink Lotus Petals at Bottom */}
          <path
            d="M60 76 C52 70, 40 76, 38 85 C46 84, 54 87, 60 92 C66 87, 74 84, 82 85 C80 76, 68 70, 60 76 Z"
            fill="#ffffff"
            stroke="#f59e0b"
            strokeWidth="1.5"
          />
          {/* Center lotus core petal */}
          <path
            d="M60 68 C56 75, 54 82, 60 88 C66 82, 64 75, 60 68 Z"
            fill="#fcd34d"
          />

          {/* Torch of Knowledge with Red Flame */}
          <path
            d="M58 35 C58 30, 60 26, 60 22 C62 26, 64 30, 63 35 C61 38, 59 38, 58 35 Z"
            fill="#ef4444"
          />
          <path
            d="M59 30 C59 28, 60 26, 60 24 C61 26, 62 28, 61 30 Z"
            fill="#fef08a"
          />
          <rect x="58.5" y="34" width="3" height="10" fill="#f59e0b" rx="1" />

          {/* Open Book in White */}
          <path
            d="M48 50 C53 48, 58 49, 60 52 C62 49, 67 48, 72 50 L71 58 C66 56, 62 57, 60 60 C58 57, 54 56, 49 58 Z"
            fill="#f8fafc"
            stroke="#1e293b"
            strokeWidth="0.8"
          />
        </svg>
      </div>

      {showText && (
        <div className="leading-tight">
          <div className="flex items-center gap-1.5">
            <span className="font-extrabold text-lg md:text-xl tracking-tight text-blue-950">
              SD DHARMA PUTRA
            </span>
            <span className="bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-xs tracking-wider">
              AKREDITASI A
            </span>
          </div>
          <p className="text-xs text-slate-600 font-medium hidden sm:block">
            Kota Tangerang • Berkarakter & Berwawasan Lingkungan
          </p>
        </div>
      )}
    </div>
  );
};
