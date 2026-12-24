import type { Language } from '@/i18n/LanguageContext';

export interface LocalizedText {
  en: string;
  id: string;
}

export function copy(en: string, id: string): LocalizedText {
  return { en, id };
}

export function text(value: LocalizedText, language: Language): string {
  return value[language];
}

export interface SalesExperience {
  company: string;
  role: LocalizedText;
  period: LocalizedText;
  summary: LocalizedText;
  bullets: LocalizedText[];
  icon: 'sales' | 'logistics' | 'procurement' | 'engineering' | 'innovation';
}

export interface SalesMetric {
  value: string;
  label: LocalizedText;
  context: LocalizedText;
  icon: 'performance' | 'project' | 'savings' | 'cost' | 'delivery' | 'negotiation';
}

export interface SalesCapability {
  title: LocalizedText;
  description: LocalizedText;
  icon: 'lead' | 'customer' | 'commercial' | 'market' | 'solution' | 'strategy';
}

export interface SalesInitiative {
  title: LocalizedText;
  angle: LocalizedText;
  description: LocalizedText;
  focus: LocalizedText[];
}

export const salesExperiences: SalesExperience[] = [
  {
    company: 'Kunkwan Indonesia',
    role: copy('Brand Officer', 'Brand Officer'),
    period: copy('March 2026 – Present', 'Maret 2026 – Saat Ini'),
    summary: copy(
      'Customer-facing sales experience focused on consultation bookings, targeted outreach, CRM activity, and customer segment discovery.',
      'Pengalaman sales yang berfokus pada booking konsultasi, outreach terarah, aktivitas CRM, dan identifikasi segmen pelanggan.'
    ),
    bullets: [
      copy(
        'Ranked Top 3 among monthly sales performers by following up with prospective customers to drive consultation bookings.',
        'Meraih peringkat Top 3 performa sales bulanan melalui tindak lanjut calon pelanggan untuk mendorong booking konsultasi.'
      ),
      copy(
        'Generated leads through targeted WhatsApp outreach and managed prospect information and engagement activity in the CRM system.',
        'Menghasilkan leads melalui outreach WhatsApp yang terarah serta mengelola informasi prospek dan aktivitas engagement di sistem CRM.'
      ),
      copy(
        'Identified customer segments by studying course offerings and mapping relevant online communities and WhatsApp groups.',
        'Mengidentifikasi segmen pelanggan dengan mempelajari penawaran kursus serta memetakan komunitas online dan grup WhatsApp yang relevan.'
      ),
    ],
    icon: 'sales',
  },
  {
    company: 'Jalur Lintas Logistik',
    role: copy('Sales Freelance — Railway Logistics Services', 'Sales Freelance — Layanan Logistik Kereta Api'),
    period: copy('November 2025 – March 2026', 'November 2025 – Maret 2026'),
    summary: copy(
      'B2B prospecting for railway logistics services across retailers, contractors, pharmaceutical distributors, procurement representatives, and business owners.',
      'Prospecting B2B untuk layanan logistik kereta api kepada retailer, kontraktor, distributor farmasi, perwakilan procurement, dan pemilik bisnis.'
    ),
    bullets: [
      copy(
        'Built prospect databases of retailers, contractors, and pharmaceutical distributors with potential railway logistics needs through business research and relevant communities.',
        'Membangun database prospek retailer, kontraktor, dan distributor farmasi yang berpotensi membutuhkan logistik kereta api melalui riset bisnis dan komunitas yang relevan.'
      ),
      copy(
        'Introduced railway logistics services through individual outreach to each prospect.',
        'Memperkenalkan layanan logistik kereta api melalui outreach individual kepada setiap prospek.'
      ),
      copy(
        'Engaged procurement representatives and business owners to uncover shipping requirements, present service solutions, and follow up on business opportunities.',
        'Berinteraksi dengan perwakilan procurement dan pemilik bisnis untuk memahami kebutuhan pengiriman, menyampaikan solusi layanan, dan menindaklanjuti peluang bisnis.'
      ),
    ],
    icon: 'logistics',
  },
];

