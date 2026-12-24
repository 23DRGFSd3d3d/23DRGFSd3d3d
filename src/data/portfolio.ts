export interface CaseStudy {
  id: string;
  number: string;
  title: string;
  company: string;
  tools: string[];
  keyResult: string;
  overview: string;
}

/* Selected projects shown on the Sales portfolio as evidence of commercial judgment,
   problem-solving, and structured execution in B2B supply contexts. */

export const projects: CaseStudy[] = [
  {
    id: 'project-03',
    number: '03',
    title: '3PL Implementation & Logistics Cost Optimization',
    company: 'Collins Aerospace (Safran)',
    tools: ['3PL Coordination', 'Material Planning', 'Supplier Forecasts'],
    keyResult: 'USD 25,000+ monthly logistics savings',
    overview:
      'Improved logistics cost efficiency by moving material transport from direct air freight to sea freight through a 3PL provider, balancing cost with operational delivery requirements.',
  },
  {
    id: 'project-04',
    number: '04',
    title: 'Blanket PO Consolidation & Cost Optimization',
    company: 'Rexline Engineering Indonesia',
    tools: ['SAP ERP', 'Microsoft Excel', 'Supplier Coordination'],
    keyResult: '12% average cost reduction across 144 consumable items',
    overview:
      'Consolidated 144 consumable items from multiple material requests into several Blanket Purchase Orders after coordination and alignment with users.',
  },
  {
    id: 'project-05',
    number: '05',
    title: 'Electrical Material Sourcing & Cost Optimization',
    company: 'Rexline Engineering Indonesia',
    tools: ['Quotation Analysis', 'Commercial Evaluation', 'Supplier Negotiation'],
    keyResult: 'IDR 500M+ cost savings within three months',
    overview:
      'Sourcing of electrical materials for panel projects through alternative suppliers, quotation comparison and negotiation.',
  },
];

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
