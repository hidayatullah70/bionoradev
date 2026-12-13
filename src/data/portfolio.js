/**
 * Portfolio Data Contract (API-SPEC compliant)
 * Real live client & production projects with verifiable URLs.
 * Explicit status: "client" | "demo" | "concept"
 * Note: `name`, `industry`, `description`, and `stats` must use bilingual `{ id, en }` objects
 * (keep company PT/brand names unchanged across locales).
 */
export const portfolioData = [
  {
    id: "washup-laundry",
    name: {
      id: "Washup Laundry",
      en: "Washup Laundry",
    },
    url: "https://washup-laundry.vercel.app/",
    domain: "washup-laundry.vercel.app",
    image: "/assets/portfolio/washup-laundry.png",
    industry: {
      id: "Jasa Laundry & Cuci Kering",
      en: "Laundry & Garment Care",
    },
    category: "landing-page",
    categories: ["landing-page"],
    description: {
      id: "Landing page modern dan responsif untuk layanan jasa laundry kiloan dan satuan. Dilengkapi dengan katalog paket cuci kilat, estimasi tarif transparan, pemesanan antar-jemput cucian (pick-up & delivery), serta integrasi tombol order langsung ke WhatsApp customer service.",
      en: "Modern and responsive landing page for laundry services. Features express package catalogs, transparent pricing breakdown, pick-up & delivery request flow, and seamless direct WhatsApp ordering integration.",
    },
    technologies: ["HTML5 / CSS3", "Tailwind CSS", "JavaScript", "Mobile-First UI", "Vercel"],
    status: "client",
    gradient: "from-cyan-500/25 via-blue-500/15 to-blue-600/10",
    badgeColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    stats: {
      id: "Pemesanan Antar-Jemput & WhatsApp Terintegrasi",
      en: "Pick-up Booking & Direct WhatsApp Integration",
    },
    mockupType: "mobile-landing",
  },
  {
    id: "dewi-catering",
    name: {
      id: "Dewi Catering & Events",
      en: "Dewi Catering & Events",
    },
    url: "https://dewicatering.netlify.app/",
    domain: "dewicatering.netlify.app",
    image: "/assets/portfolio/dewicatering.png",
    industry: {
      id: "Kuliner, Katering & Acara Spesial",
      en: "Culinary & Event Catering Services",
    },
    category: "landing-page",
    categories: ["landing-page", "website"],
    description: {
      id: "Website landing page katering profesional untuk acara pernikahan, syukuran, instansi pemerintah/swasta, dan sekolah. Menampilkan galeri menu prasmanan autentik, paket tumpeng & nasi kotak custom, kepuasan pelanggan, serta konsultasi menu dan reservasi tanggal acara via WhatsApp.",
      en: "Professional catering and event landing page for weddings, corporate gatherings, and private events. Features authentic culinary galleries, customizable buffet and tumpeng packages, customer reviews, and direct WhatsApp menu consultation.",
    },
    technologies: ["React", "Tailwind CSS", "Netlify", "Interactive Menu", "Responsive Layout"],
    status: "client",
    gradient: "from-amber-500/20 via-orange-500/15 to-red-500/10",
    badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    stats: {
      id: "Katalog Menu Interaktif & Reservasi Tanggal Acara",
      en: "Interactive Menu Catalog & Event Date Inquiries",
    },
    mockupType: "desktop-website",
  },
  {
    id: "crib-society",
    name: {
      id: "Crib Society Coffee",
      en: "Crib Society Coffee",
    },
    url: "https://cribsociety.vercel.app/",
    domain: "cribsociety.vercel.app",
    image: "/assets/portfolio/cribsociety.png",
    industry: {
      id: "Kafe, Specialty Coffee & Point of Sale (POS)",
      en: "Specialty Coffee Cafe & Counter POS System",
    },
    category: "web-app",
    categories: ["web-app", "dashboard", "website"],
    description: {
      id: "Aplikasi web modern untuk kedai kopi dan kafe yang mengintegrasikan website profil interaktif dengan sistem Point of Sale (POS) counter kasir. Mempermudah pemesanan menu kopi specialty dan makanan di meja kasir, pencatatan transaksi pesanan secara real-time, kalkulasi total belanja otomatis, serta struk digital yang efisien.",
      en: "Modern cafe web application seamlessly integrating an interactive coffeehouse web presence with a counter Point of Sale (POS) cashier system. Features specialty coffee and food menu management, real-time counter order processing, automated bill calculations, and streamlined digital order workflows.",
    },
    technologies: ["React", "Tailwind CSS", "POS System", "Interactive Menu", "Vercel"],
    status: "client",
    gradient: "from-amber-600/30 via-orange-600/20 to-neutral-900/40",
    badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    stats: {
      id: "Sistem Kasir Counter POS & Menu Kafe Interaktif",
      en: "Counter POS System & Interactive Cafe Menu",
    },
    mockupType: "pos-dashboard",
  },
  {
    id: "rumah-berubat",
    name: {
      id: "Rumah Berubat — Terapi Syaraf Kejepit",
      en: "Rumah Berubat — Natural Pinched-Nerve Therapy",
    },
    url: "https://rumah-berubat.vercel.app/",
    domain: "rumah-berubat.vercel.app",
    image: "/assets/portfolio/rumah-berubat.png",
    industry: {
      id: "Klinik Kesehatan & Terapi Alami",
      en: "Healthcare & Natural Spine Therapy",
    },
    category: "landing-page",
    categories: ["landing-page", "website"],
    description: {
      id: "Landing page klinik terapi pengobatan alami untuk syaraf kejepit, persendian, dan tulang tanpa operasi. Dilengkapi dengan edukasi gejala penyakit, metode terapi bertahap, testimoni pemulihan pasien, jam operasional, peta lokasi, serta pendaftaran jadwal berobat online melalui WhatsApp.",
      en: "Comprehensive healthcare landing page for a natural spine, joint, and pinched-nerve therapy clinic offering non-surgical treatments. Features symptom awareness guides, holistic treatment stages, patient recovery stories, location maps, and instant WhatsApp appointment scheduling.",
    },
    technologies: ["HTML5 / CSS3", "Tailwind CSS", "JavaScript", "Dark/Light Mode", "Vercel"],
    status: "client",
    gradient: "from-emerald-500/25 via-teal-500/15 to-cyan-500/10",
    badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    stats: {
      id: "Edukasi Gejala & Reservasi Jadwal Terapi Online",
      en: "Symptom Education & Online Therapy Booking",
    },
    mockupType: "medical-landing",
  },
  {
    id: "bimasena-adhiraja",
    name: {
      id: "PT Bimasena Adhirajasa Radhika",
      en: "PT Bimasena Adhirajasa Radhika",
    },
    url: "https://bimasenaadhirajasaradika.com/",
    domain: "bimasenaadhirajasaradika.com",
    image: "/assets/portfolio/bimasenaadhirajasaradika.png",
    industry: {
      id: "Badan Usaha Jasa Pengamanan (BUJP) & Corporate Security",
      en: "Accredited Security Services & Corporate Protection",
    },
    category: "website",
    categories: ["website", "dashboard", "web-app"],
    description: {
      id: "Website profil korporat resmi dan sistem informasi layanan pengamanan profesional untuk Badan Usaha Jasa Pengamanan (BUJP). Menghadirkan profil legalitas badan usaha, sertifikasi personel Satpam Gada Pratama/Madya, portofolio penjagaan aset industri & perkantoran, pengawalan VIP, serta alur pengajuan kontrak kerja sama pengamanan terpadu.",
      en: "Official corporate website and integrated service information platform for an accredited security services firm (BUJP). Features verified regulatory credentials, certified security personnel management, asset protection deployment portfolios, VIP escort solutions, and structured corporate security partnership inquiries.",
    },
    technologies: ["Corporate Architecture", "Tailwind CSS", "JavaScript", "FontAwesome", "Custom CSS"],
    status: "client",
    gradient: "from-blue-600/30 via-indigo-600/20 to-slate-900/30",
    badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    stats: {
      id: "Profil Korporat Resmi & Portofolio Pengamanan Terpadu",
      en: "Accredited Corporate Profile & Integrated Security",
    },
    mockupType: "corporate-dashboard",
  },
  {
    id: "dwi-rajendra-samudra",
    name: {
      id: "PT Dwi Rajendra Samudra",
      en: "PT Dwi Rajendra Samudra",
    },
    url: "https://dwirajendrasamudra.vercel.app/",
    domain: "dwirajendrasamudra.vercel.app",
    image: "/assets/portfolio/dwirajendrasamudra.png",
    industry: {
      id: "Badan Usaha Jasa Pengamanan (BUJP) & Outsourcing Tenaga Kerja",
      en: "Accredited Security Services & Professional Manpower Outsourcing",
    },
    category: "dashboard",
    categories: ["dashboard", "website", "landing-page", "web-app"],
    description: {
      id: "Website profil korporat resmi dan sistem dashboard operasional terpadu untuk Badan Usaha Jasa Pengamanan (BUJP) serta outsourcing tenaga kerja. Mengintegrasikan landing page publik dengan dashboard manajemen personel, arsitektur backend, database terpusat, dan REST API (dalam tahap pengembangan aktif) untuk pemantauan penempatan satpam, rekrutmen alih daya, serta manajemen kontrak kemitraan.",
      en: "Official corporate website and integrated operational dashboard platform for an accredited security services firm (BUJP) and manpower outsourcing provider. Combines a public-facing landing page with an operations dashboard, backend architecture, centralized database, and REST APIs (in active development) for security deployment monitoring, workforce roster, and corporate partnership contracts.",
    },
    technologies: ["React / Vite", "Tailwind CSS", "REST API", "Database", "Operations Dashboard"],
    status: "client",
    gradient: "from-cyan-600/30 via-blue-600/20 to-slate-900/30",
    badgeColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    stats: {
      id: "Landing Page & Dashboard Operasional (In-Dev)",
      en: "Landing Page & Operations Dashboard (In-Dev)",
    },
    mockupType: "corporate-dashboard",
  },
  {
    id: "undangan-pernikahan-eksklusif",
    name: {
      id: "Undangan Pernikahan Eksklusif",
      en: "Digital Wedding Invitation",
    },
    url: "https://cici-nazi-wedding.vercel.app/",
    domain: "cici-nazi-wedding.vercel.app",
    image: "/assets/portfolio/wedding-invitation-digital.jpg",
    industry: {
      id: "Undangan Pernikahan Digital & Acara Spesial",
      en: "Digital Wedding Invitation & Special Events",
    },
    category: "landing-page",
    categories: ["landing-page", "website"],
    description: {
      id: "Website undangan pernikahan digital interaktif dengan desain elegan dan personalisasi nama tamu otomatis melalui parameter URL. Dilengkapi hitung mundur menuju hari bahagia, detail jadwal & lokasi akad serta resepsi, galeri foto, kisah mempelai, hingga fitur konfirmasi kehadiran (RSVP) langsung secara online.",
      en: "Interactive digital wedding invitation website featuring an elegant layout and automatic guest name personalization via URL parameters. Includes a live countdown timer, ceremony & reception schedules with location details, photo gallery, couple story, and online RSVP confirmation.",
    },
    technologies: ["React", "Tailwind CSS", "Responsive UI", "Dynamic RSVP", "Vercel"],
    status: "client",
    gradient: "from-stone-500/25 via-emerald-700/15 to-neutral-900/20",
    badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    stats: {
      id: "Personalisasi Tamu, Countdown & RSVP Online",
      en: "Guest Personalization, Countdown & Online RSVP",
    },
    mockupType: "mobile-landing",
  },
  {
    id: "aplikasi-toko-sembako",
    name: {
      id: "Aplikasi Toko Sembako",
      en: "Grocery Store POS & Inventory App",
    },
    url: "https://toko-sembako-nine.vercel.app/",
    domain: "toko-sembako-nine.vercel.app",
    image: "/assets/portfolio/aplikasi-toko-sembako.png",
    industry: {
      id: "Ritel Sembako, POS Kasir & Manajemen Stok",
      en: "Grocery Retail, POS Cashier & Inventory Management",
    },
    category: "web-app",
    categories: ["web-app", "dashboard"],
    description: {
      id: "Aplikasi web kasir (POS) dan manajemen operasional toko sembako yang terintegrasi. Mencakup modul kasir penjualan, pencatatan barang masuk, buku utang pelanggan, pemantauan stok & batas minimum barang secara real-time, serta laporan usaha yang rapi untuk membantu UMKM mengelola stok dan transaksi harian dengan lebih efisien.",
      en: "Integrated web-based Point of Sale (POS) and grocery store operations application. Features sales cashier, incoming goods tracking, customer debt ledger, real-time stock & minimum threshold monitoring, and structured business reports to help SMEs manage daily inventory and transactions efficiently.",
    },
    technologies: ["React", "Tailwind CSS", "POS & Inventory", "Dashboard UI", "Vercel"],
    status: "client",
    gradient: "from-blue-600/25 via-indigo-500/15 to-slate-900/20",
    badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    stats: {
      id: "Kasir POS, Buku Utang & Pemantauan Stok",
      en: "POS Cashier, Debt Ledger & Stock Monitoring",
    },
    mockupType: "pos-dashboard",
  },
];
