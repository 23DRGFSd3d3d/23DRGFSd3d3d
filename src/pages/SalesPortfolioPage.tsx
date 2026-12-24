import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  CircleDollarSign,
  Factory,
  Handshake,
  LineChart,
  Lightbulb,
  Mail,
  MapPin,
  MessageCircle,
  Network,
  Phone,
  Route,
  Search,
  Target,
  TrendingUp,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { SalesNav } from '@/components/SalesNav';
import { Reveal } from '@/components/Reveal';
import { LanguageProvider, useLanguage } from '@/i18n/LanguageContext';
import { contact, education, projects } from '@/data/portfolio';
import {
  buyerSellerPoints,
  copy,
  crossFunctionalExperiences,
  hombarInitiatives,
  salesCapabilities,
  salesExperiences,
  salesMetrics,
  text,
  type LocalizedText,
  type SalesCapability,
  type SalesExperience,
  type SalesMetric,
} from '@/data/sales';

const salesProjectIds = ['project-03', 'project-04', 'project-05'];
const experienceIcons: Record<SalesExperience['icon'], LucideIcon> = { sales: TrendingUp, logistics: Route, procurement: Factory, engineering: Briefcase, initiative: Lightbulb };
const metricIcons: Record<SalesMetric['icon'], LucideIcon> = { performance: TrendingUp, project: Briefcase, savings: CircleDollarSign, cost: LineChart, delivery: BadgeCheck, negotiation: Handshake };
const capabilityIcons: Record<SalesCapability['icon'], LucideIcon> = { lead: Target, customer: MessageCircle, commercial: Handshake, market: Search, solution: Users, ownership: Network };

const profile = copy(
  'An early-career commercial professional with direct experience in Sales, B2B prospecting, Procurement, Strategic Sourcing, and Supply Chain. I combine customer-facing exposure with analytical thinking, business understanding, ownership, and a strong willingness to learn.',
  'Profesional komersial early-career dengan pengalaman langsung di Sales, prospecting B2B, Procurement, Strategic Sourcing, dan Supply Chain. Saya menggabungkan pengalaman berhadapan dengan pelanggan dengan pola pikir analitis, pemahaman bisnis, ownership, dan kemauan belajar yang kuat.'
);
const buyerSellerIntro = copy(
  'My Procurement background gives me practical insight into how buyers evaluate price, delivery, supplier reliability, operational fit, and commercial value. That perspective helps me ask better questions, understand stakeholder priorities, and communicate solutions more meaningfully.',
  'Latar belakang Procurement memberi saya pemahaman praktis tentang bagaimana buyer mengevaluasi harga, pengiriman, reliabilitas supplier, kesesuaian operasional, dan nilai komersial. Perspektif ini membantu saya mengajukan pertanyaan yang lebih baik, memahami prioritas stakeholder, dan menyampaikan solusi dengan lebih relevan.'
);

export function SalesPortfolioPage() {
  return <LanguageProvider><SalesContent /></LanguageProvider>;
}

