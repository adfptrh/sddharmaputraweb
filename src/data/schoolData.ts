export interface FacilityItem {
  id: string;
  name: string;
  category: 'Akademik' | 'Spiritual' | 'Olahraga' | 'Pendukung' | 'Sanitasi';
  description: string;
  details?: string;
  imageUrl: string;
}

export interface TeacherItem {
  id: string;
  name: string;
  role: string;
  category: 'Pimpinan' | 'Guru Kelas' | 'Guru Mapel' | 'Tenaga Kependidikan';
  education?: string;
  avatarUrl: string;
}

export interface ActivityItem {
  id: string;
  name: string;
  location: string;
  description: string;
  schedule?: string;
  imageUrl: string;
}

export interface EkskulItem {
  id: string;
  name: string;
  category: 'Kesenian & Bahasa' | 'Olahraga' | 'Akademik & Karakter';
  description: string;
  iconName: string;
  imageUrl: string;
}

export const SCHOOL_IDENTITY = {
  name: 'SD DHARMA PUTRA',
  fullName: 'Sekolah Dasar Dharma Putra Tangerang',
  address: 'JL. OTTO ISKANDARDINATA NO.80 TANGERANG',
  city: 'Kota Tangerang, Banten',
  coordinates: '-6.171111739572855, 106.62511391337411',
  mapsUrl: 'https://maps.app.goo.gl/aNWgVvPKPtLosypg7',
  npsn: '20607028',
  status: 'Sekolah Swasta',
  establishmentPermitNo: '1738/BPD/84',
  establishmentDate: '19 April 1984',
  accreditation: 'A',
  landArea: '1200 m²',
  phone: '0215525277',
  phoneFormatted: '(021) 552-5277',
  fax: '02155767066',
  faxFormatted: '(021) 5576-7066',
  curriculum: 'Kurikulum Merdeka',
  email: 'sd.dharmaputra.tng@gmail.com',
  whatsapp: '6281288991984',
  heroImage: '/src/assets/images/sd_dharma_hero_1788101733076.jpg',
  cetyaImage: '/src/assets/images/school_cetya_1788101751580.jpg',
  greenhouseImage: '/src/assets/images/green_house_school_1788101766387.jpg',
};

export const VISI_MISI = {
  visi: 'Terwujudnya Peserta didik yang beriman, Berprestasi, berkarakter delapan dimensi, berbudaya, dan peduli lingkungan.',
  misi: [
    {
      no: 1,
      text: 'Melaksanakan kegiatan keagamaan dengan mengamalkan Buddha Dharma secara kondusif dan berkesinambungan.',
      highlight: 'Pengamalan Buddha Dharma',
    },
    {
      no: 2,
      text: 'Melaksanakan kegiatan doa dan renungan bersama untuk membentuk siswa berbudi pekerti luhur.',
      highlight: 'Budi Pekerti Luhur',
    },
    {
      no: 3,
      text: 'Menyelenggarakan pengembangan diri siswa sesuai dengan minat, bakat, dan potensi yang dimiliki berwawasan lingkungan.',
      highlight: 'Pengembangan Minat & Bakat',
    },
    {
      no: 4,
      text: 'Melaksanakan pembelajaran berkarakter sesuai dengan delapan dimensi profil lulusan.',
      highlight: 'Delapan Dimensi Profil Lulusan',
    },
    {
      no: 5,
      text: 'Menciptakan sekolah yang kondusif, asri, rindang, tenang, aman, dan nyaman.',
      highlight: 'Lingkungan Sekolah Asri & Nyaman',
    },
    {
      no: 6,
      text: 'Mendukung program-program Pemerintah dalam memajukan pendidikan, budaya, dan ketrampilan.',
      highlight: 'Sinergi Program Pemerintah',
    },
  ],
};

