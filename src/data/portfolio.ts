export const positioning =
  'Procurement | Strategic Sourcing | Supply Chain | Process Improvement';

export const headline = positioning.toUpperCase();

export const supportingStatement =
  'Driving procurement efficiency through strategic sourcing, data-driven decisions, and process optimization.';

export const aboutText =
  'A Procurement Professional who combines procurement expertise, commercial understanding, data analysis, and technology to improve business processes and operational efficiency. Hands-on experience in direct, indirect and CAPEX material buying, supplier management and cost optimization across aerospace and engineering industries.';

export interface Achievement {
  value: string;
  label: string;
  icon: 'savings' | 'trending' | 'negotiation' | 'items' | 'ontime' | 'portfolio';
}

export const achievements: Achievement[] = [
  { value: 'USD 25,000+', label: 'Monthly Logistics Savings', icon: 'savings' },
  { value: 'IDR 500M+', label: 'Cost Savings Within Three Months', icon: 'trending' },
  { value: '23%+', label: 'Savings Per Negotiation', icon: 'negotiation' },
  { value: '12%', label: 'Average Cost Reduction Across 144 Consumable Items', icon: 'items' },
  { value: '98%', label: 'On-Time Delivery, with 0% Aging PO', icon: 'ontime' },
  {
    value: 'USD 3.64M',
    label: 'Project Value Delivered Within Allocated Budgets',
    icon: 'portfolio',
  },
];

export interface Experience {
  company: string;
  logo?: string;
  role: string;
  period: string;
  summary: string;
  focus: string[];
  current?: boolean;
}

export const experience: Experience[] = [
  {
    company: 'Collins Aerospace (Safran)',
    logo: '/logos/SAF.PA_BIG.png',
    role: 'Direct Material Buyer / Project Buyer',
    period: 'May 2024 – July 2025',
    summary:
      'Direct, indirect and CAPEX material buying for aerospace production and projects, including supplier follow-up, logistics cost optimization and procurement data monitoring.',
    focus: [
      'Direct, indirect and CAPEX procurement',
      'Supplier follow-up',
      'Logistics cost optimization',
      'Procurement data monitoring',
    ],
  },
  {
    company: 'Rexline Engineering Indonesia',
    logo: '/logos/image.png',
    role: 'Procurement Staff',
    period: 'August 2025 – December 2025',
    summary:
      'Consumable and electrical material sourcing for engineering projects, including Blanket PO consolidation, quotation comparison and supplier negotiation.',
    focus: [
      'Consumable and electrical material sourcing',
      'Blanket PO consolidation',
      'Quotation comparison',
      'Supplier negotiation',
    ],
  },
  {
    company: 'Hombar Sourcing',
    logo: '/logos/LOGO.jpeg',
    role: 'Startup Founder & E-Procurement Platform Lead',
    period: 'December 2025 – November 2026',
    summary:
      'Founder of a sourcing venture designing an AI-enabled digital sourcing workflow that structures user procurement requests and matches them with suppliers.',
    focus: [
      'Digital procurement workflow design',
      'AI-enabled sourcing workflow',
      'Commodity-based supplier matching',
      'Procurement process improvement',
    ],
    current: true,
  },
];

export interface Capability {
  number: string;
  title: string;
  intro: string;
  items: string[];
  icon: 'sourcing' | 'cost' | 'supply' | 'digital';
}

export const capabilities: Capability[] = [
  {
    number: '01',
    title: 'Strategic Sourcing & Procurement',
    intro: 'End-to-end sourcing from supplier identification to purchase order management.',
    items: [
      'Supplier identification',
      'Alternative sourcing',
      'Sourcing strategy',
      'RFQ & quotation management',
      'Direct, indirect & CAPEX procurement',
      'Purchase requisition & PO management',
    ],
    icon: 'sourcing',
  },
  {
    number: '02',
    title: 'Commercial & Cost Optimization',
    intro: 'Commercial evaluation and negotiation that turns analysis into measurable savings.',
    items: [
      'Quotation analysis',
      'Supplier negotiation',
      'Commercial evaluation',
      'Cost reduction',
      'Blanket PO consolidation',
      'Spend analysis',
    ],
    icon: 'cost',
  },
  {
    number: '03',
    title: 'Supplier & Supply Chain Management',
    intro: 'Supplier performance and delivery coordination across the supply chain.',
    items: [
      'Vendor evaluation',
      'Supplier performance monitoring',
      'Delivery follow-up',
      'Supplier relationship management',
      '3PL & import coordination',
      'Inventory & delivery planning',
    ],
    icon: 'supply',
  },
  {
    number: '04',
    title: 'Procurement Analytics & Digital Improvement',
    intro: 'Data-driven monitoring and digital workflow design for procurement processes.',
    items: [
      'Procurement budget monitoring',
      'Spend & PO monitoring',
      'Data consolidation',
      'Workflow automation',
      'Digital procurement workflow design',
      'AI-enabled sourcing workflow',
    ],
    icon: 'digital',
  },
];