function SalesContent() {
  const { language, t: procurementText } = useLanguage();
  const t = (value: LocalizedText): string => text(value, language);
  const selectedProjects = projects.filter((project) => salesProjectIds.includes(project.id));

  return (
    <div className="bg-white font-sans text-navy-900 antialiased">
      <SalesNav />
      <main>
        <section id="overview" className="bg-navy-950 pb-20 pt-36 text-white sm:pb-24 sm:pt-44">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <p className="text-[11px] font-bold uppercase tracking-widest2 text-accent-300">Management Trainee Sales Candidate</p>
              <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">Aldiko Banjar Nahor</h1>
              <div className="mt-6 h-1 w-16 bg-accent-500" />
              <p className="mt-6 max-w-3xl text-xs font-bold uppercase leading-relaxed tracking-widest2 text-navy-200 sm:text-sm">Sales &amp; Business Development | B2B Customer Growth</p>
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-navy-100 sm:text-lg">{t(copy('Early-career commercial professional with hands-on experience in customer outreach, prospecting, CRM activity, and service development, strengthened by a practical background in Procurement, Strategic Sourcing, and Supply Chain.', 'Profesional komersial early-career dengan pengalaman langsung dalam customer outreach, prospecting, aktivitas CRM, dan pengembangan layanan, diperkuat oleh latar belakang praktis di Procurement, Strategic Sourcing, dan Supply Chain.'))}</p>
              <div className="mt-9 flex flex-wrap gap-4"><a href="#experience" className="inline-flex items-center gap-2 rounded bg-accent-600 px-6 py-3 text-sm font-bold text-white hover:bg-accent-700">{t(copy('Explore Sales Experience', 'Jelajahi Pengalaman Sales'))}<ArrowRight className="h-4 w-4" /></a><a href="#contact" className="rounded border border-white/30 px-6 py-3 text-sm font-bold text-white hover:border-accent-300 hover:text-accent-300">{t(copy('Contact Me', 'Hubungi Saya'))}</a></div>
            </Reveal>
          </div>
        </section>

        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal><SectionEyebrow label={t(copy('Professional Profile', 'Profil Profesional'))} /><p className="max-w-4xl text-lg leading-relaxed text-navy-700">{t(profile)}</p></Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3"><ProfileCard icon={MessageCircle} title={t(copy('Customer-facing experience', 'Pengalaman berhadapan dengan pelanggan'))} description={t(copy('Prospecting, outreach, follow-up, consultation booking, service presentation, and customer engagement.', 'Prospecting, outreach, follow-up, booking konsultasi, presentasi layanan, dan customer engagement.'))} /><ProfileCard icon={LineChart} title={t(copy('Analytical commercial thinking', 'Pola pikir komersial analitis'))} description={t(copy('Uses research, CRM activity, requirements, quotations, and business context to support better decisions.', 'Menggunakan riset, aktivitas CRM, kebutuhan, penawaran, dan konteks bisnis untuk mendukung keputusan yang lebih baik.'))} /><ProfileCard icon={Lightbulb} title={t(copy('Learning and ownership potential', 'Potensi belajar dan ownership'))} description={t(copy('Takes initiative across customer, procurement, logistics, and entrepreneurial contexts while continuing to learn.', 'Mengambil inisiatif di berbagai konteks customer, procurement, logistik, dan kewirausahaan sambil terus belajar.'))} /></div>
            <Reveal delay={100}><div className="mt-10 rounded-xl border border-navy-100 bg-navy-50 p-5 sm:flex sm:items-center sm:justify-between sm:gap-6"><div><p className="text-[11px] font-bold uppercase tracking-widest2 text-accent-600">{t(copy('Education foundation', 'Fondasi pendidikan'))}</p><p className="mt-2 text-sm font-bold text-navy-950">{education.degree}</p><p className="mt-1 text-sm text-navy-600">{education.school} · {education.period}</p></div><p className="mt-4 text-sm leading-relaxed text-navy-700 sm:mt-0 sm:max-w-md">{t(copy('Industrial Engineering supports structured problem-solving, process thinking, and comfort with business operations.', 'Teknik Industri mendukung problem-solving terstruktur, process thinking, dan pemahaman terhadap operasi bisnis.'))}</p></div></Reveal>
          </div>
        </section>

        <section id="experience" className="bg-navy-50 py-20 sm:py-24"><div className="mx-auto max-w-6xl px-6"><Reveal><SectionEyebrow label={t(copy('Sales Experience', 'Pengalaman Sales'))} /><h2 className="text-3xl font-bold text-navy-950 sm:text-4xl">{t(copy('Customer conversations, prospecting, and opportunity follow-up', 'Percakapan pelanggan, prospecting, dan tindak lanjut peluang'))}</h2><p className="mt-4 max-w-3xl text-base leading-relaxed text-navy-700">{t(copy('Direct Sales experience is the core of this portfolio, supported by clear examples of outreach, customer research, service communication, and follow-through.', 'Pengalaman langsung di Sales menjadi inti portfolio ini, didukung contoh outreach, riset pelanggan, komunikasi layanan, dan konsistensi follow-through.'))}</p></Reveal><div className="relative mt-12 border-l-2 border-navy-200 pl-6 sm:pl-10">{salesExperiences.map((experience, index) => <ExperienceCard key={experience.company} experience={experience} language={language} delay={index * 100} />)}</div></div></section>

        <section id="achievements" className="bg-white py-20 sm:py-24"><div className="mx-auto max-w-6xl px-6"><Reveal><SectionEyebrow label={t(copy('Selected Achievements', 'Pencapaian Terpilih'))} /><h2 className="text-3xl font-bold text-navy-950 sm:text-4xl">{t(copy('Commercial performance with original context', 'Performa komersial dengan konteks asli'))}</h2><p className="mt-4 max-w-3xl text-base leading-relaxed text-navy-700">{t(copy('Top 3 monthly sales performance leads the section. Procurement figures are clearly identified as cross-functional or procurement achievements, not sales revenue.', 'Top 3 performa sales bulanan menjadi fokus utama. Angka Procurement diberi konteks sebagai pencapaian lintas fungsi atau procurement, bukan revenue sales.'))}</p></Reveal><div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{salesMetrics.map((metric, index) => <MetricCard key={metric.value} metric={metric} language={language} delay={index * 70} />)}</div></div></section>

        <section id="capabilities" className="bg-navy-50 py-20 sm:py-24"><div className="mx-auto max-w-6xl px-6"><Reveal><SectionEyebrow label={t(copy('Sales & Commercial Capabilities', 'Kompetensi Sales & Komersial'))} /><h2 className="text-3xl font-bold text-navy-950 sm:text-4xl">{t(copy('A foundation for growth in Sales and Business Development', 'Fondasi untuk berkembang di Sales dan Business Development'))}</h2></Reveal><div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{salesCapabilities.map((capability, index) => <CapabilityCard key={capability.title.en} capability={capability} language={language} delay={index * 70} />)}</div></div></section>

        <section id="business-understanding" className="bg-navy-950 py-20 text-white sm:py-24"><div className="mx-auto max-w-6xl px-6"><div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center"><Reveal><SectionEyebrow dark label={t(copy('Business Understanding Beyond Sales', 'Pemahaman Bisnis di Luar Sales'))} /><h2 className="text-3xl font-bold leading-tight sm:text-4xl">{t(copy('Understanding the buyer side makes the seller more relevant.', 'Memahami sisi buyer membuat seller lebih relevan.'))}</h2><p className="mt-5 text-base leading-relaxed text-navy-200">{t(buyerSellerIntro)}</p></Reveal><div className="grid gap-3 sm:grid-cols-2">{buyerSellerPoints.map((point, index) => <Reveal key={point.en} delay={index * 80}><div className="flex h-full gap-3 rounded-lg border border-white/10 bg-white/[0.06] p-5"><BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent-300" /><p className="text-sm leading-relaxed text-navy-100">{t(point)}</p></div></Reveal>)}</div></div><div className="mt-12 grid gap-5 md:grid-cols-3">{crossFunctionalExperiences.map((experience, index) => <CrossFunctionalCard key={experience.company} experience={experience} language={language} delay={index * 90} />)}</div></div></section>

        <section id="initiatives" className="bg-white py-20 sm:py-24"><div className="mx-auto max-w-6xl px-6"><Reveal><SectionEyebrow label={t(copy('Entrepreneurial Initiative & Selected Projects', 'Inisiatif Kewirausahaan & Proyek Terpilih'))} /><h2 className="text-3xl font-bold text-navy-950 sm:text-4xl">{t(copy('From business problem to structured opportunity', 'Dari masalah bisnis menjadi peluang yang terstruktur'))}</h2><p className="mt-4 max-w-3xl text-base leading-relaxed text-navy-700">{t(copy('Hombar Sourcing is shown as an initiative in business problem identification, service design, and operational ownership. Selected projects add evidence of commercial judgment and problem-solving without overwhelming the Sales story.', 'Hombar Sourcing ditampilkan sebagai inisiatif dalam identifikasi masalah bisnis, service design, dan ownership operasional. Proyek terpilih menambah bukti commercial judgment dan problem-solving tanpa memenuhi cerita Sales dengan detail teknis.'))}</p></Reveal><div className="mt-10 grid gap-5 lg:grid-cols-3"><div className="rounded-xl border border-accent-200 bg-accent-50 p-6 lg:col-span-3"><div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-600 text-white"><Lightbulb className="h-5 w-5" /></span><div><h3 className="text-lg font-bold text-navy-950">Hombar Sourcing</h3><p className="text-xs text-navy-600">{t(copy('Startup Founder & E-Procurement Platform Lead · December 2025 – November 2026', 'Startup Founder & E-Procurement Platform Lead · Desember 2025 – November 2026'))}</p></div></div><div className="mt-6 grid gap-3 md:grid-cols-3">{hombarInitiatives.map((item) => <div key={item.en} className="rounded-lg border border-accent-200 bg-white/70 p-4 text-sm leading-relaxed text-navy-700">{t(item)}</div>)}</div></div></div><div className="mt-8 grid gap-5 md:grid-cols-3">{selectedProjects.map((project, index) => <Reveal key={project.id} delay={index * 80}><article className="flex h-full flex-col rounded-xl border border-navy-100 bg-white p-5 transition-all hover:-translate-y-1 hover:border-accent-300 hover:shadow-lg"><p className="text-[10px] font-bold uppercase tracking-widest2 text-accent-600">{t(copy(`Project ${project.number}`, `Proyek ${project.number}`))}</p><h3 className="mt-3 text-base font-bold leading-snug text-navy-950">{procurementText(project.title)}</h3><p className="mt-2 text-xs font-medium text-navy-600">{project.company}</p><p className="mt-4 flex-1 text-sm leading-relaxed text-navy-700">{procurementText(project.overview)}</p><p className="mt-4 rounded bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">{procurementText(project.keyResult)}</p></article></Reveal>)}</div></div></section>

        <EducationSection language={language} />
        <ContactSection language={language} />
      </main>
      <footer className="bg-navy-950 py-8 text-center"><p className="text-xs text-navy-300">© {new Date().getFullYear()} Aldiko Banjar Nahor. {t(copy('All rights reserved.', 'Hak cipta dilindungi.'))}</p></footer>
    </div>
  );
}

