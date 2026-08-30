import React, { useState } from 'react';
import {
  Building2,
  FileCheck,
  Calendar,
  Award,
  MapPin,
  Maximize2,
  Phone,
  Printer,
  Compass,
  ExternalLink,
  Copy,
  Check,
  ShieldCheck
} from 'lucide-react';
import { SCHOOL_IDENTITY } from '../data/schoolData';
import { EmblemLogo } from './EmblemLogo';

export const IdentitasSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyCoordinates = () => {
    navigator.clipboard.writeText(SCHOOL_IDENTITY.coordinates);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const identityRows = [
    { label: 'Nama Sekolah', value: SCHOOL_IDENTITY.name, icon: Building2, highlight: true },
    { label: 'NPSN', value: SCHOOL_IDENTITY.npsn, icon: FileCheck, code: true },
    { label: 'Status Sekolah', value: SCHOOL_IDENTITY.status, icon: ShieldCheck },
    { label: 'Bentuk Pendidikan', value: 'Sekolah Dasar (SD)', icon: Building2 },
    { label: 'Status Akreditasi', value: `Peringkat A (Amat Baik)`, icon: Award, accentBadge: 'Akreditasi A' },
    { label: 'Nomor SK Ijin Pendirian', value: SCHOOL_IDENTITY.establishmentPermitNo, icon: FileCheck },
    { label: 'Tanggal SK Pendirian', value: SCHOOL_IDENTITY.establishmentDate, icon: Calendar },
    { label: 'Luas Tanah', value: `${SCHOOL_IDENTITY.landArea} (Milik Sendiri)`, icon: Maximize2 },
    { label: 'Alamat Lengkap', value: SCHOOL_IDENTITY.address, icon: MapPin },
    { label: 'Titik Koordinat', value: SCHOOL_IDENTITY.coordinates, icon: Compass, copyable: true },
    { label: 'Nomor Telepon', value: SCHOOL_IDENTITY.phoneFormatted, icon: Phone, isTel: true },
    { label: 'Nomor Fax', value: SCHOOL_IDENTITY.faxFormatted, icon: Printer },
  ];

  return (
    <section id="identitas" className="py-16 sm:py-20 bg-slate-100 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 border border-blue-200 text-blue-900 text-xs font-bold uppercase tracking-wider mb-2">
            Bagian A • Legalitas Resmi
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-blue-950 tracking-tight">
            Identitas & Legalitas Sekolah
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Data resmi profil perizinan, akreditasi, dan legalitas operasional SD Dharma Putra Kota Tangerang.
          </p>
          <div className="w-20 h-1.5 bg-gradient-to-r from-blue-700 via-amber-400 to-red-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Identity Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Official Logo Card & Accreditation Highlights */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl p-6 sm:p-7 shadow-md border-t-4 border-blue-900 text-center space-y-4">
              <div className="flex justify-center">
                <EmblemLogo size="xl" showText={false} />
              </div>
              <div>
                <h3 className="text-xl font-black text-blue-950">{SCHOOL_IDENTITY.name}</h3>
                <p className="text-xs text-slate-500 font-medium mt-0.5">KOTA TANGERANG</p>
              </div>

              <div className="pt-2 border-t border-slate-100 space-y-2">
                <div className="bg-gradient-to-r from-red-50 to-amber-50 border border-amber-300 rounded-xl p-3 text-left flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase text-red-700 block">Akreditasi BAN-S/M</span>
                    <strong className="text-xl font-black text-blue-950">PERINGKAT A</strong>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-lg shadow-sm">
                    A
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-left">
                  <span className="text-[11px] font-bold uppercase text-blue-800 block">Tahun Berdiri</span>
                  <p className="text-sm font-semibold text-slate-800">19 April 1984 (40+ Tahun)</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">SK No: 1738/BPD/84</p>
                </div>
              </div>

              <a
                href={SCHOOL_IDENTITY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-blue-900 hover:bg-blue-950 text-white font-bold text-xs shadow transition-colors cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>Buka Rute di Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-300" />
              </a>
            </div>
          </div>

          {/* Right Column: 13 Identity Data Points in Clean Side-by-Side Table Format */}
          <div className="lg:col-span-8 bg-white rounded-2xl shadow-md border-t-4 border-amber-400 overflow-hidden">
            <div className="px-6 py-4 bg-gradient-to-r from-blue-900 via-blue-900 to-blue-950 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-base">Tabel Data Pokok Pendidikan (DAPODIK)</h3>
              </div>
              <span className="text-xs bg-amber-400 text-blue-950 font-extrabold px-2 py-0.5 rounded">
                Terverifikasi
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {identityRows.map((row, idx) => {
                const IconComponent = row.icon;
                return (
                  <div
                    key={idx}
                    className="p-3.5 sm:p-4 hover:bg-blue-50/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4"
                  >
                    <div className="flex items-center gap-3 sm:w-1/3 shrink-0 text-slate-600">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-blue-900 shrink-0">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <span className="text-xs sm:text-sm font-semibold">{row.label}</span>
                    </div>

                    <div className="sm:w-2/3 flex items-center justify-between gap-2 sm:pl-4">
                      <span
                        className={`text-xs sm:text-sm ${
                          row.highlight
                            ? 'font-black text-blue-950 text-base'
                            : row.code
                            ? 'font-mono font-bold text-blue-900 bg-blue-50 px-2 py-0.5 rounded border border-blue-200'
                            : 'font-semibold text-slate-800'
                        }`}
                      >
                        {row.value}
                      </span>

                      {row.copyable && (
                        <button
                          onClick={copyCoordinates}
                          title="Salin Koordinat"
                          className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 text-[11px] font-medium flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          {copied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                              <span className="text-emerald-600">Tersalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-slate-500" />
                              <span>Salin</span>
                            </>
                          )}
                        </button>
                      )}

                      {row.isTel && (
                        <a
                          href={`tel:${SCHOOL_IDENTITY.phone}`}
                          className="text-xs font-bold text-blue-700 hover:underline inline-flex items-center gap-1"
                        >
                          Hubungi
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Embedded Interactive Map Preview */}
            <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-red-600" /> Peta Interaktif Lokasi SD Dharma Putra
                </span>
                <span className="text-xs text-slate-500">Kecamatan Karawaci / Sukasari, Tangerang</span>
              </div>
              <div className="w-full h-64 sm:h-72 rounded-xl overflow-hidden shadow-inner border border-slate-300 relative">
                <iframe
                  title="Peta Lokasi SD Dharma Putra Tangerang"
                  src="https://maps.google.com/maps?q=-6.171111739572855,106.62511391337411&z=17&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