export const NILAI_KARAKTER = {
  buddhis: [
    {
      title: 'Cinta Kasih dan Belas Kasih',
      pali: 'Metta – Karuna',
      description: 'Menumbuhkan kepedulian tulus dan rasa belas kasih tanpa pamrih kepada seluruh makhluk hidup di lingkungan sekolah dan masyarakat.',
      color: 'from-blue-600 to-indigo-700',
    },
    {
      title: 'Kemoralan',
      pali: 'Sila',
      description: 'Menjaga tutur kata, pikiran, dan tindakan yang santun sesuai kaidah moral serta nilai-nilai luhur Pancasila Buddhis.',
      color: 'from-amber-500 to-yellow-600',
    },
    {
      title: 'Empati dan Suka-cita',
      pali: 'Mudhita – Upekha',
      description: 'Turut bergembira atas keberhasilan dan kebahagiaan sesama teman serta senantiasa memelihara batin yang seimbang dan lapang dada.',
      color: 'from-blue-700 to-blue-900',
    },
    {
      title: 'Malu Berbuat Jahat & Takut Akibatnya',
      pali: 'Hiri – Ottapa',
      description: 'Memiliki kesadaran moral tinggi untuk selalu menolak perbuatan tercela dan bertanggung jawab atas setiap konsekuensi perbuatan.',
      color: 'from-rose-600 to-red-700',
    },
    {
      title: 'Kesabaran',
      pali: 'Khanti',
      description: 'Tangguh, tekun, dan sabar dalam menghadapi proses belajar, tantangan hidup, serta dinamika pergaulan sehari-hari.',
      color: 'from-amber-600 to-orange-600',
    },
    {
      title: 'Kesadaran Penuh',
      pali: 'Sati',
      description: 'Melatih konsentrasi, perhatian penuh saat belajar, berbicara, dan bermeditasi agar senantiasa sadar dan bijaksana.',
      color: 'from-cyan-600 to-blue-700',
    },
  ],
  umum: [
    { name: 'Religius', desc: 'Menjalankan ibadah dan ajaran agama secara taat dan bersungguh-sungguh.' },
    { name: 'Jujur', desc: 'Lurus hati, tidak berbohong, dan menjunjung integritas dalam belajar.' },
    { name: 'Disiplin', desc: 'Tepat waktu, taat tata tertib, dan konsisten mematuhi aturan sekolah.' },
    { name: 'Tanggung Jawab', desc: 'Menjalankan setiap tugas dan kewajiban belajar dengan sungguh-sungguh.' },
    { name: 'Gotong Royong', desc: 'Bekerja sama, tolong menolong, dan memupuk kerukunan antarsesama.' },
    { name: 'Mandiri', desc: 'Mampu mengurus keperluan diri dan percaya diri dalam menyelesaikan tugas.' },
    { name: 'Santun', desc: 'Berbahasa halus, menghormati guru, orang tua, dan teman sebaya.' },
    { name: 'Sopan', desc: 'Menunjukkan tingkah laku yang terhormat dan ramah di mana pun berada.' },
    { name: 'Peduli Lingkungan', desc: 'Menjaga kebersihan, memilah sampah, dan merawat tanaman sekolah Adiwiyata.' },
  ],
};