function SectionEyebrow({ label, dark = false }: { label: string; dark?: boolean }) { return <p className={`mb-2 text-[11px] font-bold uppercase tracking-widest2 ${dark ? 'text-accent-300' : 'text-accent-600'}`}>{label}</p>; }
function ProfileCard({ icon: Icon, title, description }: { icon: LucideIcon; title: string; description: string }) { return <Reveal><div className="h-full rounded-xl border border-navy-100 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-navy-300 hover:shadow-md"><Icon className="h-5 w-5 text-accent-600" /><h3 className="mt-4 text-sm font-bold text-navy-950">{title}</h3><p className="mt-2 text-sm leading-relaxed text-navy-600">{description}</p></div></Reveal>; }

function ExperienceCard({ experience, language, delay }: { experience: SalesExperience; language: 'en' | 'id'; delay: number }) { const Icon = experienceIcons[experience.icon]; return <Reveal delay={delay} className="relative mb-6 last:mb-0"><span className="absolute -left-[31px] top-6 h-4 w-4 rounded-full border-2 border-accent-500 bg-accent-500 sm:-left-[47px]" /><article className="rounded-xl border border-navy-100 bg-white p-6 shadow-sm transition-all hover:border-navy-300 hover:shadow-md"><div className="flex items-start gap-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-50 text-accent-600"><Icon className="h-5 w-5" /></span><div><h3 className="text-lg font-bold text-navy-950">{experience.company}</h3><p className="mt-1 text-sm font-medium text-navy-800">{text(experience.role, language)}</p><p className="mt-0.5 text-xs text-navy-500">{text(experience.period, language)}</p></div></div><p className="mt-5 text-sm leading-relaxed text-navy-700">{text(experience.summary, language)}</p><div className="mt-5 grid gap-2 sm:grid-cols-2">{experience.bullets.map((bullet) => <div key={bullet.en} className="flex gap-2 rounded border border-navy-100 bg-navy-50 px-3 py-2 text-xs leading-relaxed text-navy-700"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />{text(bullet, language)}</div>)}</div></article></Reveal>; }

