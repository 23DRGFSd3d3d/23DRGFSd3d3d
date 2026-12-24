import { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  CircleDollarSign,
  Handshake,
  LineChart,
  Lightbulb,
  Mail,
  MapPin,
  MessageCircle,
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
import { CompanyLogo } from '@/components/CompanyLogo';
import { ProjectsSection } from '@/components/ProjectsSection';
import { InnovationSection } from '@/components/InnovationSection';
import { CaseStudyModal } from '@/components/CaseStudyModal';
import { LanguageProvider, useLanguage } from '@/i18n/LanguageContext';
import { contact, education, projects } from '@/data/portfolio';
import {
  copy,
  groupLabels,
  professionalExperiences,
  salesCapabilities,
  salesMetrics,
  text,
  type LocalizedText,
  type SalesCapability,
  type SalesExperience,
  type SalesMetric,
} from '@/data/sales';

const companyLogos: Record<string, string> = {
  'Kunkwan Indonesia': '/logos/image copy 2.png',
  'Jalur Lintas Logistik': '/logos/image copy.png',
  'Collins Aerospace (Safran)': '/logos/SAF.PA_BIG.png',
  'Rexline Engineering Indonesia': '/logos/image.png',
  'Hombar Sourcing': '/logos/LOGO.jpeg',
};
const experienceIcons: Record<SalesExperience['icon'], LucideIcon> = { sales: TrendingUp, logistics: Route, commercial: Briefcase, initiative: Lightbulb };
const metricIcons: Record<SalesMetric['icon'], LucideIcon> = { performance: TrendingUp, leadership: Users, project: Briefcase, savings: CircleDollarSign, cost: LineChart, delivery: BadgeCheck, negotiation: Handshake };
const capabilityIcons: Record<SalesCapability['icon'], LucideIcon> = { lead: Target, customer: MessageCircle, commercial: Handshake, market: Search, solution: Users, ownership: BadgeCheck };

const profile = copy(
  'I bring hands-on experience in identifying prospects, initiating customer conversations, understanding business requirements, and following up on commercial opportunities. My background in Procurement and Strategic Sourcing also provides an understanding of organizational purchasing decisions, supplier evaluation, and commercial considerations.',
  'Saya memiliki pengalaman langsung dalam mengidentifikasi prospek, memulai percakapan dengan pelanggan, memahami kebutuhan bisnis, dan menindaklanjuti peluang komersial. Latar belakang saya di Procurement dan Strategic Sourcing juga memberi pemahaman tentang keputusan pembelian organisasi, evaluasi supplier, dan pertimbangan komersial.'
);
const profileDirection = copy(
  'I am motivated to develop further in sales, business development, and commercial management through direct execution, continuous learning, and measurable business contributions.',
  'Saya termotivasi untuk berkembang lebih lanjut di bidang sales, business development, dan commercial management melalui eksekusi langsung, pembelajaran berkelanjutan, dan kontribusi bisnis yang terukur.'
);

const experienceOrder = [
  'Kunkwan Indonesia',
  'Jalur Lintas Logistik',
  'Hombar Sourcing',
  'Rexline Engineering Indonesia',
  'Collins Aerospace (Safran)',
] as const;

export function SalesPortfolioPage() {
  return <LanguageProvider><SalesContent /></LanguageProvider>;
}

function SalesContent() {
  const { language } = useLanguage();
  const t = (value: LocalizedText): string => text(value, language);
  const [activeCaseId, setActiveCaseId] = useState<string | null>(null);
  const activeProject = projects.find((project) => project.id === activeCaseId);

  return (
    <div className="bg-white font-sans text-navy-900 antialiased">
      <SalesNav />
      <main>
        <section id="overview" className="bg-navy-950 pb-20 pt-36 text-white sm:pb-24 sm:pt-44">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <p className="text-[11px] font-bold uppercase tracking-widest2 text-accent-300">{t(copy('Sales Management Trainee Candidate', 'Kandidat Sales Management Trainee'))}</p>
              <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">Aldiko Banjar Nahor</h1>
              <div className="mt-6 h-1 w-16 bg-accent-500" />
              <p className="mt-6 max-w-3xl text-xs font-bold uppercase leading-relaxed tracking-widest2 text-navy-200 sm:text-sm">Sales &amp; Business Development | B2B Customer Growth</p>
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-navy-100 sm:text-lg">{t(copy('Early-career commercial professional with hands-on experience in lead generation, B2B prospecting, customer engagement, and sales follow-up. Complemented by entrepreneurial experience building a B2B sourcing initiative and commercial understanding gained through Procurement and Supply Chain roles.', 'Profesional komersial early-career dengan pengalaman langsung dalam lead generation, prospecting B2B, customer engagement, dan sales follow-up. Diperkuat oleh pengalaman kewirausahaan dalam membangun inisiatif sourcing B2B serta pemahaman komersial dari peran Procurement dan Supply Chain.'))}</p>
              <div className="mt-9 flex flex-wrap gap-4"><a href="#experience" className="inline-flex items-center gap-2 rounded bg-accent-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-accent-700">{t(copy('Explore Professional Experience', 'Lihat Pengalaman Profesional'))}<ArrowRight className="h-4 w-4" /></a><a href="#contact" className="rounded border border-white/30 px-6 py-3 text-sm font-bold text-white transition-colors hover:border-accent-300 hover:text-accent-300">{t(copy('Contact Me', 'Hubungi Saya'))}</a></div>
            </Reveal>
          </div>
        </section>

        <section id="profile" className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal><SectionEyebrow label={t(copy('Profile', 'Profil'))} /><h2 className="text-3xl font-bold text-navy-950 sm:text-4xl">{t(copy('Customer-focused, commercially aware, and ready to grow in Sales', 'Berfokus pada pelanggan, memiliki kesadaran komersial, dan siap berkembang di Sales'))}</h2><div className="mt-5 max-w-4xl space-y-4 text-lg leading-relaxed text-navy-700"><p>{t(profile)}</p><p>{t(profileDirection)}</p></div></Reveal>
            <div className="mt-12 grid gap-4 md:grid-cols-3">{salesCapabilities.map((capability, index) => <CapabilityCard key={capability.title.en} capability={capability} language={language} delay={index * 70} />)}</div>
          </div>
        </section>

        <section id="experience" className="bg-navy-50 py-20 sm:py-24">
          <div className="mx-auto max-w-3xl px-6">
            <Reveal><SectionEyebrow label={t(copy('Professional Experience', 'Pengalaman Profesional'))} /><h2 className="text-3xl font-bold text-navy-950 sm:text-4xl">{t(copy('From direct sales execution to commercial understanding', 'Dari eksekusi sales langsung menuju pemahaman komersial'))}</h2><p className="mt-4 text-base leading-relaxed text-navy-700">{t(copy('Direct sales roles lead this section, supported by procurement experience that sharpens commercial judgment and an entrepreneurial initiative that demonstrates business development ownership.', 'Peran sales langsung menjadi fokus bagian ini, didukung pengalaman procurement yang mempertajam pertimbangan komersial serta inisiatif kewirausahaan yang menunjukkan ownership dalam business development.'))}</p></Reveal>
            <div className="mt-12 space-y-6">
              {experienceOrder.map((company, index) => {
                const experience = professionalExperiences.find((item) => item.company === company);
                if (!experience) return null;
                const previous = index > 0 ? professionalExperiences.find((item) => item.company === experienceOrder[index - 1]) : undefined;
                const showGroupLabel = !previous || previous.group !== experience.group;
                return (
                  <div key={experience.company}>
                    {showGroupLabel && <p className="mb-3 text-[11px] font-bold uppercase tracking-widest2 text-navy-500">{t(groupLabels[experience.group])}</p>}
                    <ExperienceCard experience={experience} language={language} delay={index * 80} />
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="achievements" className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal><SectionEyebrow label={t(copy('Achievements', 'Pencapaian'))} /><h2 className="text-3xl font-bold text-navy-950 sm:text-4xl">{t(copy('Verified results with original context', 'Hasil terverifikasi dengan konteks asli'))}</h2><p className="mt-4 max-w-3xl text-base leading-relaxed text-navy-700">{t(copy('Each figure names its company and the nature of the achievement. Procurement cost savings are clearly labeled and are not presented as sales performance or revenue.', 'Setiap angka menyebutkan perusahaan dan jenis pencapaiannya. Penghematan biaya procurement diberi label jelas dan tidak disajikan sebagai performa atau revenue sales.'))}</p></Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Reveal className="sm:col-span-2 lg:col-span-2">
                <MetricCard metric={salesMetrics[0]} language={language} featured />
              </Reveal>
              {salesMetrics.slice(1).map((metric, index) => <MetricCard key={metric.value} metric={metric} language={language} delay={(index + 1) * 60} />)}
            </div>
          </div>
        </section>

        <ProjectsSection onOpenCase={setActiveCaseId} />
        <InnovationSection />
        <EducationSection language={language} />
        <ContactSection language={language} />
      </main>
      {activeProject && <CaseStudyModal project={activeProject} onClose={() => setActiveCaseId(null)} />}
      <footer className="bg-navy-950 py-8 text-center"><p className="text-xs text-navy-300">© {new Date().getFullYear()} Aldiko Banjar Nahor. {t(copy('All rights reserved.', 'Hak cipta dilindungi.'))}</p></footer>
    </div>
  );
}

function SectionEyebrow({ label }: { label: string }) { return <p className="mb-2 text-[11px] font-bold uppercase tracking-widest2 text-accent-600">{label}</p>; }

function ExperienceCard({ experience, language, delay }: { experience: SalesExperience; language: 'en' | 'id'; delay: number }) {
  const Icon = experienceIcons[experience.icon];
  return (
    <Reveal delay={delay}>
      <article className="rounded-xl border border-navy-100 bg-white p-4 shadow-sm transition-all hover:border-navy-300 hover:shadow-md sm:p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-50 text-accent-600"><Icon className="h-5 w-5" /></span>
            <div><h3 className="text-lg font-bold text-navy-950">{experience.company}</h3><p className="mt-1 text-sm font-medium text-navy-800">{text(experience.role, language)}</p><div className="mt-1 flex flex-wrap items-center gap-2"><p className="text-xs text-navy-500">{text(experience.period, language)}</p>{experience.workArrangement && <span className="rounded-full border border-accent-200 bg-accent-50 px-2 py-0.5 text-[10px] font-bold text-accent-700">{text(experience.workArrangement, language)}</span>}</div></div>
          </div>
          {companyLogos[experience.company] && <div className="flex h-10 shrink-0 items-center justify-center rounded-md bg-white px-2 shadow-sm ring-1 ring-navy-100"><CompanyLogo src={companyLogos[experience.company]} name={experience.company} /></div>}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-navy-700">{text(experience.summary, language)}</p>
        <div className="mt-4 flex flex-wrap gap-2">{experience.highlights.map((highlight) => <span key={highlight.en} className="rounded-full border border-navy-200 bg-navy-50 px-2.5 py-1 text-[11px] font-medium leading-snug text-navy-700">{text(highlight, language)}</span>)}</div>
        {experience.roles?.map((role) => (
          <div key={role.title.en} className="mt-4 rounded-lg border border-navy-100 bg-navy-50 p-3">
            <p className="text-xs font-bold uppercase tracking-wide text-navy-900">{text(role.title, language)}</p>
            <div className="mt-2 flex flex-wrap gap-2">{role.highlights.map((highlight) => <span key={highlight.en} className="rounded-full border border-navy-200 bg-white px-2.5 py-1 text-[11px] font-medium leading-snug text-navy-700">{text(highlight, language)}</span>)}</div>
          </div>
        ))}
      </article>
    </Reveal>
  );
}

function MetricCard({ metric, language, delay = 0, featured = false }: { metric: SalesMetric; language: 'en' | 'id'; delay?: number; featured?: boolean }) {
  const Icon = metricIcons[metric.icon];
  return (
    <Reveal delay={delay} className="h-full">
      <div className={`group flex h-full flex-col rounded-xl p-6 transition-all hover:-translate-y-1 ${featured ? 'border border-navy-800 bg-navy-950 hover:border-accent-400 hover:shadow-lg' : 'border border-navy-100 bg-white hover:border-accent-300 hover:shadow-lg'}`}>
        <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${featured ? 'bg-accent-600 text-white' : 'bg-accent-50 text-accent-600 group-hover:bg-accent-600 group-hover:text-white'}`}><Icon className="h-5 w-5" /></span>
        <p className={`mt-5 text-3xl font-bold tracking-tight ${featured ? 'text-white' : 'text-navy-950'}`}>{metric.value}</p>
        <p className={`mt-2 text-sm font-bold leading-relaxed ${featured ? 'text-navy-100' : 'text-navy-700'}`}>{text(metric.label, language)}</p>
        <p className={`mt-3 text-xs leading-relaxed ${featured ? 'text-navy-300' : 'text-navy-500'}`}>{text(metric.context, language)}</p>
      </div>
    </Reveal>
  );
}

function CapabilityCard({ capability, language, delay }: { capability: SalesCapability; language: 'en' | 'id'; delay: number }) {
  const Icon = capabilityIcons[capability.icon];
  return (
    <Reveal delay={delay}>
      <article className="h-full rounded-xl border border-navy-100 bg-white p-6 transition-all hover:-translate-y-1 hover:border-accent-300 hover:shadow-lg">
        <Icon className="h-5 w-5 text-accent-600" />
        <h3 className="mt-5 text-base font-bold text-navy-950">{text(capability.title, language)}</h3>
        <p className="mt-2 text-sm leading-relaxed text-navy-600">{text(capability.description, language)}</p>
      </article>
    </Reveal>
  );
}

function EducationSection({ language }: { language: 'en' | 'id' }) {
  const id = language === 'id';
  return (
    <section id="education" className="bg-navy-50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal><SectionEyebrow label={id ? 'Pendidikan & Proyek' : 'Education & Projects'} /><h2 className="text-3xl font-bold text-navy-950 sm:text-4xl">{id ? 'Pendidikan dan pengembangan profesional' : 'Education and professional development'}</h2></Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-xl border border-navy-100 bg-white p-6">
              <p className="text-lg font-bold text-navy-950">{id ? 'Gelar Sarjana Teknik Industri' : education.degree}</p>
              <p className="mt-2 text-sm text-navy-700">{education.school}</p>
              <p className="mt-1 text-xs text-navy-500">{id ? 'Agustus 2019 – Juni 2023' : education.period}</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="h-full rounded-xl border border-navy-100 bg-white p-6">
              <p className="mb-4 text-[11px] font-bold uppercase tracking-widest2 text-navy-500">{id ? 'Pelatihan & Sertifikasi' : 'Training & Certification'}</p>
              <div className="space-y-3">{education.courses.map((course) => <div key={course.name} className="border-l-2 border-accent-400 pl-3"><p className="text-sm font-medium text-navy-800">{course.name}</p><p className="mt-0.5 text-xs text-navy-500">{course.provider} · {course.year}</p></div>)}</div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactSection({ language }: { language: 'en' | 'id' }) {
  const id = language === 'id';
  const items = [
    { icon: Mail, label: id ? 'Email' : 'Email', value: contact.email, href: `mailto:${contact.email}` },
    { icon: Phone, label: id ? 'Telepon' : 'Phone', value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, '')}` },
    { icon: MapPin, label: id ? 'Lokasi' : 'Location', value: contact.location, href: null },
  ];
  return (
    <section id="contact" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal><SectionEyebrow label={id ? 'Kontak' : 'Contact'} /><h2 className="text-3xl font-bold text-navy-950 sm:text-4xl">{id ? 'Terbuka untuk peluang Sales, Management Trainee, Business Development, dan Commercial' : 'Open to Sales, Management Trainee, Business Development, and Commercial opportunities'}</h2></Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {items.map(({ icon: Icon, label, value, href }) => {
            const content = <div className="flex h-full items-start gap-3 rounded-lg border border-navy-100 bg-white p-5 transition-all hover:border-navy-300 hover:shadow-md"><Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent-600" /><div><p className="text-[11px] font-bold uppercase tracking-widest2 text-navy-500">{label}</p><p className="mt-1 break-words text-sm font-medium text-navy-900">{value}</p></div></div>;
            return href ? <a key={label} href={href}>{content}</a> : <div key={label}>{content}</div>;
          })}
        </div>
      </div>
    </section>
  );
}