export const TEACHERS_AND_STAFF: TeacherItem[] = [
  {
    id: 'ks-1',
    name: 'Mulyani, S.Pd.',
    role: 'Kepala Sekolah',
    category: 'Pimpinan',
    education: 'S1 Pendidikan',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'kurik-1',
    name: 'Nuri Rahmawati, S.Pd.',
    role: 'Sie Kurikulum & Guru Kelas IV A',
    category: 'Pimpinan',
    education: 'S1 Pendidikan',
    avatarUrl: 'https://images.unsplash.com/photo-1580894732470-38e55273f32e?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'kesis-1',
    name: 'Sri Multianingsih, S.Ag.',
    role: 'Sie Kesiswaan & Guru Agama Buddha',
    category: 'Pimpinan',
    education: 'S1 Agama Buddha',
    avatarUrl: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'gk-1a',
    name: 'Puji Astuti, S.Pd.',
    role: 'Guru Kelas I A',
    category: 'Guru Kelas',
    education: 'S1 Pendidikan Guru Sekolah Dasar',
    avatarUrl: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'gk-1b',
    name: 'Natalia Tuti Minarti, A.Md.',
    role: 'Guru Kelas I B',
    category: 'Guru Kelas',
    education: 'A.Md Pendidikan',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'gk-2a',
    name: 'Endy Satya, S.Pd.',
    role: 'Guru Kelas II A',
    category: 'Guru Kelas',
    education: 'S1 Pendidikan',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'gk-2b',
    name: 'Juanti, S.Ag.',
    role: 'Guru Kelas II B',
    category: 'Guru Kelas',
    education: 'S1 Agama',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'gk-3a',
    name: 'Noviyanti, S.Pd.',
    role: 'Guru Kelas III A',
    category: 'Guru Kelas',
    education: 'S1 Pendidikan',
    avatarUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'gk-3b',
    name: 'Meta Ratnasanti, S.Pd.',
    role: 'Guru Kelas III B',
    category: 'Guru Kelas',
    education: 'S1 Pendidikan',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'gk-4a',
    name: 'Nuri Rahmawati, S.Pd.',
    role: 'Guru Kelas IV A',
    category: 'Guru Kelas',
    education: 'S1 Pendidikan',
    avatarUrl: 'https://images.unsplash.com/photo-1580894732470-38e55273f32e?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'gk-4b',
    name: 'Heri Dhika, S.Ag.',
    role: 'Guru Kelas IV B',
    category: 'Guru Kelas',
    education: 'S1 Agama',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'gk-5a',
    name: 'Ananda, S.Pd.',
    role: 'Guru Kelas V A',
    category: 'Guru Kelas',
    education: 'S1 Pendidikan',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'gk-5b',
    name: 'Irma Wahyuretnaningrum, S.Pd.',
    role: 'Guru Kelas V B',
    category: 'Guru Kelas',
    education: 'S1 Pendidikan',
    avatarUrl: 'https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'gk-6a',
    name: 'Rita Siwi Hastuti, S.Pd.',
    role: 'Guru Kelas VI A',
    category: 'Guru Kelas',
    education: 'S1 Pendidikan',
    avatarUrl: 'https://images.unsplash.com/photo-1580894742597-87bc8789db3d?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'gk-6b',
    name: 'Ratna Fitriyanti, S.Pd.',
    role: 'Guru Kelas VI B',
    category: 'Guru Kelas',
    education: 'S1 Pendidikan',
    avatarUrl: 'https://images.unsplash.com/photo-1590650516494-0c8e4a4dd67e?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'gk-6c',
    name: 'Sanyoto, SE.',
    role: 'Guru Kelas VI C',
    category: 'Guru Kelas',
    education: 'Sarjana Ekonomi & Pendidik',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'g-pjok',
    name: 'Mardikem, S.Pd.',
    role: 'Guru PJOK (Pendidikan Jasmani)',
    category: 'Guru Mapel',
    education: 'S1 Olahraga & Kesehatan',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'g-ing',
    name: 'Intan, S.Pd.',
    role: 'Guru Bahasa Inggris',
    category: 'Guru Mapel',
    education: 'S1 Pendidikan Bahasa Inggris',
    avatarUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'g-mandarin',
    name: 'Pengajar Bahasa Mandarin',
    role: 'Guru Bahasa Mandarin',
    category: 'Guru Mapel',
    education: 'Pendidikan Bahasa Mandarin',
    avatarUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'g-it',
    name: 'Vera, S.Pd.',
    role: 'Guru Informatika (TIK / Komputer)',
    category: 'Guru Mapel',
    education: 'S1 Pendidikan Teknologi Informasi',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'g-ingcon',
    name: 'Sunardi, S.Pd.',
    role: 'Guru Bhs. Inggris (Conversation)',
    category: 'Guru Mapel',
    education: 'S1 Bahasa Inggris Terapan',
    avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'staf-tu',
    name: 'Mey Sri Maryanti',
    role: 'Tata Usaha (TU)',
    category: 'Tenaga Kependidikan',
    education: 'Administrasi Sekolah',
    avatarUrl: 'https://images.unsplash.com/photo-1573497491208-6b1acb260507?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'staf-perpus',
    name: 'Triyani',
    role: 'Kepala Perpustakaan',
    category: 'Tenaga Kependidikan',
    education: 'Ilmu Perpustakaan & Literasi',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
  },
];

