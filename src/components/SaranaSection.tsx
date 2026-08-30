import React, { useState, useRef } from 'react';
import {
  Building,
  Maximize2,
  Upload,
  Check,
  Eye,
  Camera,
  Filter,
  Sparkles,
  Info
} from 'lucide-react';
import { FACILITIES_DATA, FacilityItem } from '../data/schoolData';

interface SaranaSectionProps {
  onOpenLightbox: (imageUrl: string, title: string, subtitle?: string) => void;
}

export const SaranaSection: React.FC<SaranaSectionProps> = ({ onOpenLightbox }) => {
  const [facilities, setFacilities] = useState<FacilityItem[]>(FACILITIES_DATA);
  const [activeCategory, setActiveCategory] = useState<string>('Semua');
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [activeUploadId, setActiveUploadId] = useState<string | null>(null);

  const categories = ['Semua', 'Akademik', 'Spiritual', 'Olahraga', 'Pendukung', 'Sanitasi'];

  const filteredFacilities =
    activeCategory === 'Semua'
      ? facilities
      : facilities.filter((f) => f.category === activeCategory);

  const handleCustomUploadClick = (facilityId: string) => {
    setActiveUploadId(facilityId);
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && activeUploadId) {
      const imageUrl = URL.createObjectURL(file);
      setFacilities((prev) =>
        prev.map((item) => (item.id === activeUploadId ? { ...item, imageUrl } : item))
      );
      setUploadNotice(`Foto berhasil diperbarui untuk ${facilities.find((f) => f.id === activeUploadId)?.name}`);
      setTimeout(() => setUploadNotice(null), 3000);
    }
    // reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <section id="sarana" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
      {/* Hidden file input for uploading custom real photos */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 border border-blue-200 text-blue-900 text-xs font-bold uppercase tracking-wider mb-2">
            Bagian E • Fasilitas Kampus
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-blue-950 tracking-tight">
            Sarana & Prasarana Sekolah
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Daftar lengkap fasilitas penunjang pembelajaran dengan tampilan foto di samping setiap poin. Anda juga dapat mengunggah atau mengganti foto secara langsung.
          </p>
          <div className="w-20 h-1.5 bg-gradient-to-r from-blue-700 via-amber-400 to-red-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Upload Success Alert */}
        {uploadNotice && (
          <div className="mb-6 max-w-lg mx-auto bg-emerald-50 border border-emerald-300 text-emerald-800 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-sm">
            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{uploadNotice}</span>
          </div>
        )}

        {/* Categories Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-blue-900 text-amber-300 shadow-md scale-105'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Facility Items: SIDE-BY-SIDE LAYOUT PER POINT ("dibuat perpoin itu menyamping atau disebelahnya") */}
        <div className="space-y-6">
          {filteredFacilities.map((facility, index) => {
            const isReversed = index % 2 === 1; // Alternating layout for visual variety on large screens

            return (
              <div
                key={facility.id}
                id={`facility-card-${facility.id}`}
                className="bg-white rounded-2xl border-2 border-slate-200 hover:border-amber-400 shadow-sm hover:shadow-lg transition-all overflow-hidden p-4 sm:p-6"
              >
                {/* Desktop and Tablet: Side-by-Side Flex/Grid Row */}
                <div
                  className={`flex flex-col md:flex-row items-center gap-6 lg:gap-8 ${
                    isReversed ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Poin Informasi / Teks di Satu Sisi */}
                  <div className="w-full md:w-1/2 space-y-3.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="w-7 h-7 rounded-lg bg-blue-900 text-amber-300 font-extrabold text-xs flex items-center justify-center shrink-0">
                        {index + 1}
                      </span>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-900 border border-blue-200 uppercase">
                        {facility.category}
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        Siap Digunakan
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl md:text-2xl font-black text-blue-950">
                      {facility.name}
                    </h3>

                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                      {facility.description}
                    </p>

                    {facility.details && (
                      <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 text-xs text-slate-700 flex items-start gap-2">
                        <Info className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                        <span>{facility.details}</span>
                      </div>
                    )}

                    {/* Action buttons on point side */}
                    <div className="flex items-center gap-3 pt-2">
                      <button
                        onClick={() =>
                          onOpenLightbox(facility.imageUrl, facility.name, facility.description)
                        }
                        className="px-3.5 py-2 rounded-xl bg-blue-900 hover:bg-blue-950 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
                      >
                        <Eye className="w-3.5 h-3.5 text-amber-300" />
                        <span>Perbesar Foto</span>
                      </button>

                      <button
                        onClick={() => handleCustomUploadClick(facility.id)}
                        className="px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors border border-amber-300"
                        title="Ganti dengan foto asli dari HP/PC Anda"
                      >
                        <Camera className="w-3.5 h-3.5 text-amber-700" />
                        <span>Ganti / Unggah Foto</span>
                      </button>
                    </div>
                  </div>

                  {/* Foto Fasilitas di Sampingnya (Side-by-side) */}
                  <div className="w-full md:w-1/2">
                    <div
                      className="relative rounded-xl overflow-hidden shadow-md group cursor-pointer aspect-video bg-slate-950 border border-slate-300"
                      onClick={() =>
                        onOpenLightbox(facility.imageUrl, facility.name, facility.description)
                      }
                    >
                      <img
                        src={facility.imageUrl}
                        alt={`Foto fasilitas ${facility.name}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10 opacity-70 group-hover:opacity-40 transition-opacity" />

                      {/* Photo Badge / Label */}
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                        <span className="font-semibold drop-shadow-md bg-black/60 px-2.5 py-1 rounded-md backdrop-blur-xs">
                          {facility.name}
                        </span>
                        <span className="p-1.5 rounded-md bg-amber-400 text-blue-950 font-bold flex items-center gap-1 shadow-md">
                          <Maximize2 className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
