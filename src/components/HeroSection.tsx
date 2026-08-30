import React from 'react';
import { Sparkles, ArrowRight, FileText, CheckCircle2, Award, BookOpen, ShieldCheck, MapPin, Phone } from 'lucide-react';
import { SCHOOL_IDENTITY, PPDB_INFO } from '../data/schoolData';

interface HeroSectionProps {
  onOpenPPDB: () => void;
  onExploreFacilities: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenPPDB, onExploreFacilities }) => {
  return (
    <section id="beranda" className="relative min-h-[640px] lg:min-h-[720px] flex items-center overflow-hidden">
      {/* Background School Photo with Blue & Dark Overlay (SMKN 1 Kab. Tangerang style) */}
      <div className="absolute inset-0 z-0">
        <img
          src={SCHOOL_IDENTITY.heroImage}
          alt="Gedung Kampus SD Dharma Putra Tangerang"
          className="w-full h-full object-cover object-center scale-105 filter brightness-90 animate-fade-in"
        />
        {/* Multi-layered gradient overlay to guarantee crystal clear readability and rich 3-color palette */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/95 via-blue-900/85 to-blue-950/75 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-transparent to-black/30" />
      </div>

      {/* Decorative Golden & Red Light Streaks */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-red-600/15 rounded-full blur-3xl pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 w-full">
        {/* HIGHLIGHTED PPDB BANNER CARD: "link pendaftaran yang pertama diperlihatkan" */}
        <div
          id="ppdb-hero-featured-card"
          className="mb-8 max-w-4xl mx-auto lg:mx-0 bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 p-0.5 rounded-2xl shadow-2xl animate-pulse-slow"
        >
          <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 rounded-[14px] p-4 sm:p-5 border border-amber-300/40">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 text-left w-full md:w-auto">
                <div className="w-12 h-12 rounded-xl bg-red-600 flex items-center justify-center text-white shrink-0 shadow-md">
                  <Sparkles className="w-6 h-6 text-amber-300 animate-bounce" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2 py-0.5 rounded bg-red-600 text-white font-extrabold text-[10px] sm:text-xs uppercase tracking-wider">
                      HOT INFO PPDB 2026/2027
                    </span>
                    <span className="text-amber-300 text-xs font-semibold">
                      Gelombang Pertama Telah Dibuka!
                    </span>
                  </div>
                  <h2 className="text-white font-bold text-sm sm:text-base md:text-lg mt-0.5 leading-tight">
                    Link Pendaftaran Siswa Baru SD Dharma Putra TP {PPDB_INFO.academicYear}
                  </h2>
                </div>
              </div>

              {/* Direct Registration Action Button */}
              <div className="w-full md:w-auto flex items-center gap-2 shrink-0">
                <button
                  id="btn-hero-ppdb-first-link"
                  onClick={onOpenPPDB}
                  className="w-full md:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 via-red-600 to-amber-500 hover:from-red-700 hover:to-amber-600 text-white font-extrabold text-sm shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer transform hover:scale-105 active:scale-95"
                >
                  <span>KLIK DAFTAR DISINI</span>
                  <ArrowRight className="w-4 h-4 text-amber-200" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Headline & Identity */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-8 text-center lg:text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-900/80 border border-blue-400/40 text-amber-300 text-xs sm:text-sm font-semibold backdrop-blur-xs">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              Website Resmi Profil & Informasi Akademik
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
              Selamat Datang di <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200">
                SD DHARMA PUTRA
              </span>
              <span className="block text-2xl sm:text-3xl md:text-4xl text-blue-200 font-bold mt-1">
                KOTA TANGERANG
              </span>
            </h1>

            <p className="text-slate-200 text-sm sm:text-base md:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              "Terwujudnya Peserta didik yang beriman, Berprestasi, berkarakter delapan dimensi, berbudaya, dan peduli lingkungan."
            </p>

            {/* Badges / Key Facts Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 max-w-xl mx-auto lg:mx-0 text-left">
              <div className="bg-blue-950/70 border border-blue-800/80 rounded-xl p-2.5 text-slate-200 backdrop-blur-xs">
                <span className="text-[10px] text-amber-400 block font-semibold">STATUS AKREDITASI</span>
                <strong className="text-white text-sm font-extrabold flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-amber-400" /> Nilai A (Unggul)
                </strong>
              </div>
              <div className="bg-blue-950/70 border border-blue-800/80 rounded-xl p-2.5 text-slate-200 backdrop-blur-xs">
                <span className="text-[10px] text-amber-400 block font-semibold">LINGKUNGAN HIDUP</span>
                <strong className="text-white text-sm font-extrabold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Adiwiyata
                </strong>
              </div>
              <div className="bg-blue-950/70 border border-blue-800/80 rounded-xl p-2.5 text-slate-200 backdrop-blur-xs">
                <span className="text-[10px] text-amber-400 block font-semibold">PENGABDIAN</span>
                <strong className="text-white text-sm font-extrabold">Sejak 1984 (40+ Th)</strong>
              </div>
              <div className="bg-blue-950/70 border border-blue-800/80 rounded-xl p-2.5 text-slate-200 backdrop-blur-xs">
                <span className="text-[10px] text-amber-400 block font-semibold">KURIKULUM</span>
                <strong className="text-white text-sm font-extrabold flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5 text-blue-300" /> K. Merdeka
                </strong>
              </div>
            </div>

            {/* Hero Buttons Group */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <button
                id="btn-hero-daftar-modal"
                onClick={onOpenPPDB}
                className="px-7 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-sm md:text-base shadow-xl hover:shadow-red-600/30 transition-all flex items-center gap-2.5 cursor-pointer transform hover:-translate-y-0.5 border-b-4 border-red-800"
              >
                <Sparkles className="w-5 h-5 text-amber-300" />
                <span>DAFTAR ONLINE SEKARANG</span>
              </button>

              <button
                id="btn-hero-explore-sarana"
                onClick={onExploreFacilities}
                className="px-6 py-3.5 rounded-xl bg-blue-900/80 hover:bg-blue-800 border-2 border-amber-400/80 text-amber-300 hover:text-white font-bold text-sm md:text-base transition-all flex items-center gap-2 cursor-pointer backdrop-blur-xs"
              >
                <span>Lihat Sarana & Foto Fasilitas</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Info Box Card on PC (Responsive Right Column) */}
          <div className="lg:col-span-4 w-full">
            <div className="bg-white/95 rounded-2xl p-6 shadow-2xl border-4 border-amber-400 text-slate-800 backdrop-blur-sm">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div>
                  <h3 className="font-extrabold text-base text-blue-950">Informasi Singkat Sekolah</h3>
                  <p className="text-xs text-slate-500">Legalitas & Kontak Cepat</p>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-blue-900 text-amber-300 text-xs font-bold">
                  NPSN 20607028
                </span>
              </div>

              <div className="py-4 space-y-3 text-xs sm:text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-900">Alamat Kampus:</span>
                    <p className="text-slate-600">{SCHOOL_IDENTITY.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-900">Telepon / Fax:</span>
                    <p className="text-slate-600">
                      {SCHOOL_IDENTITY.phoneFormatted} / {SCHOOL_IDENTITY.faxFormatted}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-900">Luas Lahan:</span>
                    <p className="text-slate-600">{SCHOOL_IDENTITY.landArea} (Milik Sendiri)</p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200">
                <a
                  href={SCHOOL_IDENTITY.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-900 font-bold text-xs flex items-center justify-center gap-2 transition-colors border border-blue-200 text-center"
                >
                  <MapPin className="w-3.5 h-3.5 text-red-600" /> Buka Google Maps Lokasi Sekolah
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
