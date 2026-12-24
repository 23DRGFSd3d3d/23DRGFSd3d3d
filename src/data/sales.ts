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
  icon: 'sales' | 'logistics' | 'procurement' | 'engineering' | 'initiative';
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
      'Customer-facing sales experience focused on consultation bookings, targeted outreach, CRM activity, and customer segment discovery.',
      'Pengalaman sales yang berfokus pada booking konsultasi, outreach terarah, aktivitas CRM, dan identifikasi segmen pelanggan.'
    ),
    bullets: [
      copy('Ranked Top 3 among monthly sales performers by following up with prospective customers to drive consultation bookings.', 'Meraih peringkat Top 3 performa sales bulanan melalui tindak lanjut calon pelanggan untuk mendorong booking konsultasi.'),
      copy('Generated leads through targeted WhatsApp outreach and managed prospect information and engagement activity in the CRM system.', 'Menghasilkan leads melalui outreach WhatsApp yang terarah serta mengelola informasi prospek dan aktivitas engagement di sistem CRM.'),
      copy('Identified customer segments by studying course offerings and mapping relevant online communities and WhatsApp groups.', 'Mengidentifikasi segmen pelanggan dengan mempelajari penawaran kursus serta memetakan komunitas online dan grup WhatsApp yang relevan.'),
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
      copy('Built prospect databases of retailers, contractors, and pharmaceutical distributors with potential railway logistics needs through business research and relevant communities.', 'Membangun database prospek retailer, kontraktor, dan distributor farmasi yang berpotensi membutuhkan logistik kereta api melalui riset bisnis dan komunitas yang relevan.'),
      copy('Introduced railway logistics services through individual outreach to potential business customers.', 'Memperkenalkan layanan logistik kereta api melalui outreach individual kepada calon pelanggan bisnis.'),
      copy('Engaged procurement representatives and business owners to uncover shipping requirements, present service solutions, and follow up on business opportunities.', 'Berinteraksi dengan perwakilan procurement dan pemilik bisnis untuk memahami kebutuhan pengiriman, menyampaikan solusi layanan, dan menindaklanjuti peluang bisnis.'),
    ],
    icon: 'logistics',
  },
];