export const crossFunctionalExperiences: SalesExperience[] = [
  {
    company: 'Collins Aerospace (Safran)',
    role: copy('Direct Material Buyer / Project Buyer', 'Direct Material Buyer / Project Buyer'),
    period: copy('May 2024 – July 2025', 'Mei 2024 – Juli 2025'),
    summary: copy(
      'A buyer-side perspective from aerospace production and project procurement, supporting material availability, supplier coordination, commercial decisions, and operational continuity.',
      'Perspektif dari sisi buyer dalam produksi aerospace dan procurement proyek, dengan fokus pada ketersediaan material, koordinasi supplier, keputusan komersial, dan kelangsungan operasional.'
    ),
    bullets: [
      copy('Managed direct, indirect, and CAPEX material buying for production and projects.', 'Mengelola pembelian material direct, indirect, dan CAPEX untuk produksi serta proyek.'),
      copy('Coordinated supplier follow-up, logistics cost optimization, import coordination, and procurement data monitoring.', 'Mengoordinasikan tindak lanjut supplier, optimasi biaya logistik, koordinasi impor, dan monitoring data pengadaan.'),
      copy('Supported project value delivered within allocated budgets, recorded in the portfolio at USD 3.64M.', 'Mendukung nilai proyek yang diselesaikan dalam anggaran, tercatat dalam portofolio sebesar USD 3.64M.'),
      copy('Improved logistics efficiency through 3PL coordination and a sea freight alternative, producing USD 25,000+ monthly logistics savings.', 'Meningkatkan efisiensi logistik melalui koordinasi 3PL dan alternatif sea freight, menghasilkan penghematan logistik USD 25.000+ per bulan.'),
    ],
    icon: 'procurement',
  },
  {
    company: 'Rexline Engineering Indonesia',
    role: copy('Procurement Staff', 'Procurement Staff'),
    period: copy('August 2025 – December 2025', 'Agustus 2025 – Desember 2025'),
    summary: copy(
      'Engineering procurement experience that adds practical understanding of requirements, supplier selection, quotation comparison, Blanket PO consolidation, and negotiation.',
      'Pengalaman procurement engineering yang memperkuat pemahaman praktis tentang kebutuhan material, pemilihan supplier, perbandingan penawaran, konsolidasi Blanket PO, dan negosiasi.'
    ),
    bullets: [
      copy('Consolidated 144 consumable items from multiple material requests into several Blanket Purchase Orders and toward longer-term purchasing arrangements.', 'Mengonsolidasikan 144 item consumable dari beberapa permintaan material menjadi beberapa Blanket Purchase Order dan menuju pengaturan pembelian jangka lebih panjang.'),
      copy('Recorded a 12% average cost reduction across 144 consumable items.', 'Mencatat rata-rata penurunan biaya 12% untuk 144 item consumable.'),
      copy('Compared quotations, evaluated commercial offers, and negotiated supplier prices for electrical material sourcing.', 'Membandingkan penawaran, mengevaluasi penawaran komersial, dan menegosiasikan harga supplier untuk sourcing material elektrikal.'),
      copy('Supported supplier coordination and delivery scheduling across engineering project requirements.', 'Mendukung koordinasi supplier dan penjadwalan pengiriman untuk kebutuhan proyek engineering.'),
    ],
    icon: 'engineering',
  },
  {
    company: 'Hombar Sourcing',
    role: copy('Startup Founder & E-Procurement Platform Lead', 'Startup Founder & E-Procurement Platform Lead'),
    period: copy('December 2025 – November 2026', 'Desember 2025 – November 2026'),
    summary: copy(
      'A business-building experience designing a sourcing service, e-procurement workflow, supplier matching process, and operating model around customer procurement requests.',
      'Pengalaman membangun bisnis melalui perancangan sourcing service, workflow e-procurement, proses supplier matching, dan model operasional berbasis kebutuhan procurement pelanggan.'
    ),
    bullets: [
      copy('Designed an AI-enabled digital sourcing workflow that structures user procurement requests.', 'Merancang workflow sourcing digital berbasis AI yang menyusun permintaan procurement pengguna.'),
      copy('Structured supplier and commodity data for automated supplier identification and matching.', 'Menyusun data supplier dan komoditas untuk identifikasi serta pencocokan supplier secara otomatis.'),
      copy('Designed user request, supplier evaluation, RFQ, quotation comparison, and commercial negotiation support flows.', 'Merancang alur user request, evaluasi supplier, RFQ, perbandingan penawaran, dan dukungan negosiasi komersial.'),
      copy('Translated procurement needs into product flows and operational processes without overstating the maturity of the live platform.', 'Menerjemahkan kebutuhan procurement menjadi alur produk dan proses operasional tanpa melebih-lebihkan kematangan platform yang berjalan.'),
    ],
    icon: 'innovation',
  },
];