function CrossFunctionalCard({ experience, language, delay }: { experience: SalesExperience; language: 'en' | 'id'; delay: number }) { const Icon = experienceIcons[experience.icon]; return <Reveal delay={delay}><article className="h-full rounded-xl border border-white/10 bg-white/[0.06] p-5"><Icon className="h-5 w-5 text-accent-300" /><h3 className="mt-4 text-base font-bold text-white">{experience.company}</h3><p className="mt-1 text-xs text-navy-300">{text(experience.role, language)} · {text(experience.period, language)}</p><p className="mt-4 text-sm leading-relaxed text-navy-200">{text(experience.summary, language)}</p><ul className="mt-4 space-y-2">{experience.bullets.map((bullet) => <li key={bullet.en} className="flex gap-2 text-xs leading-relaxed text-navy-300"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400" />{text(bullet, language)}</li>)}</ul></article></Reveal>; }

function MetricCard({ metric, language, delay }: { metric: SalesMetric; language: 'en' | 'id'; delay: number }) { const Icon = metricIcons[metric.icon]; return <Reveal delay={delay}><div className="group h-full rounded-xl border border-navy-100 bg-white p-6 transition-all hover:-translate-y-1 hover:border-accent-300 hover:shadow-lg"><span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-50 text-accent-600 group-hover:bg-accent-600 group-hover:text-white"><Icon className="h-5 w-5" /></span><p className="mt-5 text-3xl font-bold tracking-tight text-navy-950">{metric.value}</p><p className="mt-2 text-sm font-bold leading-relaxed text-navy-700">{text(metric.label, language)}</p><p className="mt-3 text-xs leading-relaxed text-navy-500">{text(metric.context, language)}</p></div></Reveal>; }

function CapabilityCard({ capability, language, delay }: { capability: SalesCapability; language: 'en' | 'id'; delay: number }) { const Icon = capabilityIcons[capability.icon]; return <Reveal delay={delay}><article className="h-full rounded-xl border border-navy-100 bg-white p-6 transition-all hover:-translate-y-1 hover:border-accent-300 hover:shadow-lg"><Icon className="h-5 w-5 text-accent-600" /><h3 className="mt-5 text-base font-bold text-navy-950">{text(capability.title, language)}</h3><p className="mt-2 text-sm leading-relaxed text-navy-600">{text(capability.description, language)}</p></article></Reveal>; }

function EducationSection({ language }: { language: 'en' | 'id' }) { const id = language === 'id'; return <section id="education" className="bg-navy-50 py-20 sm:py-24"><div className="mx-auto max-w-6xl px-6"><Reveal><SectionEyebrow label={id ? 'Pendidikan' : 'Education'} /><h2 className="text-3xl font-bold text-navy-950 sm:text-4xl">{id ? 'Education & Professional Development' : 'Education & Professional Development'}</h2></Reveal><div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.4fr]"><Reveal><div className="rounded-xl border border-navy-100 bg-white p-6"><p className="text-lg font-bold text-navy-950">{id ? 'Gelar Sarjana Teknik Industri' : education.degree}</p><p className="mt-2 text-sm text-navy-700">{education.school}</p><p className="mt-1 text-xs text-navy-500">{id ? 'Agustus 2019 – Juni 2023' : education.period}</p></div></Reveal><Reveal delay={100}><div className="rounded-xl border border-navy-100 bg-white p-6"><p className="mb-4 text-[11px] font-bold uppercase tracking-widest2 text-navy-500">{id ? 'Pelatihan & Sertifikasi' : 'Training & Certification'}</p><div className="grid gap-3 sm:grid-cols-2">{education.courses.map((course) => <div key={course.name} className="border-l-2 border-accent-400 pl-3"><p className="text-sm font-medium text-navy-800">{course.name}</p><p className="mt-1 text-xs text-navy-500">{course.provider} · {course.year}</p></div>)}</div></div></Reveal></div></div></section>; }

function ContactSection({ language }: { language: 'en' | 'id' }) { const id = language === 'id'; const items = [{ icon: Mail, label: id ? 'Email' : 'Email', value: contact.email, href: `mailto:${contact.email}` }, { icon: Phone, label: id ? 'Telepon' : 'Phone', value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, '')}` }, { icon: MapPin, label: id ? 'Lokasi' : 'Location', value: contact.location, href: null }]; return <section id="contact" className="bg-white py-20 sm:py-24"><div className="mx-auto max-w-6xl px-6"><Reveal><SectionEyebrow label={id ? 'Kontak' : 'Contact'} /><h2 className="text-3xl font-bold text-navy-950 sm:text-4xl">{id ? 'Open to Sales and Business Development opportunities' : 'Open to Sales and Business Development opportunities'}</h2><p className="mt-4 max-w-2xl text-base leading-relaxed text-navy-700">{id ? 'Terbuka untuk peluang Management Trainee Sales, Sales Trainee, Sales Development, B2B Sales, dan Business Development.' : 'Open to Management Trainee Sales, Sales Trainee, Sales Development, B2B Sales, and Business Development opportunities.'}</p></Reveal><div className="mt-10 grid gap-4 sm:grid-cols-3">{items.map(({ icon: Icon, label, value, href }) => { const content = <div className="flex h-full items-start gap-3 rounded-lg border border-navy-100 p-5 hover:border-navy-300 hover:shadow-md"><Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent-600" /><div><p className="text-[11px] font-bold uppercase tracking-widest2 text-navy-500">{label}</p><p className="mt-1 break-words text-sm font-medium text-navy-900">{value}</p></div></div>; return href ? <a key={label} href={href}>{content}</a> : <div key={label}>{content}</div>; })}</div></div></section>; }