export const FACILITIES_DATA: FacilityItem[] = [
  {
    id: 'ruang-kelas',
    name: 'Ruang Kelas ber-AC (13 Ruang)',
    category: 'Akademik',
    description: '13 unit ruang kelas yang nyaman, bersih, dan berhawa sejuk dilengkapi pendingin udara (AC), proyektor multimedia, ventilasi memadai, serta furnitur ergonomis untuk mendukung fokus belajar optimal.',
    details: 'Kapasitas 25-30 siswa per kelas, pencahayaan alami standar kesehatan, papan tulis magnetik & smart screen.',
    imageUrl: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ruang-kepsek',
    name: 'Ruang Kepala Sekolah',
    category: 'Pendukung',
    description: 'Ruang pimpinan sekolah yang representatif untuk koordinasi kelembagaan, pertemuan komite sekolah, supervisi guru, serta penerimaan tamu dinas dan orang tua siswa.',
    details: 'Dilengkapi fasilitas rapat pimpinan, dokumen legalitas, dan display piala kejuaraan sekolah.',
    imageUrl: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ruang-guru',
    name: 'Ruang Guru',
    category: 'Pendukung',
    description: 'Ruang kerja bersama para pendidik yang luas dan ber-AC, dilengkapi meja kerja personal, area diskusi kurikulum, dispenser, dan jaringan internet berkecepatan tinggi.',
    details: 'Pusat perencanaan pembelajaran Kurikulum Merdeka dan koordinasi evaluasi berkala guru.',
    imageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ruang-uks',
    name: 'Ruang UKS (Usaha Kesehatan Sekolah)',
    category: 'Pendukung',
    description: 'Fasilitas pertolongan pertama kesehatan siswa dengan tempat tidur medis bersih, lemari obat standar Puskesmas, pengukur tinggi/berat badan, dan tenaga pembina kesehatan.',
    details: 'Siap melayani pertolongan pertama pada kecelakaan/sakit ringan dan penyuluhan pola hidup sehat.',
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'perpustakaan',
    name: 'Perpustakaan Sekolah',
    category: 'Akademik',
    description: 'Pusat literasi ramah anak dengan ribuan koleksi buku fiksi, non-fiksi, ensiklopedia sains, referensi agama Buddha, ruang baca karpet santai, dan katalog komputer.',
    details: 'Suasana tenang dengan pencahayaan hangat untuk menumbuhkan kecintaan membaca sejak dini.',
    imageUrl: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'lab-komputer',
    name: 'Laboratorium Komputer',
    category: 'Akademik',
    description: 'Laboratorium teknologi informasi modern dengan puluhan unit PC mutakhir, koneksi internet serat optik, pendingin ruangan, dan perangkat pembelajaran coding dasar/informatika.',
    details: 'Mendukung pembelajaran TIK, ANBK (Asesmen Nasional), dan literasi digital siswa.',
    imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'cetya',
    name: 'Cetya (Ruang Ibadah & Meditasi)',
    category: 'Spiritual',
    description: 'Ruang ibadah vihara/cetya Buddhis yang hening dan agung di dalam sekolah. Tempat pelaksanaan Pujabhakti pagi terjadwal, meditasi harian, pembacaan paritta, dan pembinaan kebajikan moral siswa.',
    details: 'Dilengkapi Rupang Buddha suci berbalut keemasan, altar persembahan bunga teratai, dupa, dan matras meditasi hening.',
    imageUrl: '/src/assets/images/school_cetya_1788101751580.jpg',
  },
  {
    id: 'lapangan-olahraga',
    name: 'Lapangan Olahraga Serbaguna',
    category: 'Olahraga',
    description: 'Lapangan terbuka sekolah beralas cor rata dan aman untuk kegiatan upacara bendera, apel pagi, senam bersama, futsal, dan kegiatan olahraga jasmani siswa.',
    details: 'Berada di area sentral sekolah dengan sirkulasi udara bebas dan garis lapangan multi-fungsi.',
    imageUrl: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'lapangan-basket',
    name: 'Lapangan & Ring Basket',
    category: 'Olahraga',
    description: 'Area olahraga bola basket lengkap dengan ring standar siswa sekolah dasar, garis tembak tiga angka, dan area dribbling untuk melatih ketangkasan motorik siswa.',
    details: 'Digunakan rutin untuk jam PJOK dan latihan ekstrakurikuler basket.',
    imageUrl: 'https://images.unsplash.com/photo-1519766304817-4f37bda74a29?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'taman-sekolah',
    name: 'Taman Sekolah Asri (Adiwiyata)',
    category: 'Pendukung',
    description: 'Area taman hijau dengan pepohonan rindang, bunga warna-warni, rumput tertata, dan tempat duduk siswa. Menciptakan udara segar dan lingkungan belajar yang ramah anak.',
    details: 'Bagian dari komitmen sekolah Adiwiyata dalam menghadirkan ekosistem sekolah ramah lingkungan.',
    imageUrl: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ruang-tunggu-ortu',
    name: 'Tempat Menunggu (Orang Tua / Penjemput)',
    category: 'Pendukung',
    description: 'Area tunggu yang teduh, nyaman, dan beratap bagi para orang tua atau penjemput siswa dengan deretan kursi bersih, pengawasan satpam, dan lokasi dekat gerbang utama.',
    details: 'Menjaga ketertiban sirkulasi dan keamanan saat jam kedatangan maupun kepulangan siswa.',
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'pos-satpam',
    name: 'Pos Satpam & Keamanan 24 Jam',
    category: 'Pendukung',
    description: 'Pos jaga di gerbang depan dengan petugas keamanan profesional, pemantauan CCTV, buku tamu tertib, dan prosedur penerimaan tamu yang ketat.',
    details: 'Menjamin keselamatan seluruh warga sekolah dari akses pihak luar yang tidak berkepentingan.',
    imageUrl: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'green-house',
    name: 'Green House Pembelajaran Tanaman',
    category: 'Akademik',
    description: 'Rumah kaca edukasi botani tempat siswa mempraktikkan pembibitan tanaman, hidroponik, budidaya tanaman obat keluarga (TOGA), dan pembelajaran cinta bumi Adiwiyata.',
    details: 'Didukung sistem penyiraman ramah lingkungan dan media tanam organik karya siswa.',
    imageUrl: '/src/assets/images/green_house_school_1788101766387.jpg',
  },
  {
    id: 'kantin-sekolah',
    name: 'Kantin Sekolah Bersih & Sehat',
    category: 'Pendukung',
    description: 'Kantin terpadu yang higienis, menyajikan aneka makanan dan minuman bergizi, bebas pengawet berbahaya, serta diawasi kebersihannya oleh tim kesehatan sekolah.',
    details: 'Dilengkapi meja makan tertata rapi, wastafel cuci tangan dengan sabun, dan tempat pemilahan sampah.',
    imageUrl: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'warung-suju',
    name: 'Warung Suju (Kantin Kejujuran)',
    category: 'Spiritual',
    description: 'Inovasi sarana pembentukan karakter moral siswa, di mana siswa mengambil jajanan atau alat tulis sendiri dan membayar serta mengambil kembalian secara jujur tanpa penjaga.',
    details: 'Mengimplementasikan nilai Buddhis Hiri-Ottapa (malu berbuat curang) dan Sila secara nyata.',
    imageUrl: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'wc-putra',
    name: 'Toilet / WC Siswa Putra',
    category: 'Sanitasi',
    description: 'Kamar mandi dan toilet khusus siswa laki-laki dengan urinoir modern, kloset bersih, ventilasi baik, sabun cuci tangan, dan pasokan air bersih melimpah.',
    details: 'Dibersihkan berkala setiap hari demi menjaga higienitas dan kesehatan siswa.',
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'wc-putri',
    name: 'Toilet / WC Siswa Putri',
    category: 'Sanitasi',
    description: 'Kamar mandi dan toilet khusus siswa perempuan dengan bilik tertutup higienis, cermin bersih, tempat sampah tertutup, dan sanitasi yang terjaga rapi.',
    details: 'Terpisah secara jelas dan privat untuk menjaga kenyamanan dan kesantunan siswa perempuan.',
    imageUrl: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80',
  },
];