export interface ToolGroup {
  label: string;
  tools: string[];
}

export const tools: ToolGroup[] = [
  { label: 'ERP & Procurement Systems', tools: ['SAP ERP'] },
  { label: 'Data Analysis & Productivity', tools: ['Microsoft Excel', 'Microsoft Office'] },
  { label: 'Automation & Reporting', tools: ['VBA Macro', 'Microsoft Outlook'] },
  {
    label: 'AI & Digital Product Development',
    tools: ['ChatGPT', 'Bolt.new', 'Supabase'],
  },
];

export interface CaseStudy {
  id: string;
  number: string;
  title: string;
  company: string;
  logo?: string;
  role?: string;
  rolePlaceholder?: string;
  period?: string;
  periodPlaceholder?: string;
  tools: string[];
  keyResult: string;
  overview: string;
  challenge: string;
  approach: string[];
  results: string[];
  workflow: string[];
  visual: 'po-dashboard' | 'budget-dashboard' | 'logistics' | 'blanket' | 'quotation';
}

export const projects: CaseStudy[] = [
  {
    id: 'project-01',
    number: '01',
    title: 'Automated Supplier Delivery Monitoring System',
    company: 'Collins Aerospace (Safran)',
    logo: '/logos/SAF.PA_BIG.png',
    role: 'Project Buyer',
    periodPlaceholder: '[Period to be confirmed]',
    tools: ['SAP ERP', 'Microsoft Excel', 'VBA Macro', 'Microsoft Outlook'],
    keyResult: '98% on-time delivery with 0% aging PO',
    overview:
      'A more structured supplier follow-up and PO monitoring process built on SAP ERP, Microsoft Excel, VBA Macro and Outlook.',
    challenge:
      'The project team needed better visibility of POs not yet delivered, overdue, or due during the current week.',
    approach: [
      'Extracted PO data from SAP ERP',
      'Processed PO data using Excel and VBA Macro',
      'Identified outstanding, overdue and due-this-week POs',
      'Generated weekly Excel monitoring reports',
      'Prepared supplier email lists',
      'Used VBA Macro to generate and send supplier follow-up emails',
    ],
    results: [
      '98% on-time delivery',
      '0% aging PO',
      'More structured weekly monitoring',
      'More efficient supplier follow-up',
    ],
    workflow: [
      'SAP ERP',
      'Excel + VBA Macro',
      'PO Data Processing',
      'Weekly Report',
      'Supplier Email',
      'Delivery Follow-up',
    ],
    visual: 'po-dashboard',
  },
  {
    id: 'project-02',
    number: '02',
    title: 'Automated Weekly Budget Monitoring Dashboard',
    company: 'Collins Aerospace (Safran)',
    logo: '/logos/SAF.PA_BIG.png',
    rolePlaceholder: '[Role to be confirmed]',
    periodPlaceholder: '[Period to be confirmed]',
    tools: ['SAP ERP', 'Microsoft Excel'],
    keyResult: 'One consolidated weekly view of Indirect Material & CAPEX spending',
    overview:
      'Developed a weekly budget monitoring dashboard for Indirect Material and CAPEX procurement by consolidating SAP procurement data with multiple Excel datasets prepared by project teams and aligned with Finance.',
    challenge:
      'Budget information came from SAP procurement data and multiple project team Excel datasets, which needed consolidation into one reliable weekly view.',
    approach: [
      'Used SAP ERP as the procurement data source',
      'Gathered Excel datasets prepared by project teams',
      'Aligned figures and coverage with Finance',
      'Consolidated and processed the data in Excel',
      'Reported spending through a weekly dashboard',
    ],
    results: [
      'Improved visibility into weekly procurement spending',
      'Consolidated multiple budget sources',
      'Supported Indirect Material and CAPEX budget monitoring',
    ],
    workflow: [
      'SAP Data + Project Team Excel Data',
      'Data Consolidation & Processing',
      'Weekly Budget Monitoring Dashboard',
    ],
    visual: 'budget-dashboard',
  },
  {
    id: 'project-03',
    number: '03',
    title: '3PL Implementation & Logistics Cost Optimization',
    company: 'Collins Aerospace (Safran)',
    logo: '/logos/SAF.PA_BIG.png',
    role: 'Direct Material Buyer',
    period: 'May 2024 – July 2025',
    tools: ['3PL Coordination', 'Material Planning', 'Supplier Forecasts'],
    keyResult: 'USD 25,000+ monthly logistics savings',
    overview:
      'Improved logistics cost efficiency by moving material transport from direct air freight to sea freight through a 3PL provider.',
    challenge:
      'Direct air freight to Bandung was expensive, and limited site warehouse capacity meant deliveries had to follow operational requirements.',
    approach: [
      'Evaluated the existing direct air freight arrangement',
      'Identified alternative shipping methods',
      'Moved to sea freight with 3PL coordination',
      'Aligned delivery schedules with material planning and supplier annual forecasts',
    ],
    results: [
      'USD 25,000+ monthly logistics savings',
      'Inventory target below 10 Days on Hand',
      '100% on-time delivery against planner requests',
      'Supported production continuity',
    ],
    workflow: [],
    visual: 'logistics',
  },
  {
    id: 'project-04',
    number: '04',
    title: 'Blanket PO Consolidation & Cost Optimization',
    company: 'Rexline Engineering Indonesia',
    logo: '/logos/image.png',
    role: 'Procurement Staff',
    period: 'August 2025 – December 2025',
    tools: ['SAP ERP', 'Microsoft Excel', 'Supplier Coordination'],
    keyResult: '12% average cost reduction across 144 consumable items',
    overview:
      'Consolidated 144 consumable items from multiple material requests into several Blanket Purchase Orders after coordination and alignment with users.',
    challenge:
      'Requirements from multiple material requests needed consolidating to improve cost efficiency, reduce repetitive administration and optimize delivery schedules.',
    approach: [
      'Identified 144 consumable items',
      'Consolidated requirements with users',
      'Grouped suitable items',
      'Coordinated supplier pricing and delivery schedules',
      'Managed multiple Blanket POs',
    ],
    results: [
      '12% average cost reduction across 144 consumable items',
      'Reduced repetitive procurement administration',
      'Improved purchasing and delivery scheduling',
    ],
    workflow: [
      'Multiple Material Requests',
      'Requirement Consolidation',
      'Multiple Blanket POs',
      'Supplier Coordination',
      'Cost Optimization',
    ],
    visual: 'blanket',
  },
  {
    id: 'project-05',
    number: '05',
    title: 'Electrical Material Sourcing & Cost Optimization',
    company: 'Rexline Engineering Indonesia',
    logo: '/logos/image.png',
    role: 'Procurement Staff',
    period: 'August 2025 – December 2025',
    tools: ['Quotation Analysis', 'Commercial Evaluation', 'Supplier Negotiation'],
    keyResult: 'IDR 500M+ cost savings within three months',
    overview:
      'Sourcing of electrical materials for panel projects through alternative suppliers, quotation comparison and negotiation.',
    challenge:
      'Competitive pricing and suitable suppliers were needed to meet project requirements.',
    approach: [
      'Identified alternative suppliers',
      'Collected and compared multiple quotations',
      'Evaluated commercial offers',
      'Negotiated supplier prices',
      'Selected suppliers based on commercial considerations and material requirements',
    ],
    results: ['IDR 500M+ cost savings within three months', 'Supported material procurement for panel projects'],
    workflow: [
      'Supplier Identification',
      'Quotation Collection',
      'Commercial Comparison',
      'Negotiation',
      'Selection',
      'Cost Savings',
    ],
    visual: 'quotation',
  },
];

