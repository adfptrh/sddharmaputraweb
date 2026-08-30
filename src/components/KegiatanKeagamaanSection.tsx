import React, { useState, useRef } from 'react';
import {
  Sparkles,
  MapPin,
  Clock,
  Eye,
  Camera,
  Volume2,
  VolumeX,
  Heart,
  Check
} from 'lucide-react';
import { KEGIATAN_KEAGAMAAN, ActivityItem } from '../data/schoolData';

interface KegiatanKeagamaanSectionProps {
  onOpenLightbox: (imageUrl: string, title: string, subtitle?: string) => void;
}

export const KegiatanKeagamaanSection: React.FC<KegiatanKeagamaanSectionProps> = ({
  onOpenLightbox,
}) => {
  const [activities, setActivities] = useState<ActivityItem[]>(KEGIATAN_KEAGAMAAN);
  const [isPlayingBell, setIsPlayingBell] = useState(false);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [activeUploadId, setActiveUploadId] = useState<string | null>(null);

  // Synthetic meditation bell audio chime generator using Web Audio API
  const playMeditationChime = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(528, ctx.currentTime); // 528 Hz Love/Meditation frequency
      
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(532, ctx.currentTime); // Subtle beat note

      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 3.5);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start();
      osc2.start();
      osc1.stop(ctx.currentTime + 3.5);
      osc2.stop(ctx.currentTime + 3.5);

      setIsPlayingBell(true);
      setTimeout(() => setIsPlayingBell(false), 3500);
    } catch {
      // Audio context fallback
    }
  };

  const handleCustomUploadClick = (activityId: string) => {
    setActiveUploadId(activityId);
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && activeUploadId) {
      const imageUrl = URL.createObjectURL(file);
      setActivities((prev) =>
        prev.map((item) => (item.id === activeUploadId ? { ...item, imageUrl } : item))
      );
      setUploadNotice('Foto kegiatan keagamaan berhasil diperbarui!');
      setTimeout(() => setUploadNotice(null), 3000);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <section id="kegiatan-keagamaan" className="py-16 sm:py-20 bg-white border-b border-slate-200">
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold uppercase tracking-wider mb-2">
            Bagian H • Pendidikan Spiritual & Kebajikan
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-blue-950 tracking-tight">
            Kegiatan Unggulan Keagamaan
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Pembiasaan doa, meditasi harian, dan perayaan hari besar Buddhis dengan foto dokumentasi di sebelah setiap poin kegiatan.
          </p>
          <div className="w-20 h-1.5 bg-gradient-to-r from-blue-700 via-amber-400 to-red-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Ambient Bell Play Button Bar */}
        <div className="mb-10 max-w-2xl mx-auto bg-gradient-to-r from-blue-950 to-blue-900 text-white rounded-2xl p-4 sm:p-5 shadow-lg border-2 border-amber-400 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-blue-950 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-amber-300">Suasana Meditasi Hening Siswa</h4>
              <p className="text-xs text-blue-200">
                Siswa dibiasakan meditasi di kelas diiringi lonceng kedamaian.
              </p>
            </div>
          </div>
          <button
            onClick={playMeditationChime}
            className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-2 cursor-pointer shadow transition-all shrink-0"
          >
            {isPlayingBell ? (
              <>
                <Volume2 className="w-4 h-4 animate-bounce text-amber-300" />
                <span>Genta Berbunyi...</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 text-amber-300" />
                <span>Dengarkan Lonceng Meditasi</span>
              </>
            )}
          </button>
        </div>

        {/* Upload Alert */}
        {uploadNotice && (
          <div className="mb-6 max-w-lg mx-auto bg-emerald-50 border border-emerald-300 text-emerald-800 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-sm">
            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{uploadNotice}</span>
          </div>
        )}

        {/* 11 KEGIATAN: SIDE-BY-SIDE PER POINT WITH PHOTO NEXT TO IT */}
        <div className="space-y-6">
          {activities.map((activity, index) => {
            const isReversed = index % 2 === 1;

            return (
              <div
                key={activity.id}
                id={`activity-item-${activity.id}`}
                className="bg-slate-50 hover:bg-white rounded-2xl border-2 border-slate-200 hover:border-blue-800 shadow-xs hover:shadow-md transition-all overflow-hidden p-4 sm:p-6"
              >
                <div
                  className={`flex flex-col md:flex-row items-center gap-6 lg:gap-8 ${
                    isReversed ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Point Information (Deskripsi di Satu Sisi) */}
                  <div className="w-full md:w-1/2 space-y-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="w-7 h-7 rounded-lg bg-red-600 text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                        {index + 1}
                      </span>
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-red-600" /> {activity.location}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl md:text-2xl font-black text-blue-950">
                      {activity.name}
                    </h3>

                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                      {activity.description}
                    </p>

                    {activity.schedule && (
                      <div className="bg-blue-50/80 rounded-xl p-3 border border-blue-200 text-xs text-blue-950 flex items-center gap-2">
                        <Clock className="w-4 h-4 text-blue-800 shrink-0" />
                        <span className="font-semibold">{activity.schedule}</span>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center gap-2.5 pt-2">
                      <button
                        onClick={() =>
                          onOpenLightbox(activity.imageUrl, activity.name, activity.description)
                        }
                        className="px-3.5 py-2 rounded-xl bg-blue-900 hover:bg-blue-950 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
                      >
                        <Eye className="w-3.5 h-3.5 text-amber-300" />
                        <span>Lihat Foto Penuh</span>
                      </button>

                      <button
                        onClick={() => handleCustomUploadClick(activity.id)}
                        className="px-3 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
                        title="Unggah foto kegiatan Anda"
                      >
                        <Camera className="w-3.5 h-3.5 text-slate-600" />
                        <span>Ganti Foto</span>
                      </button>
                    </div>
                  </div>

                  {/* Photo at the side (Foto di Sebelahnya) */}
                  <div className="w-full md:w-1/2">
                    <div
                      className="relative rounded-xl overflow-hidden shadow-md group cursor-pointer aspect-video bg-slate-900 border border-slate-300"
                      onClick={() =>
                        onOpenLightbox(activity.imageUrl, activity.name, activity.description)
                      }
                    >
                      <img
                        src={activity.imageUrl}
                        alt={`Foto ${activity.name}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10 opacity-70 group-hover:opacity-40 transition-opacity" />

                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                        <span className="font-semibold drop-shadow-md bg-black/60 px-2.5 py-1 rounded-md backdrop-blur-xs">
                          {activity.name}
                        </span>
                        <span className="p-1.5 rounded-md bg-amber-400 text-blue-950 font-bold shadow-md">
                          <Sparkles className="w-3 h-3 text-red-600" />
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
