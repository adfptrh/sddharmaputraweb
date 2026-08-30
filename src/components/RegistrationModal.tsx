import React, { useState } from 'react';
import { X, CheckCircle2, Send, Download, Phone, Calendar, User, BookOpen, AlertCircle, FileText } from 'lucide-react';
import { SCHOOL_IDENTITY, PPDB_INFO } from '../data/schoolData';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    studentName: '',
    nik: '',
    gender: 'Laki-laki',
    birthPlace: 'Tangerang',
    birthDate: '2019-05-12',
    targetGrade: 'Kelas 1 SD',
    parentName: '',
    parentPhone: '',
    parentJob: '',
    address: '',
    religion: 'Buddha',
    previousSchool: 'TK Dharma Putra',
    notes: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [registrationCode, setRegistrationCode] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = `DP-PPDB-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setRegistrationCode(randomCode);
    setIsSubmitted(true);
  };

  const handleWhatsAppSend = () => {
    const text = encodeURIComponent(
      `*FORMULIR PPDB ONLINE SD DHARMA PUTRA TANGERANG*\n` +
      `No. Registrasi: *${registrationCode}*\n\n` +
      `• Nama Calon Siswa: ${formData.studentName}\n` +
      `• NIK: ${formData.nik || '-'}\n` +
      `• Jenis Kelamin: ${formData.gender}\n` +
      `• Tempat/Tgl Lahir: ${formData.birthPlace}, ${formData.birthDate}\n` +
      `• Mendaftar Ke: ${formData.targetGrade}\n` +
      `• Asal Sekolah/TK: ${formData.previousSchool || '-'}\n` +
      `• Nama Orang Tua/Wali: ${formData.parentName}\n` +
      `• No. Telp/WA Orang Tua: ${formData.parentPhone}\n` +
      `• Alamat Domisili: ${formData.address}\n\n` +
      `Mohon informasi tindak lanjut verifikasi berkas dan jadwal tes pemetaan. Terima kasih Admin SD Dharma Putra.`
    );
    window.open(`https://wa.me/${SCHOOL_IDENTITY.whatsapp}?text=${text}`, '_blank');
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      studentName: '',
      nik: '',
      gender: 'Laki-laki',
      birthPlace: 'Tangerang',
      birthDate: '2019-05-12',
      targetGrade: 'Kelas 1 SD',
      parentName: '',
      parentPhone: '',
      parentJob: '',
      address: '',
      religion: 'Buddha',
      previousSchool: '',
      notes: '',
    });
  };

  return (
    <div
      id="ppdb-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center bg-blue-950/80 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="ppdb-modal-container"
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border-2 border-amber-400/80 overflow-hidden my-auto max-h-[92vh] flex flex-col animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Blue, Yellow & Red Accents */}
        <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-950 p-5 sm:p-6 text-white border-b-4 border-amber-400 relative">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-600 text-white text-xs font-bold uppercase tracking-wider mb-2 shadow-xs">
                Penerimaan Peserta Didik Baru (PPDB)
              </div>
              <h3 className="text-xl sm:text-2xl font-black tracking-tight text-amber-300">
                Pendaftaran Siswa Baru TP {PPDB_INFO.academicYear}
              </h3>
              <p className="text-xs sm:text-sm text-blue-100 mt-1">
                SD Dharma Putra Tangerang • Akreditasi A • Sekolah Adiwiyata
              </p>
            </div>
            <button
              id="close-ppdb-modal"
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-red-600 text-white transition-colors cursor-pointer shrink-0"
              title="Tutup Formulir"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-6">
          {!isSubmitted ? (
            <form id="ppdb-registration-form" onSubmit={handleSubmit} className="space-y-5">
              {/* Notice Card */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex items-start gap-3 text-amber-900 text-xs sm:text-sm">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Periode Pendaftaran:</span> {PPDB_INFO.registrationStart} s/d {PPDB_INFO.registrationEnd}.
                  <p className="text-amber-800 text-xs mt-0.5">
                    {PPDB_INFO.feeNote}. Kuota terbatas untuk {PPDB_INFO.targetQuota}.
                  </p>
                </div>
              </div>

              {/* Data Calon Siswa */}
              <div>
                <h4 className="text-sm font-bold text-blue-950 uppercase tracking-wider flex items-center gap-2 mb-3 pb-1 border-b border-slate-200">
                  <User className="w-4 h-4 text-amber-500" /> Data Calon Siswa
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Nama Lengkap Calon Siswa <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="input-student-name"
                      type="text"
                      required
                      placeholder="Contoh: Ananda Wijaya"
                      value={formData.studentName}
                      onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      NIK / No. KK Calon Siswa
                    </label>
                    <input
                      id="input-nik"
                      type="text"
                      placeholder="16 digit NIK"
                      value={formData.nik}
                      onChange={(e) => setFormData({ ...formData, nik: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Jenis Kelamin <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="select-gender"
                      value={formData.gender}
                      onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white"
                    >
                      <option value="Laki-laki">Laki-laki</option>
                      <option value="Perempuan">Perempuan</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Tempat Lahir <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="input-birth-place"
                      type="text"
                      required
                      placeholder="Kota Lahir"
                      value={formData.birthPlace}
                      onChange={(e) => setFormData({ ...formData, birthPlace: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Tanggal Lahir <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="input-birth-date"
                      type="date"
                      required
                      value={formData.birthDate}
                      onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Mendaftar untuk Tingkat <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="select-grade"
                      value={formData.targetGrade}
                      onChange={(e) => setFormData({ ...formData, targetGrade: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white font-medium text-blue-900"
                    >
                      <option value="Kelas 1 SD">Kelas 1 SD (Peserta Didik Baru)</option>
                      <option value="Pindahan Kelas 2">Pindahan Kelas 2 SD</option>
                      <option value="Pindahan Kelas 3">Pindahan Kelas 3 SD</option>
                      <option value="Pindahan Kelas 4">Pindahan Kelas 4 SD</option>
                      <option value="Pindahan Kelas 5">Pindahan Kelas 5 SD</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Asal Sekolah / TK
                    </label>
                    <input
                      id="input-prev-school"
                      type="text"
                      placeholder="Contoh: TK Dharma Putra / TK Lainnya"
                      value={formData.previousSchool}
                      onChange={(e) => setFormData({ ...formData, previousSchool: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>
              </div>

              {/* Data Orang Tua / Wali */}
              <div>
                <h4 className="text-sm font-bold text-blue-950 uppercase tracking-wider flex items-center gap-2 mb-3 pb-1 border-b border-slate-200">
                  <Phone className="w-4 h-4 text-red-500" /> Data Orang Tua / Wali
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Nama Orang Tua / Wali <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="input-parent-name"
                      type="text"
                      required
                      placeholder="Nama Ayah/Ibu/Wali"
                      value={formData.parentName}
                      onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      No. WhatsApp / HP Aktif <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="input-parent-phone"
                      type="tel"
                      required
                      placeholder="Contoh: 081234567890"
                      value={formData.parentPhone}
                      onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Alamat Tempat Tinggal Sekarang <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="input-address"
                      required
                      rows={2}
                      placeholder="Jl., RT/RW, Kelurahan, Kecamatan, Kota Tangerang"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  id="btn-submit-ppdb"
                  className="flex-1 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" /> Simpan & Lanjutkan Pendaftaran
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="sm:w-auto px-5 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Batal
                </button>
              </div>
            </form>
          ) : (
            /* Success / Confirmation Screen */
            <div className="text-center py-4 space-y-5 animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h4 className="text-2xl font-black text-blue-950">
                  Pendaftaran Berhasil Dikirim!
                </h4>
                <p className="text-slate-600 text-sm mt-1">
                  Terima kasih, formulir data calon siswa SD Dharma Putra telah tersimpan di sistem.
                </p>
              </div>

              {/* Registration Card */}
              <div className="bg-gradient-to-br from-blue-50 via-amber-50 to-red-50 border-2 border-blue-200 rounded-2xl p-5 text-left space-y-3">
                <div className="flex justify-between items-center pb-3 border-b border-blue-200/80">
                  <span className="text-xs font-bold uppercase text-blue-900">Kode Registrasi Resmi</span>
                  <span className="px-3 py-1 bg-blue-900 text-amber-300 font-mono font-bold text-sm rounded-lg shadow-xs">
                    {registrationCode}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-slate-500">Nama Siswa:</span>
                    <p className="font-bold text-slate-800">{formData.studentName}</p>
                  </div>
                  <div>
                    <span className="text-slate-500">Tingkat Kelas:</span>
                    <p className="font-bold text-blue-900">{formData.targetGrade}</p>
                  </div>
                  <div>
                    <span className="text-slate-500">Orang Tua / Wali:</span>
                    <p className="font-bold text-slate-800">{formData.parentName}</p>
                  </div>
                  <div>
                    <span className="text-slate-500">WhatsApp Aktif:</span>
                    <p className="font-bold text-slate-800">{formData.parentPhone}</p>
                  </div>
                </div>

                <div className="bg-white/80 rounded-lg p-2.5 text-[11px] text-slate-600 border border-slate-200">
                  📌 <strong>Tahap Selanjutnya:</strong> Harap simpan nomor registrasi di atas dan kirimkan konfirmasi melalui WhatsApp Panitia PPDB untuk verifikasi berkas (Fotokopi Akta Lahir, Kartu Keluarga, dan KTP Orang Tua).
                </div>
              </div>

              {/* WhatsApp & Download Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  id="btn-whatsapp-confirm"
                  onClick={handleWhatsAppSend}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-5 rounded-xl shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <Phone className="w-4 h-4" /> Konfirmasi ke WA Panitia PPDB
                </button>
                <button
                  onClick={() => window.print()}
                  className="px-5 py-3 rounded-xl border border-blue-300 bg-blue-50 text-blue-900 font-semibold hover:bg-blue-100 flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Download className="w-4 h-4" /> Cetak Bukti
                </button>
              </div>

              <div className="pt-2">
                <button
                  onClick={handleReset}
                  className="text-xs text-slate-500 hover:text-blue-900 underline cursor-pointer"
                >
                  Daftarkan calon siswa lain
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