export const innovation = {
  title: 'Hombar Sourcing — AI-Enabled Digital Sourcing Workflow',
  role: 'Startup Founder & E-Procurement Platform Lead',
  period: 'December 2025 – November 2026',
  description:
    'Designed and developed an AI-enabled digital sourcing workflow that translates user procurement requests into structured sourcing requirements and matches them with relevant suppliers based on their commodity offerings.',
  contributions: [
    'Translated procurement requirements into structured digital workflows.',
    'Designed end-to-end user request and supplier matching processes.',
    'Developed AI-enabled understanding of sourcing requests.',
    'Designed commodity-based supplier matching without manual supplier selection.',
    'Structured supplier and commodity data for automated sourcing.',
    'Translated procurement needs into product flows and operational processes.',
  ],
  workflow: [
    'User Request',
    'AI-Based Request Understanding',
    'Commodity Identification',
    'Automated Supplier Matching',
    'Structured Sourcing Process',
  ],
  skills: [
    'Digital Procurement',
    'AI-enabled Workflow Design',
    'Procurement Process Design',
    'Supplier Data Structuring',
    'Requirements Analysis',
    'Product Development',
    'Process Automation',
  ],
};

export const education = {
  degree: "Bachelor's Degree in Industrial Engineering",
  school: 'Universitas Sumatera Utara',
  period: 'August 2019 – June 2023',
  courses: [
    { name: 'Procurement & Strategic Sourcing', provider: 'Udemy', year: '2025' },
    { name: 'Effective Vendor Management', provider: 'Consultrain', year: '2025' },
    {
      name: 'Production Planning & Inventory Control',
      provider: 'Anak Teknik Indonesia',
      year: '2024',
    },
    { name: 'Negotiation Skills', provider: 'SRC Consultrain', year: '2024' },
    { name: 'Demand Forecasting', provider: 'Diklat Kerja', year: '2024' },
  ],
};