export const KEGIATAN_KEAGAMAAN: ActivityItem[] = [
  {
    id: 'doa-meditasi-lapangan',
    name: 'Doa dan Meditasi Pagi di Lapangan',
    location: 'Lapangan Utama Sekolah',
    description: 'Dilaksanakan serentak oleh seluruh siswa dan bapak/ibu guru sebelum memulai proses belajar mengajar untuk menenangkan pikiran, memancarkan cinta kasih (Metta), dan menumbuhkan rasa syukur.',
    schedule: 'Setiap Hari Senin & Hari Tertentu Pukul 06.45 - 07.15 WIB',
    imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'pujabhakti-cetya',
    name: 'Pujabhakti Pagi di Cetya',
    location: 'Cetya Dharma Putra',
    description: 'Pelaksanaan ibadah terjadwal secara bergiliran per tingkatan kelas. Siswa melafalkan Namaskara, membaca Paritta suci, dan mendengarkan Dhammadesana singkat dari guru pembina.',
    schedule: 'Terjadwal rutin per kelas setiap pagi',
    imageUrl: '/src/assets/images/school_cetya_1788101751580.jpg',
  },
  {
    id: 'meditasi-setelah-istirahat',
    name: 'Meditasi Setelah Istirahat Kelas',
    location: 'Masing-masing Ruang Kelas',
    description: 'Setelah jam istirahat yang aktif, siswa diajak duduk hening di dalam kelas diiringi alunan musik meditasi instrumental menyejukkan batin untuk mengembalikan fokus belajar sesi siang.',
    schedule: 'Setiap Hari pukul 10.00 WIB (durasi 5 - 10 menit)',
    imageUrl: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'doa-meditasi-pulang',
    name: 'Doa dan Meditasi Sebelum Pulang',
    location: 'Masing-masing Ruang Kelas',
    description: 'Penutupan kegiatan belajar dengan doa syukur, perenungan atas perbuatan baik yang telah dilakukan sepanjang hari, serta harapan keselamatan perjalanan pulang ke rumah.',
    schedule: 'Menjelang bel pulang sekolah setiap hari',
    imageUrl: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'kunjungan-vihara',
    name: 'Kunjungan dan Belajar di Vihara',
    location: 'Vihara Terpilih di Wilayah Tangerang & Banten',
    description: 'Kegiatan edukasi spiritual luar sekolah di mana para siswa berinteraksi langsung dengan para Bhikkhu/Sangha, mempelajari sejarah arsitektur vihara, dan mempraktikkan etika berziarah.',
    schedule: 'Program Semesteran / Tematik Keagamaan',
    imageUrl: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'asadha-puja',
    name: 'Peringatan Hari Asadha Puja',
    location: 'Aula & Cetya Dharma Putra',
    description: 'Memperingati khotbah pertama Sang Buddha (Dhammacakkappavattana Sutta) mengenai Empat Kesunyataan Mulia dan Jalan Mulia Berunsur Delapan kepada lima orang pertapa.',
    schedule: 'Bulan Asadha (Juli - Agustus tahunan)',
    imageUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'kathina',
    name: 'Acara Kathina (Masa Berdana Jubah)',
    location: 'Cetya & Lingkungan Sekolah',
    description: 'Momen penuh berkah di mana siswa dan orang tua diajak menanam kebajikan dengan berdana perlengkapan jubah, obat-obatan, dan kebutuhan pokok kepada anggota Sangha.',
    schedule: 'Bulan Oktober - November setelah masa Vassa',
    imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'magha-puja',
    name: 'Peringatan Hari Magha Puja',
    location: 'Cetya Dharma Putra',
    description: 'Memperingati berkumpulnya 1.250 Bhikkhu Arahant tanpa perjanjian sebelumnya dan pembacaan prinsip Ovada Patimokkha: tidak berbuat jahat, menambah kebajikan, dan menyucikan hati.',
    schedule: 'Bulan Magha (Februari - Maret tahunan)',
    imageUrl: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'pindapata',
    name: 'Praktik Pindapata Siswa',
    location: 'Halaman SD Dharma Putra',
    description: 'Pembelajaran nyata memberi sedekah makanan ke dalam mangkuk (patta) para Bhikkhu Sangha yang berjalan perlahan dengan tertib, menumbuhkan kerendahan hati dan kemurahan hati siswa.',
    schedule: 'Kegiatan berkala tahunan sekolah',
    imageUrl: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'acara-waisak',
    name: 'Perayaan Hari Raya Trisuci Waisak',
    location: 'Aula Besar & Kampus SD Dharma Putra',
    description: 'Puncak peringatan tiga peristiwa agung: Kelahiran Pangeran Siddhartha, Pencapaian Pencerahan Sempurna menjadi Buddha, dan Parinibbana Sang Buddha. Diramaikan pentas seni Buddhis siswa.',
    schedule: 'Bulan Purnama Sidhi Waisak (Mei - Juni tahunan)',
    imageUrl: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'berdana',
    name: 'Kegiatan Berdana Sosial & Kemanusiaan',
    location: 'Sekolah & Panti Asuhan / Masyarakat Sekitar',
    description: 'Melatih kepekaan sosial siswa dengan menyumbangkan buku tulis, sembako, pakaian layak pakai, dan dana sosial kepada masyarakat yang membutuhkan tanpa memandang latar belakang.',
    schedule: 'Program bulanan Peduli Dharma Putra',
    imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80',
  },
];

