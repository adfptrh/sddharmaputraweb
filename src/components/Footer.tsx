import React from 'react';
import { MapPin, Phone, Printer, Mail, ExternalLink, Award, ShieldCheck, Heart, Sparkles } from 'lucide-react';
import { SCHOOL_IDENTITY } from '../data/schoolData';
import { EmblemLogo } from './EmblemLogo';

interface FooterProps {
  onOpenPPDB: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPPDB }) => {
  return (
    <footer id="kontak" className="bg-slate-950 text-white border-t-4 border-amber-400">
      {/* Pre-Footer Action Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-950 to-blue-900 py-10 px-4 sm:px-6 lg:px-8 border-b border-blue-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1">
            <span className="text-amber-400 text-xs font-black uppercase tracking-wider">
              Ayo Bergabung Bersama Kami
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Pendaftaran Peserta Didik Baru (PPDB) Telah Dibuka
            </h3>
            <p className="text-xs sm:text-sm text-blue-200">
              Daftarkan putra-putri tercinta di SD Dharma Putra Kota Tangerang sekarang juga.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenPPDB}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-extrabold text-sm shadow-xl transition-all cursor-pointer transform hover:scale-105"
            >
              Formulir Pendaftaran Online
            </button>
            <a
              href={`tel:${SCHOOL_IDENTITY.phone}`}
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-amber-300 font-bold text-sm border border-amber-400/40 transition-colors"
            >
              Hubungi Kami
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <EmblemLogo size="lg" showText={false} />
              <div>
                <h4 className="text-lg font-black text-amber-400">{SCHOOL_IDENTITY.name}</h4>
                <p className="text-xs text-slate-400">Kota Tangerang, Provinsi Banten</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="px-2 py-0.5 rounded bg-red-600 text-white text-[10px] font-extrabold">
                    Akreditasi A
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-700 text-emerald-100 text-[10px] font-bold">
                    Adiwiyata
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed pt-2">
              Sekolah dasar swasta berbasis nilai-nilai keluhuran budi pekerti, cinta kasih (Metta-Karuna), pengamalan Buddha Dharma, budaya bangsa, dan kepedulian lingkungan hidup yang berdiri sejak 19 April 1984.
            </p>

            <div className="pt-2 text-xs text-slate-400 space-y-1">
              <p>• SK Ijin Pendirian: <strong className="text-slate-300">{SCHOOL_IDENTITY.establishmentPermitNo}</strong></p>
              <p>• NPSN: <strong className="text-amber-400 font-mono">{SCHOOL_IDENTITY.npsn}</strong></p>
              <p>• Luas Lahan: <strong className="text-slate-300">{SCHOOL_IDENTITY.landArea}</strong></p>
            </div>
          </div>

          {/* Col 2: Navigasi Cepat */}
          <div className="lg:col-span-3 space-y-3">
            <h5 className="text-sm font-bold text-amber-400 uppercase tracking-wider pb-1 border-b border-slate-800">
              Navigasi Halaman
            </h5>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <a href="#beranda" className="hover:text-amber-300 transition-colors">› Beranda</a>
              </li>
              <li>
                <a href="#identitas" className="hover:text-amber-300 transition-colors">› Identitas & Legalitas</a>
              </li>
              <li>
                <a href="#visi-misi" className="hover:text-amber-300 transition-colors">› Visi, Misi & Nilai Buddhis</a>
              </li>
              <li>
                <a href="#pendidik" className="hover:text-amber-300 transition-colors">› Pendidik & Staf</a>
              </li>
              <li>
                <a href="#sarana" className="hover:text-amber-300 transition-colors">› Sarana & Prasarana</a>
              </li>
              <li>
                <a href="#kegiatan-keagamaan" className="hover:text-amber-300 transition-colors">› Kegiatan Keagamaan</a>
              </li>
              <li>
                <a href="#kurikulum-ekskul" className="hover:text-amber-300 transition-colors">› Kurikulum & Ekstrakurikuler</a>
              </li>
              <li>
                <a href="#prestasi" className="hover:text-amber-300 transition-colors">› Prestasi Adiwiyata</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Hubungi Kami & Jam Operasional */}
          <div className="lg:col-span-4 space-y-3">
            <h5 className="text-sm font-bold text-amber-400 uppercase tracking-wider pb-1 border-b border-slate-800">
              Informasi Kontak & Lokasi
            </h5>

            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Alamat Sekolah:</strong>
                  <span>{SCHOOL_IDENTITY.address}</span>
                  <a
                    href={SCHOOL_IDENTITY.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-amber-400 hover:underline mt-1 font-semibold flex items-center gap-1"
                  >
                    <span>Buka Rute Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <div>
                  <span className="text-slate-400">Telepon:</span>{' '}
                  <a href={`tel:${SCHOOL_IDENTITY.phone}`} className="hover:text-white font-bold text-amber-300">
                    {SCHOOL_IDENTITY.phoneFormatted}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Printer className="w-4 h-4 text-slate-400 shrink-0" />
                <div>
                  <span className="text-slate-400">Fax:</span>{' '}
                  <span className="text-slate-300 font-semibold">{SCHOOL_IDENTITY.faxFormatted}</span>
                </div>
              </div>

              <div className="pt-2">
                <div className="bg-slate-900 rounded-xl p-3 border border-slate-800 text-[11px] text-slate-400">
                  <strong className="text-white block mb-1">Jam Pelayanan Kantor & TU:</strong>
                  Senin – Jumat: 07.00 – 15.00 WIB <br />
                  Sabtu: 07.30 – 12.30 WIB (Piket PPDB)
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} SD DHARMA PUTRA KOTA TANGERANG. Hak Cipta Dilindungi.</p>
          <div className="flex items-center gap-4 text-slate-400">
            <span>NPSN: 20607028</span>
            <span>•</span>
            <span className="text-amber-400 font-medium">Budi Pekerti Luhur & Berwawasan Lingkungan</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