export const contact = {
  email: 'aldikobanjarnahor2@gmail.com',
  phone: '+62 857 2036 4280',
  linkedin: 'https://linkedin.com/in/aldiko-banjarnahor-a36b77243',
  location: 'Indonesia',
};

/* Illustrative sample data — clearly labeled as fictional, never real company data. */

export const poDashboardSample = {
  summary: [
    { label: 'Total Open POs', value: '142' },
    { label: 'Overdue POs', value: '6' },
    { label: 'Due This Week', value: '18' },
    { label: 'On-Track POs', value: '118' },
  ],
  rows: [
    { po: 'PO-4482', supplier: 'Supplier A', status: 'On-Track', due: 'Week 12' },
    { po: 'PO-4487', supplier: 'Supplier B', status: 'Overdue', due: 'Week 10' },
    { po: 'PO-4491', supplier: 'Supplier C', status: 'Due This Week', due: 'Week 12' },
    { po: 'PO-4495', supplier: 'Supplier D', status: 'On-Track', due: 'Week 14' },
    { po: 'PO-4498', supplier: 'Supplier E', status: 'Overdue', due: 'Week 9' },
    { po: 'PO-4501', supplier: 'Supplier F', status: 'Due This Week', due: 'Week 12' },
  ],
};

export const budgetDashboardSample = {
  kpis: [
    { label: 'Allocated Budget', value: 'USD 1.20M' },
    { label: 'Committed Spending', value: 'USD 0.84M' },
    { label: 'Remaining Budget', value: 'USD 0.36M' },
  ],
  projects: [
    { name: 'Project A', share: 72 },
    { name: 'Project B', share: 58 },
    { name: 'Project C', share: 41 },
    { name: 'Project D', share: 25 },
  ],
};

export const quotationSample = {
  items: [
    { supplier: 'Supplier A', priceIndex: 100, leadtime: '4 weeks', note: 'Baseline quotation' },
    { supplier: 'Supplier B', priceIndex: 88, leadtime: '5 weeks', note: 'Lowest evaluated price' },
    { supplier: 'Supplier C', priceIndex: 94, leadtime: '3 weeks', note: 'Fastest lead time' },
  ],
};
