import type { Language } from '@/i18n/LanguageContext';

export interface LocalizedText {
  en: string;
  id: string;
}

export const copy = (en: string, id: string): LocalizedText => ({ en, id });
export const text = (value: LocalizedText, language: Language): string => value[language];

export interface SalesExperience {
  company: string;
  role: LocalizedText;
  period: LocalizedText;
  summary: LocalizedText;
  bullets: LocalizedText[];
  icon: 'sales' | 'logistics' | 'commercial' | 'initiative';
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
  icon: 'lead' | 'customer' | 'commercial' | 'market' | 'solution' | 'ownership';
}

export const salesExperiences: SalesExperience[] = [
  {
    company: 'Kunkwan Indonesia',
    role: copy('Brand Officer', 'Brand Officer'),
    period: copy('March 2026 – Present', 'Maret 2026 – Saat Ini'),
    summary: copy(
      'Customer-facing sales role focused on lead generation, prospect follow-up, consultation bookings, and CRM-based prospect management.',
      'Peran sales yang berfokus pada lead generation, tindak lanjut prospek, booking konsultasi, dan pengelolaan prospek berbasis CRM.'
    ),
    bullets: [
      copy('Ranked Top 3 among monthly sales performers through consistent prospect follow-up and consultation booking activities.', 'Meraih peringkat Top 3 performa sales bulanan melalui konsistensi tindak lanjut prospek dan aktivitas booking konsultasi.'),
      copy('Generated leads through targeted WhatsApp outreach and managed prospective customer interactions and follow-up activities.', 'Menghasilkan leads melalui outreach WhatsApp yang terarah serta mengelola interaksi dan tindak lanjut dengan calon pelanggan.'),
      copy('Used CRM activities and customer segmentation to support prospect management.', 'Menggunakan aktivitas CRM dan segmentasi pelanggan untuk mendukung pengelolaan prospek.'),
      copy('Analyzed course offerings and relevant online communities to identify potential customer opportunities.', 'Menganalisis penawaran kursus dan komunitas online yang relevan untuk mengidentifikasi peluang calon pelanggan.'),
    ],
    icon: 'sales',
  },
  {
    company: 'Jalur Lintas Logistik',
    role: copy('Freelance Sales — Railway Logistics Services', 'Freelance Sales — Layanan Logistik Kereta Api'),
    period: copy('November 2025 – March 2026', 'November 2025 – Maret 2026'),
    summary: copy(
      'B2B sales role focused on prospect research, service introduction, needs identification, and opportunity follow-up for railway logistics services.',
      'Peran sales B2B yang berfokus pada riset prospek, perkenalan layanan, identifikasi kebutuhan, dan tindak lanjut peluang untuk layanan logistik kereta api.'
    ),
    bullets: [
      copy('Built prospect databases covering retailers, contractors, and pharmaceutical distributors.', 'Membangun database prospek yang mencakup retailer, kontraktor, dan distributor farmasi.'),
      copy('Conducted individual outreach to potential business customers and introduced railway logistics services.', 'Melakukan outreach individual kepada calon pelanggan bisnis dan memperkenalkan layanan logistik kereta api.'),
      copy('Engaged procurement representatives and business owners to identify logistics and shipping requirements.', 'Berinteraksi dengan perwakilan procurement dan pemilik bisnis untuk mengidentifikasi kebutuhan logistik dan pengiriman.'),
      copy('Followed up with prospects to develop potential business opportunities.', 'Melakukan tindak lanjut dengan prospek untuk mengembangkan peluang bisnis potensial.'),
    ],
    icon: 'logistics',
  },
];

