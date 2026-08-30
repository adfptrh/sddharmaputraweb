import React, { useState } from 'react';
import { Phone, MapPin, Award, Menu, X, ShieldCheck, FileSpreadsheet, Sparkles } from 'lucide-react';
import { EmblemLogo } from './EmblemLogo';
import { SCHOOL_IDENTITY } from '../data/schoolData';

interface NavbarProps {
  onOpenPPDB: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenPPDB, activeSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Beranda', href: '#beranda' },
    { label: 'Profil & Legalitas', href: '#identitas' },
    { label: 'Visi & Misi', href: '#visi-misi' },
    { label: 'Pendidik & Tenaga', href: '#pendidik' },
    { label: 'Sarana & Prasarana', href: '#sarana' },
    { label: 'Kegiatan Keagamaan', href: '#kegiatan-keagamaan' },
    { label: 'Kurikulum & Ekskul', href: '#kurikulum-ekskul' },
    { label: 'Prestasi Adiwiyata', href: '#prestasi' },
    { label: 'Kontak & Lokasi', href: '#kontak' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-md border-b-2 border-amber-400">
      {/* Top Notification / Contact Bar (SMKN 1 Tangerang inspired) */}
      <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-blue-950 text-white text-xs border-b border-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-slate-300">
            <span className="flex items-center gap-1.5 hover:text-amber-300 transition-colors">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="hidden sm:inline">Alamat:</span> {SCHOOL_IDENTITY.address}
            </span>
            <a
              href={`tel:${SCHOOL_IDENTITY.phone}`}
              className="flex items-center gap-1.5 hover:text-amber-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Telp: {SCHOOL_IDENTITY.phoneFormatted}</span>
            </a>
            <span className="hidden md:inline text-slate-400">|</span>
            <span className="hidden md:inline text-slate-300">
              NPSN: <strong className="text-amber-300 font-mono">{SCHOOL_IDENTITY.npsn}</strong>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-red-600 font-bold text-white text-[11px] shadow-xs">
              <Award className="w-3 h-3 text-amber-300" /> Akreditasi A
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-600/90 font-bold text-white text-[11px] hidden sm:inline-flex">
              <ShieldCheck className="w-3 h-3 text-emerald-200" /> Adiwiyata Provinsi
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* School Brand / Logo */}
          <a
            href="#beranda"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#beranda');
            }}
            className="flex items-center cursor-pointer group"
          >
            <EmblemLogo size="md" showText={true} />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.slice(0, 7).map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className={`px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-semibold transition-all cursor-pointer ${
                  activeSection === item.href.replace('#', '')
                    ? 'text-blue-900 bg-blue-50 font-bold border-b-2 border-blue-900'
                    : 'text-slate-700 hover:text-blue-900 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* CTA PPDB Button (Yellow & Red Theme) */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              id="btn-nav-ppdb"
              onClick={onOpenPPDB}
              className="relative group overflow-hidden rounded-xl bg-gradient-to-r from-red-600 via-red-600 to-amber-500 p-0.5 shadow-md hover:shadow-lg transition-all cursor-pointer transform hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-[10px] text-xs md:text-sm font-black tracking-wide group-hover:bg-red-700 transition-colors">
                <Sparkles className="w-4 h-4 text-amber-300 animate-spin-slow" />
                <span>PPDB 2026/2027</span>
                <span className="px-1.5 py-0.5 rounded bg-amber-400 text-blue-950 text-[10px] font-black uppercase">
                  Buka
                </span>
              </div>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              id="btn-nav-ppdb-mobile-quick"
              onClick={onOpenPPDB}
              className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold shadow-xs cursor-pointer"
            >
              PPDB 26/27
            </button>
            <button
              id="btn-mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:text-blue-900 hover:bg-slate-100 cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-slate-900 text-white border-b-4 border-amber-400 animate-in slide-in-from-top-4 duration-200"
        >
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            <div className="p-3 mb-3 bg-blue-900/60 rounded-xl border border-blue-700/60 flex items-center justify-between">
              <div>
                <span className="text-xs text-amber-300 font-semibold block">Pendaftaran Online</span>
                <span className="text-sm font-bold text-white">Tahun Pelajaran 2026/2027</span>
              </div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenPPDB();
                }}
                className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-black shadow-md cursor-pointer"
              >
                Daftar Sekarang
              </button>
            </div>

            {navLinks.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className="w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-800 text-slate-200 hover:text-amber-300 transition-colors flex items-center justify-between cursor-pointer"
              >
                <span>{item.label}</span>
                <span className="text-slate-500 text-xs">›</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
