import React from 'react';
import { Target, Compass, Heart, Shield, Smile, AlertTriangle, Clock, Eye, Sparkles, CheckCircle } from 'lucide-react';
import { VISI_MISI, NILAI_KARAKTER } from '../data/schoolData';

export const VisiMisiSection: React.FC = () => {
  const buddhisIcons = [Heart, Shield, Smile, AlertTriangle, Clock, Eye];

  return (
    <section id="visi-misi" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold uppercase tracking-wider mb-2">
            Bagian B & C • Landasan Filosofis
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-blue-950 tracking-tight">
            Visi, Misi & Nilai Karakter
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Pedoman utama pembentukan insan beriman, berbudi pekerti luhur, dan berwawasan lingkungan hidup.
          </p>
          <div className="w-20 h-1.5 bg-gradient-to-r from-blue-700 via-amber-400 to-red-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* VISI CARD */}
        <div className="mb-12 bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl border-4 border-amber-400 relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400 text-blue-950 text-xs font-black uppercase tracking-wider shadow-sm">
              <Target className="w-4 h-4 text-blue-950" /> VISI SEKOLAH
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-amber-300 tracking-tight leading-relaxed">
              "{VISI_MISI.visi}"
            </h3>
            <p className="text-blue-200 text-xs sm:text-sm max-w-2xl mx-auto">
              Menghadirkan ekosistem pendidikan yang harmonis antara kecerdasan spiritual, intelektual, budaya luhur, dan kelestarian alam ciptaan.
            </p>
          </div>
        </div>

        {/* MISI GRID (6 Items) */}
        <div className="mb-16">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-3 h-8 bg-red-600 rounded-full" />
            <div>
              <h3 className="text-xl font-bold text-blue-950">Misi SD Dharma Putra</h3>
              <p className="text-xs text-slate-500">6 Pilar Aksi Nyata Penyelenggaraan Pendidikan</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {VISI_MISI.misi.map((m) => (
              <div
                key={m.no}
                className="bg-slate-50 hover:bg-white rounded-2xl p-5 border border-slate-200 hover:border-amber-400 hover:shadow-lg transition-all flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="w-9 h-9 rounded-xl bg-blue-900 text-amber-300 font-black text-sm flex items-center justify-center shadow-xs">
                      {m.no}
                    </span>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-900">
                      {m.highlight}
                    </span>
                  </div>
                  <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-medium">
                    {m.text}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center gap-1.5 text-[11px] font-bold text-blue-900 group-hover:text-red-600 transition-colors">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Komitmen Pembelajaran</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* NILAI KARAKTER BUDDHIS (6 Nilai Utama) */}
        <div className="mb-14">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-3 h-8 bg-amber-500 rounded-full" />
            <div>
              <h3 className="text-xl font-bold text-blue-950">Nilai & Karakter Buddhis</h3>
              <p className="text-xs text-slate-500">Fondasi Kebajikan Moral Seluruh Civitas Akademika</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {NILAI_KARAKTER.buddhis.map((val, idx) => {
              const IconComp = buddhisIcons[idx] || Sparkles;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-5 border-2 border-slate-200 hover:border-blue-700 hover:shadow-md transition-all space-y-3 relative overflow-hidden"
                >
                  <div className="flex items-start justify-between">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-900 to-blue-700 text-amber-300 flex items-center justify-center shadow-sm">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-red-600 bg-red-50 border border-red-200 px-2 py-0.5 rounded-full">
                      {val.pali}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">{val.title}</h4>
                    <p className="text-slate-600 text-xs mt-1.5 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SIKAP SECARA UMUM (9 Sikap Karakter) */}
        <div className="bg-gradient-to-r from-blue-900 via-blue-950 to-blue-900 rounded-3xl p-6 sm:p-8 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-blue-800">
            <div>
              <h3 className="text-lg sm:text-xl font-black text-amber-300">Sikap Karakter Secara Umum</h3>
              <p className="text-xs text-blue-200">9 Nilai Perilaku Luhur Profil Pelajar Pancasila</p>
            </div>
            <span className="self-start sm:self-auto px-3 py-1 rounded-full bg-red-600 text-white font-bold text-xs">
              Terintegrasi Harian
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {NILAI_KARAKTER.umum.map((item, i) => (
              <div
                key={i}
                className="bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl p-3.5 backdrop-blur-xs transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-amber-400 text-blue-950 font-bold text-xs flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span className="font-extrabold text-sm text-white">{item.name}</span>
                </div>
                <p className="text-xs text-slate-300 mt-2 pl-8 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
