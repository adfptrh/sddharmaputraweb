import React from 'react';
import { X, ZoomIn, Download } from 'lucide-react';

interface PhotoLightboxProps {
  isOpen: boolean;
  imageUrl: string;
  title: string;
  subtitle?: string;
  onClose: () => void;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  isOpen,
  imageUrl,
  title,
  subtitle,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      id="photo-lightbox-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="photo-lightbox-modal"
        className="relative max-w-4xl w-full bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-700/50"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-slate-950/80 border-b border-slate-800 text-white">
          <div className="flex items-center gap-2 overflow-hidden">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
            <h4 className="font-semibold text-sm sm:text-base truncate text-slate-100">{title}</h4>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={imageUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              title="Buka gambar asli"
            >
              <Download className="w-4 h-4" />
            </a>
            <button
              id="lightbox-close-btn"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-red-600/80 hover:bg-red-600 text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Image Display */}
        <div className="relative max-h-[72vh] flex items-center justify-center bg-slate-950 p-2 sm:p-4">
          <img
            src={imageUrl}
            alt={title}
            className="max-h-[68vh] w-auto max-w-full object-contain rounded-lg shadow-md"
          />
        </div>

        {/* Caption Bar */}
        {subtitle && (
          <div className="px-5 py-3 bg-slate-950 border-t border-slate-800 text-slate-300 text-xs sm:text-sm">
            <p className="leading-relaxed">{subtitle}</p>
          </div>
        )}
      </div>
    </div>
  );
};
