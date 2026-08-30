import React, { useState } from 'react';
import {
  BookOpen,
  Sparkles,
  Award,
  CheckCircle2,
  Filter,
  Eye,
  Camera
} from 'lucide-react';
import { EKSKUL_DATA, EkskulItem, SCHOOL_IDENTITY } from '../data/schoolData';

interface KurikulumEkskulSectionProps {
  onOpenLightbox: (imageUrl: string, title: string, subtitle?: string) => void;
}

export const KurikulumEkskulSection: React.FC<KurikulumEkskulSectionProps> = ({
  onOpenLightbox,
}) => {
  const [activeTab, setActiveTab] = useState<string>('Semua');
  const categories = ['Semua', 'Kesenian & Bahasa', 'Olahraga', 'Akademik & Karakter'];

  const filteredEkskul =
    activeTab === 'Semua'
      ? EKSKUL_DATA
      : EKSKUL_DATA.filter((e) => e.category === activeTab);

  return (
    <section id="kurikulum-ekskul" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 border border-blue-200 text-blue-900 text-xs font-bold uppercase tracking-wider mb-2">
            Bagian F & G • Pembelajaran & Bakat
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-blue-950 tracking-tight">
            Kurikulum & Ekstrakurikuler
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Penerapan Kurikulum Merdeka yang disempurnakan dengan 14 kegiatan ekstrakurikuler pilihan untuk mengasah potensi anak.
          </p>
          <div className="w-20 h-1.5 bg-gradient-to-r from-blue-700 via-amber-400 to-red-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* SECTION F: KURIKULUM MERDEKA CARD */}
        <div className="mb-16 bg-gradient-to-r from-blue-900 via-blue-950 to-blue-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl border-4 border-amber-400">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-red-600 text-white text-xs font-black uppercase">
                  Kurikulum Resmi
                </span>
                <span className="text-amber-300 text-xs font-bold">Kementerian Pendidikan RI</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-amber-300">
                {SCHOOL_IDENTITY.curriculum}
              </h3>
              <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
                SD Dharma Putra menerapkan <strong>Kurikulum Merdeka</strong> secara menyeluruh dengan fokus pada materi esensial, pengembangan karakter Profil Pelajar Pancasila, dan pembelajaran berdiferensiasi yang disesuaikan dengan ritme belajar tiap siswa.
              </p>

              {/* 4 Pilar Kurikulum Merdeka di Dharma Putra */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="bg-white/10 rounded-xl p-3 border border-white/15 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <strong className="text-white block font-bold">Projek P5 Berwawasan Lingkungan</strong>
                    <span className="text-slate-300">Tema gaya hidup berkelanjutan & kearifan lokal.</span>
                  </div>
                </div>
                <div className="bg-white/10 rounded-xl p-3 border border-white/15 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <strong className="text-white block font-bold">Delapan Dimensi Profil Lulusan</strong>
                    <span className="text-slate-300">Beriman, berbudaya, tangguh, dan berakhlak mulia.</span>
                  </div>
                </div>
                <div className="bg-white/10 rounded-xl p-3 border border-white/15 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <strong className="text-white block font-bold">Literasi & Numerasi Terpadu</strong>
                    <span className="text-slate-300">Didukung lab komputer modern dan perpustakaan ramah anak.</span>
                  </div>
                </div>
                <div className="bg-white/10 rounded-xl p-3 border border-white/15 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <strong className="text-white block font-bold">Trilingual Foundation</strong>
                    <span className="text-slate-300">Bahasa Indonesia, Bahasa Inggris & Bahasa Mandarin.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual badge column */}
            <div className="lg:col-span-4 text-center">
              <div className="bg-amber-400 text-blue-950 rounded-2xl p-6 shadow-xl space-y-2">
                <BookOpen className="w-12 h-12 text-blue-950 mx-auto" />
                <h4 className="font-black text-lg">Pendidikan Holistik</h4>
                <p className="text-xs font-semibold text-blue-900 leading-relaxed">
                  Menyeimbangkan kecerdasan akademis (IQ), emosional (EQ), dan spiritual batin (SQ).
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION G: EKSTRAKURIKULER (14 POIN WITH PHOTOS SIDE-BY-SIDE) */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-2.5">
              <div className="w-3 h-8 bg-red-600 rounded-full" />
              <div>
                <h3 className="text-xl font-black text-blue-950">14 Kegiatan Ekstrakurikuler</h3>
                <p className="text-xs text-slate-500">Poin Pilihan Minat dan Bakat Siswa dengan Dokumentasi Foto di Samping</p>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    activeTab === cat
                      ? 'bg-blue-900 text-amber-300 shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* 14 Ekskul Grid: SIDE-BY-SIDE PER CARD */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredEkskul.map((ekskul, i) => (
              <div
                key={ekskul.id}
                id={`ekskul-card-${ekskul.id}`}
                className="bg-slate-50 hover:bg-white rounded-2xl border-2 border-slate-200 hover:border-amber-400 p-4 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row items-center gap-4 group"
              >
                {/* Foto di Sisi Kiri (Side-by-side) */}
                <div
                  className="relative w-full sm:w-44 h-36 rounded-xl overflow-hidden bg-slate-900 shrink-0 cursor-pointer border border-slate-300 shadow-xs"
                  onClick={() => onOpenLightbox(ekskul.imageUrl, ekskul.name, ekskul.description)}
                >
                  <img
                    src={ekskul.imageUrl}
                    alt={ekskul.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
                  <span className="absolute bottom-2 right-2 p-1 rounded bg-amber-400 text-blue-950 font-bold text-[10px] shadow-xs">
                    <Eye className="w-3 h-3" />
                  </span>
                </div>

                {/* Deskripsi & Poin di Sisi Sebelahnya */}
                <div className="w-full space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-blue-900 text-amber-300 text-[11px] font-extrabold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-900 border border-blue-200 uppercase">
                      {ekskul.category}
                    </span>
                  </div>

                  <h4 className="font-black text-base text-blue-950 group-hover:text-blue-700 transition-colors">
                    {ekskul.name}
                  </h4>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {ekskul.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