export const EKSKUL_DATA: EkskulItem[] = [
  {
    id: 'pramuka',
    name: 'Pramuka (Praja Muda Karana)',
    category: 'Akademik & Karakter',
    description: 'Membentuk kedisiplinan, kemandirian, kecakapan bertahan hidup, kepemimpinan, dan kecintaan pada tanah air.',
    iconName: 'Compass',
    imageUrl: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'bhs-inggris',
    name: 'Bahasa Inggris (English Club)',
    category: 'Kesenian & Bahasa',
    description: 'Meningkatkan rasa percaya diri siswa dalam berkomunikasi, berpidato, dan berinteraksi dalam bahasa internasional.',
    iconName: 'Languages',
    imageUrl: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'bhs-mandarin',
    name: 'Bahasa Mandarin',
    category: 'Kesenian & Bahasa',
    description: 'Mengenalkan tulisan Hanzi, pelafalan Pinyin, lagu anak berbahasa Mandarin, dan apresiasi budaya oriental.',
    iconName: 'Globe',
    imageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'membatik',
    name: 'Membatik Tradisional',
    category: 'Kesenian & Bahasa',
    description: 'Melestarikan warisan adiluhung budaya bangsa Indonesia melalui teknik canting, pola motif flora-fauna, dan pewarnaan kain.',
    iconName: 'Palette',
    imageUrl: 'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'menari',
    name: 'Seni Tari Tradisional & Kreasi',
    category: 'Kesenian & Bahasa',
    description: 'Melatih keluwesan gerak tubuh, irama musik nusantara, rasa percaya diri tampil di panggung, dan apresiasi tari daerah.',
    iconName: 'Sparkles',
    imageUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'menggambar',
    name: 'Menggambar & Seni Lukis',
    category: 'Kesenian & Bahasa',
    description: 'Mengekspresikan imajinasi kreatif melalui teknik warna crayon, cat air, proporsi sketsa, dan ilustrasi bertema lingkungan.',
    iconName: 'Brush',
    imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'vokal',
    name: 'Olah Vokal & Solo Song',
    category: 'Kesenian & Bahasa',
    description: 'Melatih teknik pernapasan diafragma, ketepatan nada solmisasi, artikulasi lirik, dan penjiwaan lagu-lagu anak nusantara.',
    iconName: 'Mic',
    imageUrl: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'bertutur',
    name: 'Bertutur / Bercerita (Storytelling)',
    category: 'Kesenian & Bahasa',
    description: 'Menumbuhkan kepiawaian public speaking, mimik ekspresi, intonasi vokal, dan penyampaian kisah fabel bermoral luhur.',
    iconName: 'BookOpen',
    imageUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'futsal',
    name: 'Futsal Siswa',
    category: 'Olahraga',
    description: 'Mengasah ketangkasan menggiring bola, strategi penyerangan tim, sportivitas, dan kebugaran fisik prima.',
    iconName: 'Trophy',
    imageUrl: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'tenis-meja',
    name: 'Tenis Meja (Ping Pong)',
    category: 'Olahraga',
    description: 'Melatih refleks koordinasi mata-tangan secara kilat, teknik pukulan spin, kecepatan reaksi, dan stamina siswa.',
    iconName: 'Activity',
    imageUrl: 'https://images.unsplash.com/photo-1534158914592-062992fbe900?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'catur',
    name: 'Catur Strategis',
    category: 'Olahraga',
    description: 'Mengembangkan daya analisis logika, konsentrasi mendalam, kesabaran membaca langkah lawan, dan pemikiran taktis.',
    iconName: 'Award',
    imageUrl: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'sains',
    name: 'Klub Sains & Eksperimen Cilik',
    category: 'Akademik & Karakter',
    description: 'Eksperimen sains interaktif, pengamatan mikroskop, fenomena alam, daur ulang sampah, dan persiapan lomba OSN IPA.',
    iconName: 'FlaskConical',
    imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'matematika',
    name: 'Klub Matematika Kreatif',
    category: 'Akademik & Karakter',
    description: 'Metode cepat hitung ceria, pemecahan teka-teki logika angka, dan pendalaman materi olimpiade matematika SD.',
    iconName: 'Calculator',
    imageUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'paduan-suara',
    name: 'Paduan Suara (Choir)',
    category: 'Kesenian & Bahasa',
    description: 'Harmonisasi suara multi-nada, kekompakan tim vokal, penampilan rutin pada upacara nasional dan hari besar keagamaan.',
    iconName: 'Music',
    imageUrl: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=600&q=80',
  },
];

