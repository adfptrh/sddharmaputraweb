import React from 'react';
import { Award, ShieldCheck, TreePine, Leaf, CheckCircle, Sparkles, ExternalLink, Calendar } from 'lucide-react';
import { PRESTASI_DATA } from '../data/schoolData';

interface PrestasiSectionProps {
  onOpenLightbox: (imageUrl: string, title: string, subtitle?: string) => void;
}

export const PrestasiSection: React.FC<PrestasiSectionProps> = ({ onOpenLightbox }) => {
  return (
    <section id="prestasi" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold uppercase tracking-wider mb-2">
            Bagian I • Prestasi & Keunggulan Lingkungan
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-blue-950 tracking-tight">
            Prestasi Sekolah Adiwiyata
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Bukti nyata kepedulian civitas akademika SD Dharma Putra dalam mewujudkan sekolah hijau berbudaya lingkungan.
          </p>
          <div className="w-20 h-1.5 bg-gradient-to-r from-blue-700 via-amber-400 to-red-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Prestasi Adiwiyata Cards (Side-by-side points with photos) */}
        <div className="space-y-8 mb-14">
          {PRESTASI_DATA.map((item, index) => {
            const isReversed = index % 2 === 1;

            return (
              <div
                key={item.id}
                id={`prestasi-card-${item.id}`}
                className="bg-white rounded-3xl border-2 border-slate-200 hover:border-emerald-500 shadow-md hover:shadow-xl transition-all overflow-hidden p-5 sm:p-8"
              >
                <div
                  className={`flex flex-col lg:flex-row items-center gap-8 ${
                    isReversed ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Point Info */}
                  <div className="w-full lg:w-1/2 space-y-4">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-black text-sm flex items-center justify-center shadow-xs">
                        {index + 1}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-extrabold border border-emerald-300 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-emerald-700" />
                        {item.badge}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold border border-amber-300">
                        {item.status}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-blue-950">
                      {item.title}
                    </h3>

                    <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                      <Award className="w-4 h-4 text-amber-500" /> {item.level}
                    </div>

                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                      {item.description}
                    </p>

                    <div className="pt-2 flex items-center gap-3">
                      <button
                        onClick={() => onOpenLightbox(item.imageUrl, item.title, item.description)}
                        className="px-4 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-950 text-white font-bold text-xs flex items-center gap-2 transition-colors cursor-pointer shadow-xs"
                      >
                        <Leaf className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Dokumentasi Lingkungan</span>
                      </button>
                    </div>
                  </div>

                  {/* Photo Alongside (Menyamping) */}
                  <div className="w-full lg:w-1/2">
                    <div
                      className="relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer aspect-video bg-slate-950 border-2 border-emerald-300"
                      onClick={() => onOpenLightbox(item.imageUrl, item.title, item.description)}
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10 opacity-60 group-hover:opacity-30 transition-opacity" />

                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs">
                        <span className="font-bold bg-black/60 px-3 py-1.5 rounded-lg backdrop-blur-xs">
                          {item.title}
                        </span>
                        <span className="p-2 rounded-lg bg-emerald-500 text-white font-bold shadow-md">
                          <TreePine className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 4 Pilar Gerakan Adiwiyata SD Dharma Putra */}
        <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-blue-950 rounded-3xl p-6 sm:p-8 text-white border-2 border-amber-400">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-black uppercase text-amber-300 tracking-wider">
              Gerakan Peduli & Berbudaya Lingkungan Hidup
            </span>
            <h3 className="text-xl sm:text-2xl font-black mt-1">
              Komitmen Hijau SD Dharma Putra
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="bg-white/10 rounded-2xl p-4 border border-white/15 space-y-2">
              <div className="w-9 h-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-bold">
                🌱
              </div>
              <strong className="text-amber-300 font-bold block text-sm">Green House Edukatif</strong>
              <p className="text-slate-200">
                Media praktik pembibitan, hidroponik, dan penanaman tanaman toga oleh siswa.
              </p>
            </div>

            <div className="bg-white/10 rounded-2xl p-4 border border-white/15 space-y-2">
              <div className="w-9 h-9 rounded-xl bg-blue-500 text-white flex items-center justify-center font-bold">
                💧
              </div>
              <strong className="text-amber-300 font-bold block text-sm">Konservasi Air & Energi</strong>
              <p className="text-slate-200">
                Pemanfaatan biopori resapan air hujan dan pembiasaan hemat listrik di kelas.
              </p>
            </div>

            <div className="bg-white/10 rounded-2xl p-4 border border-white/15 space-y-2">
              <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold">
                ♻️
              </div>
              <strong className="text-amber-300 font-bold block text-sm">Pemilahan Sampah 3R</strong>
              <p className="text-slate-200">
                Pemisahan sampah organik dan anorganik serta kreasi kerajinan daur ulang siswa.
              </p>
            </div>

            <div className="bg-white/10 rounded-2xl p-4 border border-white/15 space-y-2">
              <div className="w-9 h-9 rounded-xl bg-red-500 text-white flex items-center justify-center font-bold">
                🤝
              </div>
              <strong className="text-amber-300 font-bold block text-sm">Warung Suju & Kantin Sehat</strong>
              <p className="text-slate-200">
                Pengurangan sampah plastik sekali pakai dengan wadah makan ramah lingkungan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
