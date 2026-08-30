/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IdentitasSection } from './components/IdentitasSection';
import { VisiMisiSection } from './components/VisiMisiSection';
import { SaranaSection } from './components/SaranaSection';
import { KegiatanKeagamaanSection } from './components/KegiatanKeagamaanSection';
import { KurikulumEkskulSection } from './components/KurikulumEkskulSection';
import { PendidikSection } from './components/PendidikSection';
import { PrestasiSection } from './components/PrestasiSection';
import { Footer } from './components/Footer';
import { RegistrationModal } from './components/RegistrationModal';
import { PhotoLightbox } from './components/PhotoLightbox';
import { Sparkles, Phone, ArrowUp } from 'lucide-react';
import { SCHOOL_IDENTITY } from './data/schoolData';

export default function App() {
  const [isPPDBOpen, setIsPPDBOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Lightbox state
  const [lightbox, setLightbox] = useState<{
    isOpen: boolean;
    imageUrl: string;
    title: string;
    subtitle?: string;
  }>({
    isOpen: false,
    imageUrl: '',
    title: '',
    subtitle: '',
  });

  const handleOpenLightbox = (imageUrl: string, title: string, subtitle?: string) => {
    setLightbox({
      isOpen: true,
      imageUrl,
      title,
      subtitle,
    });
  };

  const handleCloseLightbox = () => {
    setLightbox((prev) => ({ ...prev, isOpen: false }));
  };

  // Scroll listener for active section & back to top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      const sections = [
        'beranda',
        'identitas',
        'visi-misi',
        'pendidik',
        'sarana',
        'kegiatan-keagamaan',
        'kurikulum-ekskul',
        'prestasi',
        'kontak',
      ];

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180 && rect.bottom >= 180) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSarana = () => {
    const el = document.getElementById('sarana');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col selection:bg-amber-400 selection:text-blue-950">
      {/* 1. Header & Navigation (Colors: Royal Blue, Amber Yellow, Crimson Red accent) */}
      <Navbar onOpenPPDB={() => setIsPPDBOpen(true)} activeSection={activeSection} />

      {/* 2. Hero Section (SMKN 1 Tangerang style with school photo in background & PPDB link showcased first) */}
      <HeroSection
        onOpenPPDB={() => setIsPPDBOpen(true)}
        onExploreFacilities={scrollToSarana}
      />

      {/* 3. Section A: Identitas & Legalitas Sekolah */}
      <IdentitasSection />

      {/* 4. Section B & C: Visi, Misi & Nilai Karakter (Buddhis & Sikap Umum) */}
      <VisiMisiSection />

      {/* 5. Section E: Sarana & Prasarana (Side-by-side points with photos + photo replacement) */}
      <SaranaSection onOpenLightbox={handleOpenLightbox} />

      {/* 6. Section H: Kegiatan Unggulan Keagamaan (Side-by-side points with photos) */}
      <KegiatanKeagamaanSection onOpenLightbox={handleOpenLightbox} />

      {/* 7. Section F & G: Kurikulum Merdeka & 14 Ekstrakurikuler */}
      <KurikulumEkskulSection onOpenLightbox={handleOpenLightbox} />

      {/* 8. Section D: Pendidik, Tenaga Kependidikan & Data Siswa */}
      <PendidikSection onOpenPPDB={() => setIsPPDBOpen(true)} />

      {/* 9. Section I: Prestasi Adiwiyata Tingkat Provinsi & Nasional */}
      <PrestasiSection onOpenLightbox={handleOpenLightbox} />

      {/* 10. Footer & Kontak */}
      <Footer onOpenPPDB={() => setIsPPDBOpen(true)} />

      {/* Floating Action Buttons for Mobile / Quick Access */}
      <div className="fixed bottom-5 right-4 sm:right-6 z-40 flex flex-col items-end gap-2.5">
        {/* Floating PPDB Button */}
        <button
          id="btn-floating-ppdb"
          onClick={() => setIsPPDBOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-red-600 to-amber-500 text-white font-extrabold text-xs sm:text-sm shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 cursor-pointer border-2 border-white"
          title="Daftar PPDB 2026/2027"
        >
          <Sparkles className="w-4 h-4 text-amber-200 animate-spin-slow" />
          <span className="font-bold">PPDB 2026/2027</span>
        </button>

        {/* Floating WhatsApp Chat Button */}
        <a
          id="btn-floating-whatsapp"
          href={`https://wa.me/${SCHOOL_IDENTITY.whatsapp}?text=Halo%20Admin%20SD%20Dharma%20Putra%2C%20saya%20ingin%20bertanya%20mengenai%20pendaftaran%20siswa%20baru.`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-all cursor-pointer transform hover:scale-105 border-2 border-white"
          title="Chat WhatsApp SD Dharma Putra"
        >
          <Phone className="w-5 h-5 text-white" />
        </a>

        {/* Back To Top Button */}
        {showScrollTop && (
          <button
            id="btn-scroll-top"
            onClick={scrollToTop}
            className="w-9 h-9 rounded-full bg-blue-950/80 hover:bg-blue-900 text-amber-300 flex items-center justify-center shadow-md cursor-pointer transition-colors backdrop-blur-xs border border-amber-400/40"
            title="Kembali ke Atas"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Interactive Registration Modal */}
      <RegistrationModal
        isOpen={isPPDBOpen}
        onClose={() => setIsPPDBOpen(false)}
      />

      {/* High-Resolution Photo Lightbox */}
      <PhotoLightbox
        isOpen={lightbox.isOpen}
        imageUrl={lightbox.imageUrl}
        title={lightbox.title}
        subtitle={lightbox.subtitle}
        onClose={handleCloseLightbox}
      />
    </div>
  );
}