export const PRESTASI_DATA = [
  {
    id: 'adiwiyata-provinsi',
    title: 'Sekolah Adiwiyata Tingkat Provinsi',
    badge: 'Tahun 2022 – 2026',
    status: 'Tersertifikasi Resmi',
    level: 'Tingkat Provinsi Banten',
    description: 'Penghargaan bergengsi atas komitmen konsisten SD Dharma Putra dalam menerapkan Gerakan Peduli dan Berbudaya Lingkungan Hidup di Sekolah (PBLHS), pengelolaan sampah mandiri, konservasi air dan energi, serta pembiasaan hijau seluruh warga sekolah.',
    imageUrl: '/src/assets/images/green_house_school_1788101766387.jpg',
  },
  {
    id: 'adiwiyata-nasional',
    title: 'Pengajuan Sekolah Adiwiyata Tingkat Nasional',
    badge: 'Tahun 2026',
    status: 'Dalam Penilaian / Verifikasi Lapangan',
    level: 'Tingkat Nasional Republik Indonesia',
    description: 'Langkah strategis SD Dharma Putra menuju tingkat nasional melalui penguatan inovasi Green House edukatif, bank sampah siswa, warung kejujuran ramah lingkungan, dan kurikulum tematik berbasis pelestarian ekosistem bumi.',
    imageUrl: '/src/assets/images/sd_dharma_hero_1788101733076.jpg',
  },
];

export const PPDB_INFO = {
  academicYear: '2026/2027',
  registrationStart: '1 Februari 2026',
  registrationEnd: '10 Juli 2026',
  targetQuota: '60 Siswa (2 Rombongan Belajar)',
  feeNote: 'Tersedia Potongan Biaya Masuk & Beasiswa Khusus Siswa Berprestasi',
};