export const salesMetrics: SalesMetric[] = [
  {
    value: 'Top 3',
    label: copy('Monthly Sales Performance', 'Performa Sales Bulanan'),
    context: copy('Kunkwan Indonesia', 'Kunkwan Indonesia'),
    icon: 'performance',
  },
  {
    value: 'USD 3.64M',
    label: copy('Project Value Delivered Within Allocated Budgets', 'Nilai Proyek yang Diselesaikan dalam Anggaran'),
    context: copy('Cross-functional project support figure', 'Angka dukungan proyek lintas fungsi'),
    icon: 'project',
  },
  {
    value: 'USD 25,000+',
    label: copy('Monthly Logistics Savings', 'Penghematan Logistik Bulanan'),
    context: copy('3PL and sea freight optimization', 'Optimasi 3PL dan sea freight'),
    icon: 'savings',
  },
  {
    value: '12%',
    label: copy('Average Cost Reduction Across 144 Consumable Items', 'Rata-rata Penurunan Biaya untuk 144 Item Consumable'),
    context: copy('Multiple Blanket PO consolidation', 'Konsolidasi beberapa Blanket PO'),
    icon: 'cost',
  },
  {
    value: '98%',
    label: copy('On-Time Delivery, with 0% Aging PO', 'Pengiriman Tepat Waktu, dengan 0% Aging PO'),
    context: copy('Supplier delivery monitoring result', 'Hasil monitoring pengiriman supplier'),
    icon: 'delivery',
  },
  {
    value: '23%+',
    label: copy('Savings Per Negotiation', 'Penghematan Per Negosiasi'),
    context: copy('Verified portfolio figure; not presented as a sales closing metric', 'Angka portofolio terverifikasi; bukan metrik closing sales'),
    icon: 'negotiation',
  },
];

export const salesCapabilities: SalesCapability[] = [
  { title: copy('Lead Generation', 'Lead Generation'), description: copy('Targeted outreach and prospect discovery across direct messaging, communities, and business research.', 'Outreach terarah dan pencarian prospek melalui direct messaging, komunitas, dan riset bisnis.'), icon: 'lead' },
  { title: copy('Customer Engagement', 'Customer Engagement'), description: copy('Follow-up conversations that move prospects toward consultation, needs discovery, and next steps.', 'Percakapan follow-up yang mengarahkan prospek menuju konsultasi, penggalian kebutuhan, dan langkah berikutnya.'), icon: 'customer' },
  { title: copy('Commercial Negotiation', 'Negosiasi Komersial'), description: copy('Quotation comparison, commercial evaluation, and negotiation grounded in business requirements.', 'Perbandingan penawaran, evaluasi komersial, dan negosiasi berdasarkan kebutuhan bisnis.'), icon: 'commercial' },
  { title: copy('Customer Needs Analysis', 'Analisis Kebutuhan Pelanggan'), description: copy('Understanding operational requirements before presenting a relevant product or service solution.', 'Memahami kebutuhan operasional sebelum menyampaikan solusi produk atau layanan yang relevan.'), icon: 'solution' },
  { title: copy('Market Research', 'Riset Pasar'), description: copy('Segment mapping through course offerings, online communities, industry groups, and business research.', 'Pemetaan segmen melalui penawaran kursus, komunitas online, grup industri, dan riset bisnis.'), icon: 'market' },
  { title: copy('Business Development', 'Business Development'), description: copy('Connecting customer problems, commercial opportunities, partner capabilities, and follow-up actions.', 'Menghubungkan masalah pelanggan, peluang komersial, kemampuan partner, dan tindak lanjut.'), icon: 'strategy' },
];

