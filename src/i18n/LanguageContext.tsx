import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

export type Language = 'en' | 'id';

const STORAGE_KEY = 'aldiko-portfolio-language';

const indonesian: Record<string, string> = {
  'Procurement Professional': 'Profesional Pengadaan',
  'Procurement | Strategic Sourcing | Supply Chain | Process Improvement':
    'Pengadaan | Strategic Sourcing | Rantai Pasok | Perbaikan Proses',
  'PROCUREMENT | STRATEGIC SOURCING | SUPPLY CHAIN | PROCESS IMPROVEMENT':
    'PENGADAAN | STRATEGIC SOURCING | RANTAI PASOK | PERBAIKAN PROSES',
  'DRIVING PROCUREMENT EFFICIENCY THROUGH STRATEGIC SOURCING, DATA-DRIVEN DECISIONS, AND PROCESS OPTIMIZATION.':
    'MENINGKATKAN EFISIENSI PENGADAAN MELALUI STRATEGIC SOURCING, KEPUTUSAN BERBASIS DATA, DAN OPTIMASI PROSES.',
  'Driving procurement efficiency through strategic sourcing, data-driven decisions, and process optimization.':
    'Meningkatkan efisiensi pengadaan melalui strategic sourcing, keputusan berbasis data, dan optimasi proses.',
  'A Procurement Professional who combines procurement expertise, commercial understanding, data analysis, and technology to improve business processes and operational efficiency. Hands-on experience in direct, indirect and CAPEX material buying, supplier management and cost optimization across aerospace and engineering industries.':
    'Profesional Pengadaan yang memadukan keahlian pengadaan, pemahaman komersial, analisis data, dan teknologi untuk meningkatkan proses bisnis serta efisiensi operasional. Berpengalaman langsung dalam pembelian material direct, indirect, dan CAPEX, manajemen supplier, serta optimasi biaya di industri aerospace dan engineering.',
  Profile: 'Profil',
  'Key Achievements — Verified Portfolio Figures': 'Pencapaian Utama — Angka Portofolio Terverifikasi',
  'Monthly Logistics Savings': 'Penghematan Logistik Bulanan',
  'Cost Savings Within Three Months': 'Penghematan Biaya Dalam Tiga Bulan',
  'Savings Per Negotiation': 'Penghematan Per Negosiasi',
  'Average Cost Reduction Across 144 Consumable Items': 'Rata-rata Penurunan Biaya untuk 144 Item Consumable',
  'On-Time Delivery, with 0% Aging PO': 'Pengiriman Tepat Waktu, dengan 0% Aging PO',
  'Project Value Delivered Within Allocated Budgets': 'Nilai Proyek yang Diselesaikan dalam Anggaran',
  Experience: 'Pengalaman',
  'Career Timeline': 'Linimasa Karier',
  'Where I have worked. The delivered projects and results behind each role are explored in the Projects and Innovation sections below.':
    'Tempat saya berkarya. Proyek dan hasil di balik setiap peran dibahas lebih lanjut di bagian Proyek dan Inovasi.',
  Current: 'Saat Ini',
  Focus: 'Fokus',
  Projects: 'Proyek',
  'Procurement Case Studies': 'Studi Kasus Pengadaan',
  'Real procurement problems, the approach taken, and the measurable business impact. Open each case study to see the full workflow, tools and results.':
    'Masalah pengadaan nyata, pendekatan yang dilakukan, dan dampak bisnis yang terukur. Buka setiap studi kasus untuk melihat alur kerja, tools, dan hasilnya.',
  Case: 'Kasus',
  'View Case Study': 'Lihat Studi Kasus',
  Innovation: 'Inovasi',
  'Digital Procurement & Innovation': 'Pengadaan Digital & Inovasi',
  'Key Contributions': 'Kontribusi Utama',
  Skills: 'Keahlian',
  'Workflow Demonstration': 'Demonstrasi Alur Kerja',
  'Fictional Demo Data': 'Data Demo Fiktif',
  'This demonstration uses fictional sample requests and fictional supplier names. It illustrates the designed workflow concept and is not connected to the live Hombar platform.':
    'Demonstrasi ini menggunakan contoh permintaan dan nama supplier fiktif. Demonstrasi ini menggambarkan konsep alur kerja yang dirancang dan tidak terhubung ke platform Hombar yang aktif.',
  Workflow: 'Alur Kerja',
  Capabilities: 'Kompetensi',
  'Procurement Capabilities': 'Kompetensi Pengadaan',
  'Four capability areas covering the end-to-end procurement cycle. Open a card for the detailed competencies.':
    'Empat area kompetensi yang mencakup siklus pengadaan dari awal hingga akhir. Buka kartu untuk melihat kompetensi secara lebih detail.',
  'Tools & Systems': 'Tools & Sistem',
  Education: 'Pendidikan',
  'Education & Professional Development': 'Pendidikan & Pengembangan Profesional',
  "Bachelor's Degree": 'Gelar Sarjana',
  'Training & Certification': 'Pelatihan & Sertifikasi',
  Contact: 'Kontak',
  'Professional Connection': 'Koneksi Profesional',
  'Open to discussing procurement, strategic sourcing and supply chain opportunities.':
    'Terbuka untuk berdiskusi mengenai peluang di bidang pengadaan, strategic sourcing, dan rantai pasok.',
  'Email': 'Email',
  'Phone': 'Telepon',
  'LinkedIn': 'LinkedIn',
  'Location': 'Lokasi',
  'Overview': 'Ringkasan',
  'Explore Projects': 'Jelajahi Proyek',
  'Contact Me': 'Hubungi Saya',
  'Toggle navigation menu': 'Buka atau tutup menu navigasi',
  'Close case study': 'Tutup studi kasus',
  'Case Study': 'Studi Kasus',
  'Bracketed placeholders kept for review before publishing.': 'Placeholder dalam tanda kurung perlu dikonfirmasi sebelum dipublikasikan.',
  'Key Result': 'Hasil Utama',
  'Project Overview': 'Ringkasan Proyek',
  'Business Challenge': 'Tantangan Bisnis',
  'Approach & Implementation': 'Pendekatan & Implementasi',
  'Workflow Visualization': 'Visualisasi Alur Kerja',
  'Results & Business Impact': 'Hasil & Dampak Bisnis',
  'Monitoring Interface': 'Tampilan Monitoring',
  'Illustrative Example': 'Contoh Ilustratif',
  'PO Monitoring Dashboard': 'Dashboard Monitoring PO',
  'Total Open POs': 'Total PO Terbuka',
  'Overdue POs': 'PO Terlambat',
  'Due This Week': 'Jatuh Tempo Minggu Ini',
  'On-Track POs': 'PO Sesuai Rencana',
  'PO Number': 'Nomor PO',
  Supplier: 'Supplier',
  Status: 'Status',
  Due: 'Jatuh Tempo',
  Overdue: 'Terlambat',
  'On-Track': 'Sesuai Rencana',
  'Weekly Budget Dashboard': 'Dashboard Anggaran Mingguan',
  'Allocated Budget': 'Anggaran Dialokasikan',
  'Committed Spending': 'Pengeluaran Terkomitmen',
  'Remaining Budget': 'Sisa Anggaran',
  'Budget Monitoring by Project': 'Monitoring Anggaran per Proyek',
  committed: 'terkomitmen',
  'Illustrative layout only — figures are sample values, not actual financial data.':
    'Hanya tampilan ilustratif — angka adalah contoh, bukan data keuangan aktual.',
  'Quotation Comparison': 'Perbandingan Penawaran',
  'Lowest evaluated price': 'Harga terendah berdasarkan evaluasi',
  'Fastest lead time': 'Lead time tercepat',
  'Baseline quotation': 'Penawaran acuan',
  'Supplier B selected after commercial evaluation & negotiation (illustrative sample data).':
    'Supplier B dipilih setelah evaluasi komersial & negosiasi (data contoh ilustratif).',
  Before: 'Sebelum',
  After: 'Sesudah',
  'Direct Air Freight': 'Pengiriman Udara Langsung',
  'Direct air shipment to Bandung site — high transport cost.':
    'Pengiriman udara langsung ke site Bandung — biaya transportasi tinggi.',
  'Sea Freight via 3PL': 'Pengiriman Laut melalui 3PL',
  'Sea freight with 3PL coordination, aligned to delivery schedules.':
    'Pengiriman laut dengan koordinasi 3PL, disesuaikan dengan jadwal pengiriman.',
  'Consolidated Requirements': 'Kebutuhan Terkonsolidasi',
  'Request A': 'Permintaan A',
  'Request B': 'Permintaan B',
  'Request C': 'Permintaan C',
  'Request D': 'Permintaan D',
  'Week 9': 'Minggu 9',
  'Week 10': 'Minggu 10',
  'Week 12': 'Minggu 12',
  'Week 14': 'Minggu 14',
  'User Request': 'Permintaan Pengguna',
  'AI-Based Request Understanding': 'Pemahaman Permintaan Berbasis AI',
  'Commodity Identification': 'Identifikasi Komoditas',
  'Automated Supplier Matching': 'Pencocokan Supplier Otomatis',
  'Structured Sourcing Process': 'Proses Sourcing Terstruktur',
  'Requirement interpreted and structured': 'Kebutuhan diinterpretasikan dan disusun',
  'Structured sourcing requirements generated': 'Kebutuhan sourcing terstruktur dibuat',
  'Request: 50A circuit breaker for panel project': 'Permintaan: circuit breaker 50A untuk proyek panel',
  'Request: industrial cable, 100m, fire-resistant': 'Permintaan: kabel industri 100m, tahan api',
  '50A circuit breaker for panel project': 'Circuit breaker 50A untuk proyek panel',
  'Industrial cable, 100m, fire-resistant': 'Kabel industri 100m, tahan api',
  'Electrical — Circuit Protection': 'Elektrikal — Proteksi Sirkuit',
  'Electrical — Cabling': 'Elektrikal — Pengkabelan',
  'fictional': 'fiktif',
  'weeks': 'minggu',
  'Supplier Identification': 'Identifikasi Supplier',
  'Alternative sourcing': 'Sourcing alternatif',
  'Sourcing strategy': 'Strategi sourcing',
  'RFQ & quotation management': 'Manajemen RFQ & penawaran',
  'Direct, indirect & CAPEX procurement': 'Pengadaan direct, indirect & CAPEX',
  'Purchase requisition & PO management': 'Manajemen purchase requisition & PO',
  'End-to-end sourcing from supplier identification to purchase order management.':
    'Sourcing menyeluruh dari identifikasi supplier hingga manajemen purchase order.',
  'Quotation analysis': 'Analisis penawaran',
  'Supplier negotiation': 'Negosiasi supplier',
  'Commercial evaluation': 'Evaluasi komersial',
  'Cost reduction': 'Penurunan biaya',
  'Blanket PO consolidation': 'Konsolidasi Blanket PO',
  'Spend analysis': 'Analisis pengeluaran',
  'Commercial evaluation and negotiation that turns analysis into measurable savings.':
    'Evaluasi komersial dan negosiasi yang mengubah analisis menjadi penghematan terukur.',
  'Vendor evaluation': 'Evaluasi vendor',
  'Supplier performance monitoring': 'Monitoring kinerja supplier',
  'Delivery follow-up': 'Tindak lanjut pengiriman',
  'Supplier relationship management': 'Manajemen hubungan supplier',
  '3PL & import coordination': 'Koordinasi 3PL & impor',
  'Inventory & delivery planning': 'Perencanaan inventory & pengiriman',
  'Supplier performance and delivery coordination across the supply chain.':
    'Kinerja supplier dan koordinasi pengiriman di seluruh rantai pasok.',
  'Procurement budget monitoring': 'Monitoring anggaran pengadaan',
  'Spend & PO monitoring': 'Monitoring pengeluaran & PO',
  'Data consolidation': 'Konsolidasi data',
  'Workflow automation': 'Otomasi alur kerja',
  'Digital procurement workflow design': 'Desain alur kerja pengadaan digital',
  'AI-enabled sourcing workflow': 'Alur kerja sourcing berbasis AI',
  'Data-driven monitoring and digital workflow design for procurement processes.':
    'Monitoring berbasis data dan desain alur kerja digital untuk proses pengadaan.',
  'ERP & Procurement Systems': 'ERP & Sistem Pengadaan',
  'Data Analysis & Productivity': 'Analisis Data & Produktivitas',
  'Automation & Reporting': 'Otomasi & Pelaporan',
  'AI & Digital Product Development': 'AI & Pengembangan Produk Digital',
  'Direct Material Buyer / Project Buyer': 'Pembeli Material Direct / Pembeli Proyek',
  'Procurement Staff': 'Staf Pengadaan',
  'Startup Founder & E-Procurement Platform Lead': 'Pendiri Startup & Lead Platform E-Procurement',
  'Direct, indirect and CAPEX material buying for aerospace production and projects, including supplier follow-up, logistics cost optimization and procurement data monitoring.':
    'Pembelian material direct, indirect, dan CAPEX untuk produksi serta proyek aerospace, termasuk tindak lanjut supplier, optimasi biaya logistik, dan monitoring data pengadaan.',
  'Consumable and electrical material sourcing for engineering projects, including Blanket PO consolidation, quotation comparison and supplier negotiation.':
    'Sourcing material consumable dan elektrikal untuk proyek engineering, termasuk konsolidasi Blanket PO, perbandingan penawaran, dan negosiasi supplier.',
  'Founder of a sourcing venture designing an AI-enabled digital sourcing workflow that structures user procurement requests and matches them with suppliers.':
    'Pendiri venture sourcing yang merancang alur kerja sourcing digital berbasis AI untuk menyusun permintaan pengadaan pengguna dan mencocokkannya dengan supplier.',
  'Direct, indirect and CAPEX procurement': 'Pengadaan direct, indirect, dan CAPEX',
  'Supplier follow-up': 'Tindak lanjut supplier',
  'Logistics cost optimization': 'Optimasi biaya logistik',
  'Procurement data monitoring': 'Monitoring data pengadaan',
  'Consumable and electrical material sourcing': 'Sourcing material consumable dan elektrikal',
  'Quotation comparison': 'Perbandingan penawaran',
  'Commodity-based supplier matching': 'Pencocokan supplier berbasis komoditas',
  'Procurement process improvement': 'Perbaikan proses pengadaan',
  'SAP Data + Project Team Excel Data': 'Data SAP + Data Excel Tim Proyek',
  'Data Consolidation & Processing': 'Konsolidasi & Pemrosesan Data',
  'Weekly Budget Monitoring Dashboard': 'Dashboard Monitoring Anggaran Mingguan',
  'Excel + VBA Macro': 'Excel + VBA Macro',
  'PO Data Processing': 'Pemrosesan Data PO',
  'Weekly Report': 'Laporan Mingguan',
  'Supplier Email': 'Email Supplier',
  'Delivery Follow-up': 'Tindak Lanjut Pengiriman',
  'Multiple Material Requests': 'Beberapa Permintaan Material',
  'Requirement Consolidation': 'Konsolidasi Kebutuhan',
  'Multiple Blanket POs': 'Beberapa Blanket PO',
  'Supplier Coordination': 'Koordinasi Supplier',
  'Cost Optimization': 'Optimasi Biaya',
  'Supplier Collection': 'Pengumpulan Penawaran',
  'Quotation Collection': 'Pengumpulan Penawaran',
  'Commercial Comparison': 'Perbandingan Komersial',
  'Negotiation': 'Negosiasi',
  'Selection': 'Pemilihan',
  'Cost Savings': 'Penghematan Biaya',
  'Project Buyer': 'Pembeli Proyek',
  'Direct Material Buyer': 'Pembeli Material Direct',
  'IDR 500M+ cost savings within three months': 'Penghematan biaya IDR 500M+ dalam tiga bulan',
  '12% average cost reduction across 144 consumable items': 'Rata-rata penurunan biaya 12% untuk 144 item consumable',
  'USD 25,000+ monthly logistics savings': 'Penghematan logistik bulanan USD 25.000+',
  '98% on-time delivery with 0% aging PO': '98% pengiriman tepat waktu dengan 0% aging PO',
  'One consolidated weekly view of Indirect Material & CAPEX spending': 'Satu tampilan mingguan terkonsolidasi untuk pengeluaran material Indirect & CAPEX',
  'August 2025 – December 2025': 'Agustus 2025 – Desember 2025',
  'May 2024 – July 2025': 'Mei 2024 – Juli 2025',
  'December 2025 – November 2026': 'Desember 2025 – November 2026',
  '[Role to be confirmed]': '[Peran perlu dikonfirmasi]',
  '[Period to be confirmed]': '[Periode perlu dikonfirmasi]',
  'A more structured supplier follow-up and PO monitoring process built on SAP ERP, Microsoft Excel, VBA Macro and Outlook.':
    'Proses tindak lanjut supplier dan monitoring PO yang lebih terstruktur menggunakan SAP ERP, Microsoft Excel, VBA Macro, dan Outlook.',
  'The project team needed better visibility of POs not yet delivered, overdue, or due during the current week.':
    'Tim proyek membutuhkan visibilitas yang lebih baik atas PO yang belum terkirim, terlambat, atau jatuh tempo pada minggu berjalan.',
  'Extracted PO data from SAP ERP': 'Mengekstrak data PO dari SAP ERP',
  'Processed PO data using Excel and VBA Macro': 'Memproses data PO menggunakan Excel dan VBA Macro',
  'Identified outstanding, overdue and due-this-week POs': 'Mengidentifikasi PO yang masih terbuka, terlambat, dan jatuh tempo minggu ini',
  'Generated weekly Excel monitoring reports': 'Membuat laporan monitoring Excel mingguan',
  'Prepared supplier email lists': 'Menyiapkan daftar email supplier',
  'Used VBA Macro to generate and send supplier follow-up emails': 'Menggunakan VBA Macro untuk membuat dan mengirim email tindak lanjut supplier',
  'More structured weekly monitoring': 'Monitoring mingguan yang lebih terstruktur',
  'More efficient supplier follow-up': 'Tindak lanjut supplier yang lebih efisien',
  'Developed a weekly budget monitoring dashboard for Indirect Material and CAPEX procurement by consolidating SAP procurement data with multiple Excel datasets prepared by project teams and aligned with Finance.':
    'Mengembangkan dashboard monitoring anggaran mingguan untuk pengadaan material Indirect dan CAPEX dengan mengonsolidasikan data pengadaan SAP dan beberapa dataset Excel dari tim proyek yang diselaraskan dengan Finance.',
  'Budget information came from SAP procurement data and multiple project team Excel datasets, which needed consolidation into one reliable weekly view.':
    'Informasi anggaran berasal dari data pengadaan SAP dan beberapa dataset Excel tim proyek yang perlu dikonsolidasikan menjadi satu tampilan mingguan yang andal.',
  'Used SAP ERP as the procurement data source': 'Menggunakan SAP ERP sebagai sumber data pengadaan',
  'Gathered Excel datasets prepared by project teams': 'Mengumpulkan dataset Excel yang disiapkan tim proyek',
  'Aligned figures and coverage with Finance': 'Menyelaraskan angka dan cakupan dengan Finance',
  'Consolidated and processed the data in Excel': 'Mengonsolidasikan dan memproses data di Excel',
  'Reported spending through a weekly dashboard': 'Melaporkan pengeluaran melalui dashboard mingguan',
  'Improved visibility into weekly procurement spending': 'Meningkatkan visibilitas pengeluaran pengadaan mingguan',
  'Consolidated multiple budget sources': 'Mengonsolidasikan beberapa sumber anggaran',
  'Supported Indirect Material and CAPEX budget monitoring': 'Mendukung monitoring anggaran material Indirect dan CAPEX',
  'Improved logistics cost efficiency by moving material transport from direct air freight to sea freight through a 3PL provider.':
    'Meningkatkan efisiensi biaya logistik dengan mengubah transportasi material dari pengiriman udara langsung menjadi pengiriman laut melalui provider 3PL.',
  'Direct air freight to Bandung was expensive, and limited site warehouse capacity meant deliveries had to follow operational requirements.':
    'Pengiriman udara langsung ke Bandung mahal, dan keterbatasan kapasitas gudang site membuat pengiriman harus mengikuti kebutuhan operasional.',
  'Evaluated the existing direct air freight arrangement': 'Mengevaluasi pengaturan pengiriman udara langsung yang ada',
  'Identified alternative shipping methods': 'Mengidentifikasi metode pengiriman alternatif',
  'Moved to sea freight with 3PL coordination': 'Beralih ke pengiriman laut dengan koordinasi 3PL',
  'Aligned delivery schedules with material planning and supplier annual forecasts': 'Menyelaraskan jadwal pengiriman dengan perencanaan material dan forecast tahunan supplier',
  'Inventory target below 10 Days on Hand': 'Target inventory di bawah 10 Days on Hand',
  '100% on-time delivery against planner requests': '100% pengiriman tepat waktu terhadap permintaan planner',
  'Supported production continuity': 'Mendukung kelangsungan produksi',
  'Consolidated 144 consumable items from multiple material requests into several Blanket Purchase Orders after coordination and alignment with users.':
    'Mengonsolidasikan 144 item consumable dari beberapa permintaan material menjadi beberapa Blanket Purchase Order setelah koordinasi dan penyelarasan dengan user.',
  'Requirements from multiple material requests needed consolidating to improve cost efficiency, reduce repetitive administration and optimize delivery schedules.':
    'Kebutuhan dari beberapa permintaan material perlu dikonsolidasikan untuk meningkatkan efisiensi biaya, mengurangi administrasi berulang, dan mengoptimalkan jadwal pengiriman.',
  'Identified 144 consumable items': 'Mengidentifikasi 144 item consumable',
  'Consolidated requirements with users': 'Mengonsolidasikan kebutuhan bersama user',
  'Grouped suitable items': 'Mengelompokkan item yang sesuai',
  'Coordinated supplier pricing and delivery schedules': 'Mengoordinasikan harga supplier dan jadwal pengiriman',
  'Managed multiple Blanket POs': 'Mengelola beberapa Blanket PO',
  'Reduced repetitive procurement administration': 'Mengurangi administrasi pengadaan yang berulang',
  'Improved purchasing and delivery scheduling': 'Meningkatkan penjadwalan pembelian dan pengiriman',
  'Sourcing of electrical materials for panel projects through alternative suppliers, quotation comparison and negotiation.':
    'Sourcing material elektrikal untuk proyek panel melalui supplier alternatif, perbandingan penawaran, dan negosiasi.',
  'Competitive pricing and suitable suppliers were needed to meet project requirements.':
    'Harga yang kompetitif dan supplier yang sesuai diperlukan untuk memenuhi kebutuhan proyek.',
  'Identified alternative suppliers': 'Mengidentifikasi supplier alternatif',
  'Collected and compared multiple quotations': 'Mengumpulkan dan membandingkan beberapa penawaran',
  'Evaluated commercial offers': 'Mengevaluasi penawaran komersial',
  'Negotiated supplier prices': 'Menegosiasikan harga supplier',
  'Selected suppliers based on commercial considerations and material requirements': 'Memilih supplier berdasarkan pertimbangan komersial dan kebutuhan material',
  'Supported material procurement for panel projects': 'Mendukung pengadaan material untuk proyek panel',
  'Designed and developed an AI-enabled digital sourcing workflow that translates user procurement requests into structured sourcing requirements and matches them with relevant suppliers based on their commodity offerings.':
    'Merancang dan mengembangkan alur kerja sourcing digital berbasis AI yang menerjemahkan permintaan pengadaan pengguna menjadi kebutuhan sourcing terstruktur dan mencocokkannya dengan supplier yang relevan berdasarkan komoditas yang ditawarkan.',
  'Translated procurement requirements into structured digital workflows.': 'Menerjemahkan kebutuhan pengadaan menjadi alur kerja digital terstruktur.',
  'Designed end-to-end user request and supplier matching processes.': 'Merancang proses permintaan pengguna dan pencocokan supplier dari awal hingga akhir.',
  'Developed AI-enabled understanding of sourcing requests.': 'Mengembangkan pemahaman permintaan sourcing berbasis AI.',
  'Designed commodity-based supplier matching without manual supplier selection.': 'Merancang pencocokan supplier berbasis komoditas tanpa pemilihan supplier secara manual.',
  'Structured supplier and commodity data for automated sourcing.': 'Menyusun data supplier dan komoditas untuk sourcing otomatis.',
  'Translated procurement needs into product flows and operational processes.': 'Menerjemahkan kebutuhan pengadaan menjadi alur produk dan proses operasional.',
  'Digital Procurement': 'Pengadaan Digital',
  'AI-enabled Workflow Design': 'Desain Alur Kerja Berbasis AI',
  'Procurement Process Design': 'Desain Proses Pengadaan',
  'Supplier Data Structuring': 'Penyusunan Data Supplier',
  'Requirements Analysis': 'Analisis Kebutuhan',
  'Product Development': 'Pengembangan Produk',
  'Process Automation': 'Otomasi Proses',
  'Bachelor\'s Degree in Industrial Engineering': 'Gelar Sarjana Teknik Industri',
  'August 2019 – June 2023': 'Agustus 2019 – Juni 2023',
  'Procurement & Strategic Sourcing': 'Pengadaan & Strategic Sourcing',
  'Effective Vendor Management': 'Manajemen Vendor Efektif',
  'Production Planning & Inventory Control': 'Perencanaan Produksi & Pengendalian Inventory',
  'Negotiation Skills': 'Keterampilan Negosiasi',
  'Demand Forecasting': 'Forecasting Permintaan',
  'LinkedIn Profile': 'Profil LinkedIn',
  'All rights reserved.': 'Hak cipta dilindungi.',
  'Automated Supplier Delivery Monitoring System': 'Sistem Monitoring Pengiriman Supplier Otomatis',
  'Automated Weekly Budget Monitoring Dashboard': 'Dashboard Monitoring Anggaran Mingguan Otomatis',
  '3PL Implementation & Logistics Cost Optimization': 'Implementasi 3PL & Optimasi Biaya Logistik',
  'Blanket PO Consolidation & Cost Optimization': 'Konsolidasi Blanket PO & Optimasi Biaya',
  'Electrical Material Sourcing & Cost Optimization': 'Sourcing Material Elektrikal & Optimasi Biaya',
  'Automated supplier delivery monitoring system': 'Sistem monitoring pengiriman supplier otomatis',
  'Hombar Sourcing — AI-Enabled Digital Sourcing Workflow': 'Hombar Sourcing — Alur Kerja Sourcing Digital Berbasis AI',
  'PT Maju Elektrikal (fictional)': 'PT Maju Elektrikal (fiktif)',
  'PT Sumber Panel (fictional)': 'PT Sumber Panel (fiktif)',
  'PT Kabel Nusantara (fictional)': 'PT Kabel Nusantara (fiktif)',
  'PT Daya Listrik (fictional)': 'PT Daya Listrik (fiktif)',
  '4 weeks': '4 minggu',
  '5 weeks': '5 minggu',
  '3 weeks': '3 minggu',
  'Sales Portfolio': 'Portfolio Sales',
};

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (text: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  return window.localStorage.getItem(STORAGE_KEY) === 'id' ? 'id' : 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  const setLanguage = (next: Language) => {
    setLanguageState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  };

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: (text: string) => (language === 'id' ? indonesian[text] ?? text : text),
    }),
    [language]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider');
  return context;
}