export const hombarExperience: SalesExperience = {
  company: 'Hombar Sourcing',
  role: copy('Founder & Business Development', 'Founder & Business Development'),
  period: copy('December 2025 – Present', 'Desember 2025 – Saat Ini'),
  summary: copy(
    'Built an independent B2B sourcing service initiative focused on helping industrial and construction buyers identify suppliers, manage sourcing requests, and evaluate commercial options.',
    'Membangun inisiatif layanan sourcing B2B secara independen yang berfokus pada membantu buyer industri dan konstruksi mengidentifikasi supplier, mengelola permintaan sourcing, dan mengevaluasi opsi komersial.'
  ),
  bullets: [
    copy('Identified procurement challenges and market opportunities within industrial and construction supply chains.', 'Mengidentifikasi tantangan procurement dan peluang pasar dalam rantai pasok industri dan konstruksi.'),
    copy('Developed a B2B service concept based on buyer sourcing needs and supplier discovery.', 'Mengembangkan konsep layanan B2B berdasarkan kebutuhan sourcing buyer dan pencarian supplier.'),
    copy('Conducted market research and prospect outreach to understand potential customer requirements.', 'Melakukan riset pasar dan outreach prospek untuk memahami kebutuhan calon pelanggan.'),
    copy('Developed the service value proposition and business positioning.', 'Mengembangkan value proposition layanan dan posisi bisnis.'),
    copy('Designed service workflows covering supplier identification, RFQ management, quotation comparison, and negotiation support.', 'Merancang alur layanan yang mencakup identifikasi supplier, pengelolaan RFQ, perbandingan penawaran, dan dukungan negosiasi.'),
    copy('Took ownership of business development, service design, and operational development.', 'Mengambil ownership atas business development, service design, dan pengembangan operasional.'),
  ],
  icon: 'initiative',
};

export const hombarCompetencies: LocalizedText[] = [
  copy('B2B Business Development', 'B2B Business Development'),
  copy('Market Research', 'Riset Pasar'),
  copy('Opportunity Identification', 'Identifikasi Peluang'),
  copy('Value Proposition Development', 'Pengembangan Value Proposition'),
  copy('Prospect Research & Outreach', 'Riset & Outreach Prospek'),
  copy('Commercial Thinking', 'Pola Pikir Komersial'),
  copy('Stakeholder Management', 'Manajemen Stakeholder'),
  copy('Entrepreneurial Ownership', 'Ownership Kewirausahaan'),
];

export const commercialExperiences: SalesExperience[] = [
  {
    company: 'Collins Aerospace (Safran)',
    role: copy('Direct Material Buyer / Project Buyer', 'Direct Material Buyer / Project Buyer'),
    period: copy('May 2024 – July 2025', 'Mei 2024 – Juli 2025'),
    summary: copy(
      'Buyer-side experience in aerospace production and project procurement that strengthens commercial awareness, supplier coordination, and cross-functional business understanding.',
      'Pengalaman dari sisi buyer dalam produksi aerospace dan procurement proyek yang memperkuat kesadaran komersial, koordinasi supplier, dan pemahaman bisnis lintas fungsi.'
    ),
    bullets: [
      copy('Supported projects worth approximately USD 3.64M within allocated budgets.', 'Mendukung proyek dengan nilai sekitar USD 3.64M dalam alokasi anggaran.'),
      copy('Generated USD 25,000+ in monthly savings through 3PL-related initiatives.', 'Menghasilkan penghematan USD 25.000+ per bulan melalui inisiatif terkait 3PL.'),
      copy('Coordinated import activities.', 'Mengoordinasikan aktivitas impor.'),
      copy('Supported inventory management.', 'Mendukung pengelolaan inventori.'),
    ],
    icon: 'commercial',
  },
  {
    company: 'Rexline Engineering Indonesia',
    role: copy('Procurement Staff', 'Procurement Staff'),
    period: copy('August 2025 – December 2025', 'Agustus 2025 – Desember 2025'),
    summary: copy(
      'Procurement experience in an engineering environment that builds cost understanding, quotation evaluation, negotiation, and supplier relationship management.',
      'Pengalaman procurement di lingkungan engineering yang membangun pemahaman biaya, evaluasi penawaran, negosiasi, dan pengelolaan hubungan supplier.'
    ),
    bullets: [
      copy('Consolidated 144 consumable items into several Blanket Purchase Orders.', 'Mengonsolidasikan 144 item consumable ke dalam beberapa Blanket Purchase Order.'),
      copy('Achieved approximately 12% average cost reduction.', 'Mencapai rata-rata penurunan biaya sekitar 12%.'),
      copy('Maintained 98% on-time delivery and 0% aging PO.', 'Mempertahankan 98% pengiriman tepat waktu dan 0% aging PO.'),
      copy('Achieved 23%+ savings in individual negotiations; these figures are procurement results, not sales revenue.', 'Mencapai penghematan 23%+ dalam negosiasi individual; angka ini merupakan hasil procurement, bukan revenue sales.'),
    ],
    icon: 'commercial',
  },
];