export const crossFunctionalExperiences: SalesExperience[] = [
  {
    company: 'Collins Aerospace (Safran)',
    role: copy('Direct Material Buyer / Project Buyer', 'Direct Material Buyer / Project Buyer'),
    period: copy('May 2024 – July 2025', 'Mei 2024 – Juli 2025'),
    summary: copy('Buyer-side experience in aerospace production and project procurement, connecting material availability, suppliers, logistics, budgets, and operational continuity.', 'Pengalaman dari sisi buyer dalam produksi aerospace dan procurement proyek, yang menghubungkan ketersediaan material, supplier, logistik, anggaran, dan kontinuitas operasional.'),
    bullets: [
      copy('Supported project value delivered within allocated budgets, recorded in the portfolio at USD 3.64M.', 'Mendukung nilai proyek yang diselesaikan dalam anggaran, tercatat dalam portofolio sebesar USD 3.64M.'),
      copy('Improved logistics efficiency through 3PL and sea freight coordination, producing USD 25,000+ monthly logistics savings.', 'Meningkatkan efisiensi logistik melalui koordinasi 3PL dan sea freight, menghasilkan penghematan logistik USD 25.000+ per bulan.'),
      copy('Coordinated supplier follow-up, import logistics, material planning, and procurement data monitoring.', 'Mengoordinasikan tindak lanjut supplier, logistik impor, perencanaan material, dan monitoring data procurement.'),
    ],
    icon: 'procurement',
  },
  {
    company: 'Rexline Engineering Indonesia',
    role: copy('Procurement Staff', 'Procurement Staff'),
    period: copy('August 2025 – December 2025', 'Agustus 2025 – Desember 2025'),
    summary: copy('Engineering procurement experience that strengthens understanding of buyer requirements, commercial evaluation, supplier selection, negotiation, and delivery reliability.', 'Pengalaman procurement engineering yang memperkuat pemahaman tentang kebutuhan buyer, evaluasi komersial, pemilihan supplier, negosiasi, dan reliabilitas pengiriman.'),
    bullets: [
      copy('Consolidated 144 consumable items from multiple requests into several Blanket Purchase Orders without implying one PO contained all items.', 'Mengonsolidasikan 144 item consumable dari beberapa permintaan menjadi beberapa Blanket Purchase Order tanpa menyiratkan seluruh item berada dalam satu PO.'),
      copy('Recorded a 12% average cost reduction across 144 consumable items.', 'Mencatat rata-rata penurunan biaya 12% untuk 144 item consumable.'),
      copy('Compared quotations, evaluated commercial offers, and negotiated supplier prices for electrical material sourcing.', 'Membandingkan penawaran, mengevaluasi penawaran komersial, dan menegosiasikan harga supplier untuk sourcing material elektrikal.'),
      copy('Portfolio figures also include 98% on-time delivery with 0% aging PO and 23%+ savings per negotiation; these remain procurement figures, not sales revenue.', 'Angka portofolio juga mencakup 98% pengiriman tepat waktu dengan 0% aging PO dan 23%+ penghematan per negosiasi; angka ini tetap merupakan angka procurement, bukan revenue sales.'),
    ],
    icon: 'engineering',
  },
  {
    company: 'Hombar Sourcing',
    role: copy('Startup Founder & E-Procurement Platform Lead', 'Startup Founder & E-Procurement Platform Lead'),
    period: copy('December 2025 – November 2026', 'Desember 2025 – November 2026'),
    summary: copy('Entrepreneurial initiative focused on identifying sourcing problems, shaping a service concept, and designing workflows around user procurement requirements.', 'Inisiatif kewirausahaan yang berfokus pada identifikasi masalah sourcing, perumusan konsep layanan, dan desain workflow berdasarkan kebutuhan procurement pengguna.'),
    bullets: [
      copy('Designed a sourcing service and e-procurement workflow that structures user requests and matches them with relevant suppliers.', 'Merancang sourcing service dan workflow e-procurement yang menyusun permintaan pengguna dan mencocokkannya dengan supplier yang relevan.'),
      copy('Structured supplier and commodity information for supplier identification and evaluation.', 'Menyusun informasi supplier dan komoditas untuk identifikasi serta evaluasi supplier.'),
      copy('Designed RFQ, quotation comparison, and commercial negotiation support flows.', 'Merancang alur RFQ, perbandingan penawaran, dan dukungan negosiasi komersial.'),
      copy('Demonstrates ownership, initiative, and business model thinking without overstating the maturity of the live platform.', 'Menunjukkan ownership, inisiatif, dan business model thinking tanpa melebih-lebihkan kematangan platform yang berjalan.'),
    ],
    icon: 'initiative',
  },
];

export const salesMetrics: SalesMetric[] = [
  { value: 'Top 3', label: copy('Monthly Sales Performance', 'Performa Sales Bulanan'), context: copy('Kunkwan Indonesia', 'Kunkwan Indonesia'), icon: 'performance' },
  { value: 'USD 3.64M', label: copy('Project Value Delivered Within Allocated Budgets', 'Nilai Proyek yang Diselesaikan dalam Anggaran'), context: copy('Cross-functional project support figure', 'Angka dukungan proyek lintas fungsi'), icon: 'project' },
  { value: 'USD 25,000+', label: copy('Monthly Logistics Savings', 'Penghematan Logistik Bulanan'), context: copy('3PL and sea freight optimization', 'Optimasi 3PL dan sea freight'), icon: 'savings' },
  { value: '12%', label: copy('Average Cost Reduction Across 144 Consumable Items', 'Rata-rata Penurunan Biaya untuk 144 Item Consumable'), context: copy('Procurement commercial result', 'Hasil komersial procurement'), icon: 'cost' },
  { value: '98%', label: copy('On-Time Delivery, with 0% Aging PO', 'Pengiriman Tepat Waktu, dengan 0% Aging PO'), context: copy('Procurement delivery monitoring result', 'Hasil monitoring pengiriman procurement'), icon: 'delivery' },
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

export const hombarInitiatives: LocalizedText[] = [
  copy('Identifying the gap between user procurement requests and relevant supplier options.', 'Mengidentifikasi gap antara permintaan procurement pengguna dan pilihan supplier yang relevan.'),
  copy('Designing a sourcing service and operating workflow around customer requirements.', 'Merancang sourcing service dan workflow operasional berdasarkan kebutuhan pelanggan.'),
  copy('Developing supplier identification, evaluation, RFQ, quotation comparison, and negotiation support flows.', 'Mengembangkan alur identifikasi dan evaluasi supplier, RFQ, perbandingan penawaran, serta dukungan negosiasi.'),
];
