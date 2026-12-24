import type { Language } from '@/i18n/LanguageContext';

export interface LocalizedText {
  en: string;
  id: string;
}

export const copy = (en: string, id: string): LocalizedText => ({ en, id });
export const text = (value: LocalizedText, language: Language): string => value[language];

export type ExperienceGroup = 'sales' | 'commercial' | 'initiative';

export interface SalesRole {
  title: LocalizedText;
  bullets: LocalizedText[];
  highlights: LocalizedText[];
}

export interface SalesExperience {
  company: string;
  role: LocalizedText;
  period: LocalizedText;
  workArrangement?: LocalizedText;
  group: ExperienceGroup;
  summary: LocalizedText;
  bullets: LocalizedText[];
  highlights: LocalizedText[];
  roles?: SalesRole[];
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

export const groupLabels: Record<ExperienceGroup, LocalizedText> = {
  sales: copy('Direct Sales Experience', 'Pengalaman Sales Langsung'),
  commercial: copy('Procurement & Commercial Experience', 'Pengalaman Procurement & Komersial'),
  initiative: copy('Entrepreneurial & Business Development', 'Kewirausahaan & Business Development'),
};

/* Professional Experience — exact CV order:
   Kunkwan → Jalur Lintas → Collins Aerospace → Rexline → Hombar. */
export const professionalExperiences: SalesExperience[] = [
  {
    company: 'Kunkwan Indonesia',
    role: copy('Brand Officer', 'Brand Officer'),
    period: copy('March 2026 – Present', 'Maret 2026 – Saat Ini'),
    workArrangement: copy('Remote', 'Remote'),
    group: 'sales',
    summary: copy(
      'Customer-facing sales role focused on lead generation, prospect follow-up, consultation bookings, and CRM-based prospect management.',
      'Peran sales yang berfokus pada lead generation, tindak lanjut prospek, booking konsultasi, dan pengelolaan prospek berbasis CRM.'
    ),
    bullets: [
      copy('Ranked Top 3 among monthly sales performers by following up with prospective customers to drive consultation bookings.', 'Meraih peringkat Top 3 performa sales bulanan dengan melakukan tindak lanjut calon pelanggan untuk mendorong booking konsultasi.'),
      copy('Generated leads through targeted WhatsApp outreach.', 'Menghasilkan leads melalui outreach WhatsApp yang terarah.'),
      copy('Managed prospect information and engagement activity in the CRM system.', 'Mengelola informasi prospek dan aktivitas engagement di sistem CRM.'),
      copy('Identified customer segments by studying course offerings and mapping relevant online communities and WhatsApp groups.', 'Mengidentifikasi segmen pelanggan dengan mempelajari penawaran kursus serta memetakan komunitas online dan grup WhatsApp yang relevan.'),
    ],
    highlights: [
      copy('Top 3 monthly sales performer', 'Top 3 performer sales bulanan'),
      copy('WhatsApp lead generation & prospect follow-up', 'Lead generation & follow-up melalui WhatsApp'),
      copy('CRM management & customer segmentation', 'Manajemen CRM & segmentasi pelanggan'),
    ],
    icon: 'sales',
  },
  {
    company: 'Jalur Lintas Logistik',
    role: copy('Sales Freelance — Railway Logistics Services', 'Sales Freelance — Layanan Logistik Kereta Api'),
    period: copy('November 2025 – March 2026', 'November 2025 – Maret 2026'),
    workArrangement: copy('Remote / Freelance', 'Remote / Freelance'),
    group: 'sales',
    summary: copy(
      'B2B sales role focused on business research, needs identification, service presentation, and sales follow-up for railway logistics services.',
      'Peran sales B2B yang berfokus pada riset bisnis, identifikasi kebutuhan, presentasi layanan, dan tindak lanjut penjualan untuk layanan logistik kereta api.'
    ),
    bullets: [
      copy('Built prospect databases of retailers, contractors, and pharmaceutical distributors with potential railway logistics needs through business research and relevant communities.', 'Membangun database prospek retailer, kontraktor, dan distributor farmasi yang berpotensi membutuhkan logistik kereta api melalui riset bisnis dan komunitas yang relevan.'),
      copy('Introduced railway logistics services through individual outreach to each prospect.', 'Memperkenalkan layanan logistik kereta api melalui outreach individual kepada setiap prospek.'),
      copy('Engaged procurement representatives and business owners to uncover shipping requirements, present service solutions, and follow up on business opportunities.', 'Berinteraksi dengan perwakilan procurement dan pemilik bisnis untuk menggali kebutuhan pengiriman, menyampaikan solusi layanan, dan menindaklanjuti peluang bisnis.'),
    ],
    highlights: [
      copy('B2B prospect research & database development', 'Riset prospek B2B & pengembangan database'),
      copy('Retailer, contractor & pharmaceutical distributor outreach', 'Outreach retailer, kontraktor & distributor farmasi'),
      copy('Needs identification, service presentation & follow-up', 'Identifikasi kebutuhan, presentasi layanan & follow-up'),
    ],
    icon: 'logistics',
  },
  {
    company: 'Collins Aerospace (Safran)',
    role: copy('Direct Material Buyer & Project Buyer', 'Direct Material Buyer & Project Buyer'),
    period: copy('May 2024 – July 2025', 'Mei 2024 – Juli 2025'),
    group: 'commercial',
    summary: copy(
      'Buyer-side experience in aerospace production and projects that builds commercial negotiation, cost optimization, supplier relationship management, and an understanding of how organizations evaluate suppliers, costs, and commercial proposals.',
      'Pengalaman dari sisi buyer dalam produksi dan proyek aerospace yang membangun negosiasi komersial, optimasi biaya, pengelolaan hubungan supplier, serta pemahaman tentang bagaimana organisasi mengevaluasi supplier, biaya, dan penawaran komersial.'
    ),
    bullets: [],
    roles: [
      {
        title: copy('Direct Material Buyer', 'Direct Material Buyer'),
        bullets: [
          copy('Saved over USD 25,000 per month by implementing a 3PL system, while coordinating short-term needs with planning and annual forecasts with suppliers to avoid production delays.', 'Menghemat lebih dari USD 25.000 per bulan dengan menerapkan sistem 3PL, serta mengoordinasikan kebutuhan jangka pendek dengan planning dan forecast tahunan bersama supplier untuk menghindari keterlambatan produksi.'),
          copy('Achieved the inventory target of under 10 Days on Hand by working closely with suppliers and material planners on deliveries, while maintaining warehouse space and cost efficiency.', 'Mencapai target inventori di bawah 10 Days on Hand dengan bekerja sama erat dengan supplier dan material planner dalam pengiriman, sambil menjaga kapasitas gudang dan efisiensi biaya.'),
          copy('Delivered materials 100% on time to the planner\'s actual requests by managing import clearance with 3PL, monitoring customs channel status, and expediting documentation and SPBB release.', 'Mengirimkan material 100% tepat waktu sesuai permintaan aktual planner dengan mengelola Customs Clearance impor bersama 3PL, memantau status jalur Customs, dan mempercepat dokumen serta rilis SPBB.'),
        ],
        highlights: [
          copy('USD 25,000+ monthly 3PL savings', 'Penghematan 3PL USD 25.000+ per bulan'),
          copy('Under 10 Days on Hand inventory target', 'Target inventori di bawah 10 Days on Hand'),
          copy('100% on-time material delivery', '100% pengiriman material tepat waktu'),
        ],
      },
      {
        title: copy('Project Buyer', 'Project Buyer'),
        bullets: [
          copy('Kept user needs 100% supplied, especially for indirect material, by processing purchase requests, contracts, repeat orders, and vendor justifications and assessing supplier capabilities.', 'Menjaga pemenuhan kebutuhan user 100%, terutama untuk indirect material, dengan memproses Purchase Request, kontrak, repeat order, dan Vendor Justification serta menilai kapabilitas supplier.'),
          copy('Raised on-time delivery to 98% with 0% aging PO by implementing a supplier follow-up system that improved vendor performance tracking.', 'Meningkatkan on-time delivery menjadi 98% dengan 0% aging PO melalui penerapan sistem tindak lanjut supplier yang memperkuat pemantauan performa vendor.'),
          copy('Reduced raw material delivery costs by over USD 30,000 by leveraging 3PL logistics and optimizing shipping schedules.', 'Menurunkan biaya pengiriman raw material lebih dari USD 30.000 dengan memanfaatkan logistik 3PL dan optimasi jadwal pengiriman.'),
          copy('Achieved savings of over 23% per negotiation and 100% on-budget completion for projects worth USD 3,641,942 by monitoring and controlling spend against each project\'s allocated budget.', 'Mencapai penghematan lebih dari 23% per negosiasi dan 100% proyek selesai sesuai anggaran untuk proyek senilai USD 3.641.942 dengan memantau dan mengendalikan spend terhadap anggaran yang dialokasikan untuk setiap proyek.'),
        ],
        highlights: [
          copy('98% on-time delivery with 0% aging PO', '98% on-time delivery dengan 0% aging PO'),
          copy('23%+ savings per negotiation', 'Penghematan 23%+ per negosiasi'),
          copy('USD 3,641,942 projects completed within budget', 'Proyek USD 3.641.942 selesai sesuai anggaran'),
        ],
      },
    ],
    highlights: [],
    icon: 'commercial',
  },
  {
    company: 'Rexline Engineering Indonesia',
    role: copy('Procurement Staff', 'Procurement Staff'),
    period: copy('August 2025 – December 2025', 'Agustus 2025 – Desember 2025'),
    group: 'commercial',
    summary: copy(
      'Procurement experience in an engineering environment that builds negotiation, commercial decision-making, cost understanding, vendor relationship development, and sourcing strategy.',
      'Pengalaman procurement di lingkungan engineering yang membangun negosiasi, pengambilan keputusan komersial, pemahaman biaya, pengembangan hubungan vendor, dan strategi sourcing.'
    ),
    bullets: [
      copy('Cut costs by an average of 12% across 144 consumable items by consolidating them into several Blanket Purchase Orders, while reducing administrative redundancy and optimizing delivery schedules.', 'Menekan biaya rata-rata 12% untuk 144 item consumable dengan mengonsolidasikannya ke dalam beberapa Blanket Purchase Order, sekaligus mengurangi redundansi administrasi dan mengoptimalkan jadwal pengiriman.'),
      copy('Generated over IDR 500 million in cost savings within three months by developing and executing sourcing strategies.', 'Menghasilkan penghematan biaya lebih dari IDR 500 juta dalam tiga bulan melalui penyusunan dan eksekusi strategi sourcing.'),
      copy('Mitigated lead-time delay and stockout risk by expanding vendor partnerships and developing alternative sourcing channels.', 'Mengurangi risiko keterlambatan lead time dan stockout dengan memperluas kemitraan vendor dan mengembangkan jalur sourcing alternatif.'),
      copy('All figures above are procurement cost savings, not sales revenue.', 'Seluruh angka di atas merupakan penghematan biaya procurement, bukan revenue sales.'),
    ],
    highlights: [
      copy('12% average cost reduction across 144 items', 'Penurunan biaya rata-rata 12% untuk 144 item'),
      copy('IDR 500M+ procurement savings in three months', 'Penghematan procurement IDR 500M+ dalam tiga bulan'),
      copy('Vendor expansion & alternative sourcing', 'Perluasan vendor & alternative sourcing'),
    ],
    icon: 'commercial',
  },
  {
    company: 'Hombar Sourcing',
    role: copy('Startup Founder | E-Procurement Platform Lead', 'Startup Founder | E-Procurement Platform Lead'),
    period: copy('December 2025 – November 2026', 'Desember 2025 – November 2026'),
    group: 'initiative',
    summary: copy(
      'Built a digital-supported B2B sourcing service initiative focused on helping industrial and construction buyers identify suppliers, manage sourcing requests, and evaluate commercial options.',
      'Membangun inisiatif layanan sourcing B2B berdukungan digital yang berfokus pada membantu buyer industri dan konstruksi mengidentifikasi supplier, mengelola permintaan sourcing, dan mengevaluasi opsi komersial.'
    ),
    bullets: [
      copy('Identified procurement challenges and market opportunities within industrial and construction supply chains.', 'Mengidentifikasi tantangan procurement dan peluang pasar dalam rantai pasok industri dan konstruksi.'),
      copy('Led development of a digital procurement workflow platform for multi-site and multi-branch organizations, turning procurement needs into structured digital processes.', 'Memimpin pengembangan platform workflow procurement digital untuk organisasi multi-lokasi dan multi-cabang, menerjemahkan kebutuhan procurement menjadi proses digital yang terstruktur.'),
      copy('Standardized end-to-end procurement flows to improve efficiency, transparency, policy compliance, and operational control.', 'Menstandardisasi alur procurement end-to-end untuk meningkatkan efisiensi, transparansi, kepatuhan kebijakan, dan kontrol operasional.'),
      copy('Translated user and customer requirements into product flows and onboarding processes for a consistent user experience.', 'Menerjemahkan kebutuhan pengguna dan pelanggan menjadi alur produk dan proses onboarding untuk pengalaman pengguna yang konsisten.'),
      copy('Conducted market research and prospect outreach to understand potential customer requirements.', 'Melakukan riset pasar dan outreach prospek untuk memahami kebutuhan calon pelanggan.'),
      copy('Developed the service value proposition and business positioning.', 'Mengembangkan value proposition layanan dan posisi bisnis.'),
      copy('Designed service workflows covering supplier identification, RFQ management, quotation comparison, and negotiation support.', 'Merancang alur layanan yang mencakup identifikasi supplier, pengelolaan RFQ, perbandingan penawaran, dan dukungan negosiasi.'),
      copy('Took ownership of business development, service design, and operational development.', 'Mengambil ownership atas business development, service design, dan pengembangan operasional.'),
    ],
    highlights: [
      copy('Digital-supported B2B sourcing service initiative', 'Inisiatif layanan sourcing B2B berdukungan digital'),
      copy('Procurement workflow platform development', 'Pengembangan platform workflow procurement'),
      copy('Business positioning, outreach & sourcing workflows', 'Business positioning, outreach & sourcing workflows'),
    ],
    icon: 'initiative',
  },
];

export const hombarCompetencies: LocalizedText[] = [
  copy('B2B Business Development', 'B2B Business Development'),
  copy('Market Research', 'Riset Pasar'),
  copy('Opportunity Identification', 'Identifikasi Peluang'),
  copy('Value Proposition Development', 'Pengembangan Value Proposition'),
  copy('Commercial Thinking', 'Pola Pikir Komersial'),
  copy('Stakeholder Management', 'Manajemen Stakeholder'),
  copy('Entrepreneurial Ownership', 'Ownership Kewirausahaan'),
];

export const salesMetrics: SalesMetric[] = [
  { value: 'Top 3', label: copy('Monthly Sales Performance', 'Performa Sales Bulanan'), context: copy('Direct sales achievement — Kunkwan Indonesia', 'Pencapaian sales langsung — Kunkwan Indonesia'), icon: 'performance' },
  { value: 'USD 25,000+', label: copy('Monthly Logistics Savings', 'Penghematan Logistik Bulanan'), context: copy('3PL implementation — Collins Aerospace; procurement result, not sales revenue', 'Implementasi 3PL — Collins Aerospace; hasil procurement, bukan revenue sales'), icon: 'savings' },
  { value: '23%+', label: copy('Savings Per Negotiation', 'Penghematan Per Negosiasi'), context: copy('Procurement result, not sales revenue — Collins Aerospace Project Buyer', 'Hasil procurement, bukan revenue sales — Collins Aerospace Project Buyer'), icon: 'negotiation' },
  { value: '98%', label: copy('On-Time Delivery, with 0% Aging PO', 'Pengiriman Tepat Waktu, dengan 0% Aging PO'), context: copy('Supplier follow-up system — Collins Aerospace Project Buyer', 'Sistem tindak lanjut supplier — Collins Aerospace Project Buyer'), icon: 'delivery' },
  { value: 'USD 3,641,942', label: copy('Project Value Completed Within Allocated Budgets', 'Nilai Proyek Selesai Sesuai Anggaran'), context: copy('Spend monitoring across supported projects — Collins Aerospace Project Buyer', 'Monitoring spend proyek yang didukung — Collins Aerospace Project Buyer'), icon: 'project' },
  { value: '12%', label: copy('Average Cost Reduction Across 144 Consumable Items', 'Rata-rata Penurunan Biaya untuk 144 Item Consumable'), context: copy('Blanket PO consolidation — Rexline Engineering Indonesia', 'Konsolidasi Blanket PO — Rexline Engineering Indonesia'), icon: 'cost' },
  { value: 'IDR 500M+', label: copy('Cost Savings Within Three Months', 'Penghematan Biaya dalam Tiga Bulan'), context: copy('Sourcing strategy results — Rexline Engineering Indonesia; procurement cost savings, not sales revenue', 'Hasil strategi sourcing — Rexline Engineering Indonesia; penghematan procurement, bukan revenue sales'), icon: 'savings' },
];

export const salesCapabilities: SalesCapability[] = [
  { title: copy('Lead Generation', 'Lead Generation'), description: copy('Finding potential customers through targeted outreach, business research, and relevant communities.', 'Menemukan calon pelanggan melalui outreach terarah, riset bisnis, dan komunitas yang relevan.'), icon: 'lead' },
  { title: copy('B2B Prospecting & Follow-up', 'Prospecting & Follow-up B2B'), description: copy('Building prospect databases, initiating business conversations, and maintaining consistent follow-up.', 'Membangun database prospek, memulai percakapan bisnis, dan menjaga follow-up yang konsisten.'), icon: 'customer' },
  { title: copy('Customer Needs Analysis', 'Analisis Kebutuhan Pelanggan'), description: copy('Identifying customer requirements and understanding business problems before presenting relevant solutions.', 'Mengidentifikasi kebutuhan pelanggan dan memahami masalah bisnis sebelum menyampaikan solusi yang relevan.'), icon: 'solution' },
  { title: copy('Commercial Understanding', 'Pemahaman Komersial'), description: copy('Evaluating quotations, costs, supplier capabilities, and purchasing considerations through practical Procurement experience.', 'Mengevaluasi penawaran, biaya, kapabilitas supplier, dan pertimbangan pembelian melalui pengalaman Procurement praktis.'), icon: 'commercial' },
  { title: copy('Market Research', 'Riset Pasar'), description: copy('Identifying potential customer segments, researching industries, and mapping relevant business opportunities.', 'Mengidentifikasi segmen calon pelanggan, meneliti industri, dan memetakan peluang bisnis yang relevan.'), icon: 'market' },
  { title: copy('Ownership & Adaptability', 'Ownership & Adaptability'), description: copy('Taking initiative in new business environments, developing solutions, and adapting to different customer and operational contexts.', 'Mengambil inisiatif di lingkungan bisnis baru, mengembangkan solusi, dan beradaptasi dengan berbagai konteks pelanggan dan operasional.'), icon: 'ownership' },
];