export const salesMetrics: SalesMetric[] = [
  { value: 'Top 3', label: copy('Monthly Sales Performance', 'Performa Sales Bulanan'), context: copy('Kunkwan Indonesia — direct sales achievement', 'Kunkwan Indonesia — pencapaian sales langsung'), icon: 'performance' },
  { value: 'USD 3.64M', label: copy('Project Value Supported Within Allocated Budgets', 'Nilai Proyek yang Didukung dalam Alokasi Anggaran'), context: copy('Cross-functional project support figure — Collins Aerospace', 'Angka dukungan proyek lintas fungsi — Collins Aerospace'), icon: 'project' },
  { value: 'USD 25,000+', label: copy('Monthly Logistics Savings', 'Penghematan Logistik Bulanan'), context: copy('3PL-related initiatives — procurement result, not sales revenue', 'Inisiatif terkait 3PL — hasil procurement, bukan revenue sales'), icon: 'savings' },
  { value: '12%', label: copy('Average Cost Reduction Across 144 Consumable Items', 'Rata-rata Penurunan Biaya untuk 144 Item Consumable'), context: copy('Procurement commercial result — Rexline Engineering', 'Hasil komersial procurement — Rexline Engineering'), icon: 'cost' },
  { value: '98%', label: copy('On-Time Delivery, with 0% Aging PO', 'Pengiriman Tepat Waktu, dengan 0% Aging PO'), context: copy('Procurement delivery result — Rexline Engineering', 'Hasil pengiriman procurement — Rexline Engineering'), icon: 'delivery' },
  { value: '23%+', label: copy('Savings Per Negotiation', 'Penghematan Per Negosiasi'), context: copy('Procurement figure, not a sales closing metric', 'Angka procurement, bukan metrik closing sales'), icon: 'negotiation' },
];

export const salesCapabilities: SalesCapability[] = [
  { title: copy('Lead Generation', 'Lead Generation'), description: copy('Targeted outreach and prospect discovery through direct messaging, communities, and business research.', 'Outreach terarah dan pencarian prospek melalui direct messaging, komunitas, dan riset bisnis.'), icon: 'lead' },
  { title: copy('Prospecting & Follow-up', 'Prospecting & Follow-up'), description: copy('Building prospect lists and maintaining consistent next steps across customer conversations.', 'Membangun daftar prospek dan menjaga langkah tindak lanjut yang konsisten dalam percakapan pelanggan.'), icon: 'customer' },
  { title: copy('Customer Needs Analysis', 'Analisis Kebutuhan Pelanggan'), description: copy('Understanding operational requirements before presenting a relevant service or solution.', 'Memahami kebutuhan operasional sebelum menyampaikan layanan atau solusi yang relevan.'), icon: 'solution' },
  { title: copy('Commercial Negotiation', 'Negosiasi Komersial'), description: copy('Quotation comparison and commercial evaluation grounded in real business requirements.', 'Perbandingan penawaran dan evaluasi komersial berdasarkan kebutuhan bisnis nyata.'), icon: 'commercial' },
  { title: copy('Market Research', 'Riset Pasar'), description: copy('Mapping customer segments through course offerings, communities, industry groups, and business research.', 'Memetakan segmen pelanggan melalui penawaran kursus, komunitas, grup industri, dan riset bisnis.'), icon: 'market' },
  { title: copy('Ownership & Adaptability', 'Ownership & Adaptability'), description: copy('Taking initiative across new industries, customer contexts, and business problems while continuing to learn.', 'Mengambil inisiatif di berbagai industri, konteks pelanggan, dan masalah bisnis sambil terus belajar.'), icon: 'ownership' },
];

export const buyerSellerPoints: LocalizedText[] = [
  copy('Understand how buyers evaluate price, delivery, reliability, operational fit, and supplier risk.', 'Memahami bagaimana buyer mengevaluasi harga, pengiriman, reliabilitas, kesesuaian operasional, dan risiko supplier.'),
  copy('Recognize the stakeholder and business requirements behind a B2B purchasing decision.', 'Memahami kebutuhan stakeholder dan bisnis di balik keputusan pembelian B2B.'),
  copy('Use buyer knowledge to ask better questions and communicate a more relevant value proposition.', 'Menggunakan pengetahuan buyer untuk mengajukan pertanyaan yang lebih baik dan menyampaikan value proposition yang lebih relevan.'),
  copy('Connect customer needs with a practical solution instead of presenting a generic sales message.', 'Menghubungkan kebutuhan pelanggan dengan solusi praktis, bukan menyampaikan pesan sales yang generik.'),
];
