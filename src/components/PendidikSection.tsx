import React, { useState } from 'react';
import { Users, Search, GraduationCap, Award, BookOpen, UserCheck, Briefcase } from 'lucide-react';
import { TEACHERS_AND_STAFF, TeacherItem, PPDB_INFO } from '../data/schoolData';

interface PendidikSectionProps {
  onOpenPPDB: () => void;
}

export const PendidikSection: React.FC<PendidikSectionProps> = ({ onOpenPPDB }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');

  const categories = ['Semua', 'Pimpinan', 'Guru Kelas', 'Guru Mapel', 'Tenaga Kependidikan'];

  const filteredTeachers = TEACHERS_AND_STAFF.filter((teacher) => {
    const matchSearch =
      teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      teacher.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCat =
      selectedCategory === 'Semua' || teacher.category === selectedCategory;
    return matchSearch && matchCat;
  });

  return (
    <section id="pendidik" className="py-16 sm:py-20 bg-slate-100 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 border border-blue-200 text-blue-900 text-xs font-bold uppercase tracking-wider mb-2">
            Bagian D • Sumber Daya Manusia
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-blue-950 tracking-tight">
            Data Pendidik, Tenaga Kependidikan & Siswa
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Dewan guru berdedikasi tinggi, bersertifikasi profesional, dan siap mendidik putra-putri Anda dengan kasih sayang.
          </p>
          <div className="w-20 h-1.5 bg-gradient-to-r from-blue-700 via-amber-400 to-red-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Section D.II: Data Siswa & Kuota TP 2026/2027 Featured Box */}
        <div className="mb-12 bg-gradient-to-r from-blue-950 via-blue-900 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl border-4 border-amber-400">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center lg:text-left">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-600 text-white text-xs font-black uppercase">
                D.II • Data Siswa TP {PPDB_INFO.academicYear}
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-amber-300">
                Penerimaan Peserta Didik Baru (PPDB) TP 2026/2027
              </h3>
              <p className="text-xs sm:text-sm text-blue-100 max-w-2xl">
                Target kuota penerimaan tahun ajaran 2026/2027 adalah 2 Rombongan Belajar (Rombel) dengan kapasitas terstandarisasi untuk menjamin perhatian penuh guru kepada tiap siswa.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 shrink-0">
              <div className="bg-white/10 border border-white/20 rounded-xl px-5 py-3 text-center">
                <span className="text-[11px] text-amber-300 font-bold uppercase block">Kuota Siswa Baru</span>
                <strong className="text-2xl font-black text-white">60 Siswa</strong>
              </div>
              <div className="bg-white/10 border border-white/20 rounded-xl px-5 py-3 text-center">
                <span className="text-[11px] text-amber-300 font-bold uppercase block">Status Pendaftaran</span>
                <span className="inline-block text-xs font-black px-2.5 py-1 rounded bg-emerald-500 text-white uppercase mt-1 shadow-xs">
                  Dibuka Sekarang
                </span>
              </div>
              <button
                onClick={onOpenPPDB}
                className="px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs sm:text-sm shadow-md transition-all cursor-pointer transform hover:scale-105"
              >
                Daftar Online
              </button>
            </div>
          </div>
        </div>

        {/* Section D.I: Guru & Tenaga Kependidikan */}
        <div className="mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-blue-900" />
            <div>
              <h3 className="text-lg sm:text-xl font-black text-blue-950">
                Pendidik & Tenaga Kependidikan ({filteredTeachers.length} Orang)
              </h3>
              <p className="text-xs text-slate-500">Guru Kelas, Guru Mata Pelajaran, & Staf Administrasi</p>
            </div>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari nama atau jabatan guru..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        </div>

        {/* Categories Tab */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-900 text-amber-300'
                  : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Teachers Grid (Side-by-side photo and bio per card) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTeachers.map((teacher) => (
            <div
              key={teacher.id}
              className="bg-white rounded-2xl p-4 border border-slate-200 hover:border-amber-400 hover:shadow-md transition-all flex items-center gap-4 group"
            >
              {/* Photo Avatar di Samping */}
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-slate-200 shrink-0 border-2 border-amber-300 shadow-sm">
                <img
                  src={teacher.avatarUrl}
                  alt={teacher.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>

              {/* Bio & Details di Sebelahnya */}
              <div className="space-y-1 overflow-hidden">
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-blue-50 text-blue-900 border border-blue-200 inline-block">
                  {teacher.category}
                </span>
                <h4 className="font-extrabold text-sm sm:text-base text-blue-950 truncate leading-snug">
                  {teacher.name}
                </h4>
                <p className="text-xs font-semibold text-slate-700 truncate">
                  {teacher.role}
                </p>
                {teacher.education && (
                  <p className="text-[11px] text-slate-500 truncate flex items-center gap-1">
                    <GraduationCap className="w-3 h-3 text-slate-400" />
                    <span>{teacher.education}</span>
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