export const perspectivePoints: LocalizedText[] = [
  copy('Understand how companies evaluate suppliers, quotations, reliability, and operational fit.', 'Memahami bagaimana perusahaan mengevaluasi supplier, penawaran, reliabilitas, dan kesesuaian operasional.'),
  copy('Recognize the priorities behind procurement decisions: cost, delivery, inventory, risk, and continuity.', 'Memahami prioritas di balik keputusan procurement: biaya, pengiriman, inventory, risiko, dan kontinuitas.'),
  copy('Translate customer requirements into a clear value proposition instead of selling a generic service.', 'Menerjemahkan kebutuhan pelanggan menjadi value proposition yang jelas, bukan menawarkan layanan secara generik.'),
  copy('Communicate with procurement representatives and business owners using the language of business requirements.', 'Berkomunikasi dengan perwakilan procurement dan pemilik bisnis menggunakan bahasa kebutuhan bisnis.'),
];

export const salesInitiatives: SalesInitiative[] = [
  {
    title: copy('Hombar Sourcing Service Design', 'Perancangan Sourcing Service Hombar'),
    angle: copy('Business model and customer problem framing', 'Model bisnis dan perumusan masalah pelanggan'),
    description: copy('Designed a sourcing venture around the gap between user procurement requests and relevant supplier options.', 'Merancang venture sourcing berdasarkan kebutuhan untuk menghubungkan permintaan procurement pengguna dengan pilihan supplier yang relevan.'),
    focus: [copy('User request understanding', 'Pemahaman user request'), copy('Supplier matching logic', 'Logika supplier matching'), copy('Operational process design', 'Desain proses operasional')],
  },
  {
    title: copy('AI-Enabled Sourcing Workflow', 'Workflow Sourcing Berbasis AI'),
    angle: copy('Solution development for a structured customer journey', 'Pengembangan solusi untuk customer journey yang terstruktur'),
    description: copy('Translated sourcing requests into structured requirements, commodity identification, automated supplier matching, and a defined sourcing process.', 'Menerjemahkan permintaan sourcing menjadi kebutuhan terstruktur, identifikasi komoditas, supplier matching otomatis, dan proses sourcing yang terdefinisi.'),
    focus: [copy('Requirements analysis', 'Analisis kebutuhan'), copy('Commodity-based matching', 'Matching berbasis komoditas'), copy('Digital product flow', 'Alur produk digital')],
  },
  {
    title: copy('Commercial Sourcing Workflow', 'Workflow Sourcing Komersial'),
    angle: copy('From customer requirement to commercial evaluation', 'Dari kebutuhan pelanggan ke evaluasi komersial'),
    description: copy('Connected supplier identification, RFQ management, quotation comparison, and commercial negotiation support into a clearer service flow.', 'Menghubungkan identifikasi supplier, pengelolaan RFQ, perbandingan penawaran, dan dukungan negosiasi komersial menjadi alur layanan yang lebih jelas.'),
    focus: [copy('Supplier identification', 'Identifikasi supplier'), copy('RFQ management', 'Pengelolaan RFQ'), copy('Quotation comparison', 'Perbandingan penawaran')],
  },
];
