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
  commercialExperiences,
  copy,
  hombarCompetencies,
  hombarExperience,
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
const experienceIcons: Record<SalesExperience['icon'], LucideIcon> = { sales: TrendingUp, logistics: Route, commercial: Briefcase, initiative: Lightbulb };
const metricIcons: Record<SalesMetric['icon'], LucideIcon> = { performance: TrendingUp, project: Briefcase, savings: CircleDollarSign, cost: LineChart, delivery: BadgeCheck, negotiation: Handshake };
const capabilityIcons: Record<SalesCapability['icon'], LucideIcon> = { lead: Target, customer: MessageCircle, commercial: Handshake, market: Search, solution: Users, ownership: Network };

const profile = copy(
  'An early-career commercial professional with practical experience in sales execution, prospecting, customer engagement, and business development, strengthened by an entrepreneurial initiative and additional commercial and operational understanding from Procurement roles.',
  'Profesional komersial early-career dengan pengalaman praktis dalam eksekusi sales, prospecting, customer engagement, dan business development, diperkuat oleh inisiatif kewirausahaan serta pemahaman komersial dan operasional tambahan dari peran Procurement.'
);

export function SalesPortfolioPage() {
  return <LanguageProvider><SalesContent /></LanguageProvider>;
}

function SalesContent() {
  const { language, t: tShared } = useLanguage();
  const t = (value: LocalizedText): string => text(value, language);
  const selectedProjects = projects.filter((project) => salesProjectIds.includes(project.id));

  return (
    <div className="bg-white font-sans text-navy-900 antialiased">
      <SalesNav />
      <main>
        <section id="overview" className="bg-navy-950 pb-20 pt-36 text-white sm:pb-24 sm:pt-44">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <p className="text-[11px] font-bold uppercase tracking-widest2 text-accent-300">{t(copy('Management Trainee Sales Candidate', 'Kandidat Management Trainee Sales'))}</p>
              <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">Aldiko Banjar Nahor</h1>
              <div className="mt-6 h-1 w-16 bg-accent-500" />
              <p className="mt-6 max-w-3xl text-xs font-bold uppercase leading-relaxed tracking-widest2 text-navy-200 sm:text-sm">Sales &amp; Business Development | B2B Customer Growth</p>
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-navy-100 sm:text-lg">{t(copy('Early-career commercial professional with hands-on experience in sales execution, prospecting, customer engagement, and business development — supported by a B2B sourcing initiative and additional commercial and operational understanding from Procurement roles.', 'Profesional komersial early-career dengan pengalaman langsung dalam eksekusi sales, prospecting, customer engagement, dan business development — didukung inisiatif sourcing B2B serta pemahaman komersial dan operasional tambahan dari peran Procurement.'))}</p>
              <div className="mt-9 flex flex-wrap gap-4"><a href="#experience" className="inline-flex items-center gap-2 rounded bg-accent-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-accent-700">{t(copy('Explore Sales Experience', 'Jelajahi Pengalaman Sales'))}<ArrowRight className="h-4 w-4" /></a><a href="#contact" className="rounded border border-white/30 px-6 py-3 text-sm font-bold text-white transition-colors hover:border-accent-300 hover:text-accent-300">{t(copy('Contact Me', 'Hubungi Saya'))}</a></div>
            </Reveal>
          </div>
        </section>

        <section id="profile" className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal><SectionEyebrow label={t(copy('Professional Profile', 'Profil Profesional'))} /><h2 className="text-3xl font-bold text-navy-950 sm:text-4xl">{t(copy('Early-career, execution-focused, and ready to grow in Sales', 'Early-career, berorientasi eksekusi, dan siap berkembang di Sales'))}</h2><p className="mt-5 max-w-4xl text-lg leading-relaxed text-navy-700">{t(profile)}</p></Reveal>
            <div className="mt-12 grid gap-4 md:grid-cols-3">{salesCapabilities.map((capability, index) => <CapabilityCard key={capability.title.en} capability={capability} language={language} delay={index * 70} />)}</div>
            <Reveal delay={100}><div className="mt-10 rounded-xl border border-navy-100 bg-navy-50 p-5 sm:flex sm:items-center sm:justify-between sm:gap-6"><div><p className="text-[11px] font-bold uppercase tracking-widest2 text-accent-600">{t(copy('Education foundation', 'Fondasi pendidikan'))}</p><p className="mt-2 text-sm font-bold text-navy-950">{education.degree}</p><p className="mt-1 text-sm text-navy-600">{education.school} · {education.period}</p></div><p className="mt-4 text-sm leading-relaxed text-navy-700 sm:mt-0 sm:max-w-md">{t(copy('Industrial Engineering supports structured problem-solving, process thinking, and comfort with business operations.', 'Teknik Industri mendukung problem-solving terstruktur, process thinking, dan pemahaman terhadap operasi bisnis.'))}</p></div></Reveal>
          </div>
        </section>

        <section id="experience" className="bg-navy-50 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal><SectionEyebrow label={t(copy('Sales Experience', 'Pengalaman Sales'))} /><h2 className="text-3xl font-bold text-navy-950 sm:text-4xl">{t(copy('Direct sales execution across B2C and B2B contexts', 'Eksekusi sales langsung dalam konteks B2C dan B2B'))}</h2><p className="mt-4 max-w-3xl text-base leading-relaxed text-navy-700">{t(copy('Customer-facing roles that involve lead generation, prospecting, follow-up discipline, needs identification, and service selling.', 'Peran yang berhadapan langsung dengan pelanggan, melibatkan lead generation, prospecting, disiplin tindak lanjut, identifikasi kebutuhan, dan service selling.'))}</p></Reveal>
            <div className="mt-12 grid gap-6 lg:grid-cols-2">{salesExperiences.map((experience, index) => <ExperienceCard key={experience.company} experience={experience} language={language} delay={index * 100} />)}</div>
          </div>
        </section>

        <section id="achievements" className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal><SectionEyebrow label={t(copy('Selected Sales Achievements', 'Pencapaian Sales Terpilih'))} /><h2 className="text-3xl font-bold text-navy-950 sm:text-4xl">{t(copy('Verified results with original context', 'Hasil terverifikasi dengan konteks asli'))}</h2><p className="mt-4 max-w-3xl text-base leading-relaxed text-navy-700">{t(copy('Direct sales performance leads this section. Figures from Procurement roles are clearly labeled as procurement results, not sales revenue.', 'Performa sales langsung menjadi fokus utama. Angka dari peran Procurement diberi label jelas sebagai hasil procurement, bukan revenue sales.'))}</p></Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{salesMetrics.map((metric, index) => <MetricCard key={metric.value} metric={metric} language={language} delay={index * 70} />)}</div>
          </div>
        </section>

        <section id="initiatives" className="bg-navy-950 py-20 text-white sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal><SectionEyebrow dark label={t(copy('Entrepreneurial Experience', 'Pengalaman Kewirausahaan'))} /><h2 className="text-3xl font-bold text-navy-950 sm:text-4xl">{t(copy('Building a B2B service from problem to proposition', 'Membangun layanan B2B dari masalah menjadi value proposition'))}</h2></Reveal>
            <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
              <Reveal><article className="rounded-xl border border-white/10 bg-white/[0.06] p-6 sm:p-8"><div className="flex items-center gap-4"><span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent-600 text-white"><Lightbulb className="h-5 w-5" /></span><div><h3 className="text-xl font-bold text-white">{hombarExperience.company}</h3><p className="mt-1 text-sm text-accent-300">{text(hombarExperience.role, language)} · {text(hombarExperience.period, language)}</p></div></div><p className="mt-6 text-sm leading-relaxed text-navy-200">{text(hombarExperience.summary, language)}</p><ul className="mt-6 space-y-3">{hombarExperience.bullets.map((bullet) => <li key={bullet.en} className="flex gap-3 text-sm leading-relaxed text-navy-100"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400" />{text(bullet, language)}</li>)}</ul></article></Reveal>
              <Reveal delay={120}><div className="rounded-xl border border-white/10 bg-white/[0.06] p-6 sm:p-8"><p className="text-[11px] font-bold uppercase tracking-widest2 text-accent-300">{t(copy('Competencies demonstrated', 'Kompetensi yang ditunjukkan'))}</p><div className="mt-5 grid gap-3 sm:grid-cols-2">{hombarCompetencies.map((item) => <div key={item.en} className="flex items-center gap-2 rounded border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium leading-relaxed text-navy-100"><BadgeCheck className="h-4 w-4 shrink-0 text-accent-300" />{t(item)}</div>)}</div></div></Reveal>
            </div>
          </div>
        </section>

        <section id="commercial" className="bg-navy-50 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal><SectionEyebrow label={t(copy('Business & Commercial Exposure', 'Paparan Bisnis & Komersial'))} /><h2 className="text-3xl font-bold text-navy-950 sm:text-4xl">{t(copy('Understanding the buyer side makes the seller more relevant', 'Memahami sisi buyer membuat seller lebih relevan'))}</h2><p className="mt-4 max-w-3xl text-base leading-relaxed text-navy-700">{t(copy('Procurement experience in aerospace and engineering environments that demonstrates commercial awareness, negotiation, supplier relationship management, cost understanding, and cross-functional coordination.', 'Pengalaman procurement di lingkungan aerospace dan engineering yang menunjukkan kesadaran komersial, negosiasi, pengelolaan hubungan supplier, pemahaman biaya, dan koordinasi lintas fungsi.'))}</p></Reveal>
            <div className="mt-12 grid gap-6 lg:grid-cols-2">{commercialExperiences.map((experience, index) => <ExperienceCard key={experience.company} experience={experience} language={language} delay={index * 100} />)}</div>
          </div>
        </section>

        <EducationProjectsSection language={language} tShared={tShared} selectedProjects={selectedProjects} />
        <ContactSection language={language} />
      </main>
      <footer className="bg-navy-950 py-8 text-center"><p className="text-xs text-navy-300">© {new Date().getFullYear()} Aldiko Banjar Nahor. {t(copy('All rights reserved.', 'Hak cipta dilindungi.'))}</p></footer>
    </div>
  );
}

function SectionEyebrow({ label, dark = false }: { label: string; dark?: boolean }) { return <p className={`mb-2 text-[11px] font-bold uppercase tracking-widest2 ${dark ? 'text-accent-300' : 'text-accent-600'}`}>{label}</p>; }

function ExperienceCard({ experience, language, delay }: { experience: SalesExperience; language: 'en' | 'id'; delay: number }) {
  const Icon = experienceIcons[experience.icon];
  return (
    <Reveal delay={delay}>
      <article className="h-full rounded-xl border border-navy-100 bg-white p-6 shadow-sm transition-all hover:border-navy-300 hover:shadow-md">
        <div className="flex items-start gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-50 text-accent-600"><Icon className="h-5 w-5" /></span>
          <div><h3 className="text-lg font-bold text-navy-950">{experience.company}</h3><p className="mt-1 text-sm font-medium text-navy-800">{text(experience.role, language)}</p><p className="mt-0.5 text-xs text-navy-500">{text(experience.period, language)}</p></div>
        </div>
        <p className="mt-5 text-sm leading-relaxed text-navy-700">{text(experience.summary, language)}</p>
        <ul className="mt-5 space-y-2">{experience.bullets.map((bullet) => <li key={bullet.en} className="flex gap-2 rounded border border-navy-100 bg-navy-50 px-3 py-2 text-xs leading-relaxed text-navy-700"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />{text(bullet, language)}</li>)}</ul>
      </article>
    </Reveal>
  );
}

function MetricCard({ metric, language, delay }: { metric: SalesMetric; language: 'en' | 'id'; delay: number }) {
  const Icon = metricIcons[metric.icon];
  return (
    <Reveal delay={delay}>
      <div className="group h-full rounded-xl border border-navy-100 bg-white p-6 transition-all hover:-translate-y-1 hover:border-accent-300 hover:shadow-lg">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-50 text-accent-600 group-hover:bg-accent-600 group-hover:text-white"><Icon className="h-5 w-5" /></span>
        <p className="mt-5 text-3xl font-bold tracking-tight text-navy-950">{metric.value}</p>
        <p className="mt-2 text-sm font-bold leading-relaxed text-navy-700">{text(metric.label, language)}</p>
        <p className="mt-3 text-xs leading-relaxed text-navy-500">{text(metric.context, language)}</p>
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

function EducationProjectsSection({ language, tShared, selectedProjects }: { language: 'en' | 'id'; tShared: (value: string) => string; selectedProjects: typeof projects }) {
  const id = language === 'id';
  return (
    <section id="education" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal><SectionEyebrow label={id ? 'Pendidikan & Proyek Terpilih' : 'Education & Selected Projects'} /><h2 className="text-3xl font-bold text-navy-950 sm:text-4xl">{id ? 'Pendidikan dan proyek yang memperkuat pola pikir komersial' : 'Education and projects that reinforce commercial thinking'}</h2></Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <div className="rounded-xl border border-navy-100 bg-navy-50 p-6">
              <p className="text-lg font-bold text-navy-950">{id ? 'Gelar Sarjana Teknik Industri' : education.degree}</p>
              <p className="mt-2 text-sm text-navy-700">{education.school}</p>
              <p className="mt-1 text-xs text-navy-500">{id ? 'Agustus 2019 – Juni 2023' : education.period}</p>
              <p className="mt-4 mb-3 text-[11px] font-bold uppercase tracking-widest2 text-navy-500">{id ? 'Pelatihan & Sertifikasi' : 'Training & Certification'}</p>
              <div className="space-y-3">{education.courses.map((course) => <div key={course.name} className="border-l-2 border-accent-400 pl-3"><p className="text-sm font-medium text-navy-800">{course.name}</p><p className="mt-0.5 text-xs text-navy-500">{course.provider} · {course.year}</p></div>)}</div>
            </div>
          </Reveal>
          <div className="grid gap-4">
            {selectedProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 80}>
                <article className="rounded-xl border border-navy-100 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-accent-300 hover:shadow-lg">
                  <p className="text-[10px] font-bold uppercase tracking-widest2 text-accent-600">{tShared(`Project ${project.number}`)}</p>
                  <h3 className="mt-2 text-base font-bold leading-snug text-navy-950">{tShared(project.title)}</h3>
                  <p className="mt-1 text-xs font-medium text-navy-600">{project.company}</p>
                  <p className="mt-3 text-sm leading-relaxed text-navy-700">{tShared(project.overview)}</p>
                  <p className="mt-4 rounded bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">{tShared(project.keyResult)}</p>
                </article>
              </Reveal>
            ))}
          </div>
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
    <section id="contact" className="bg-navy-50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal><SectionEyebrow label={id ? 'Kontak' : 'Contact'} /><h2 className="text-3xl font-bold text-navy-950 sm:text-4xl">{id ? 'Terbuka untuk peluang Sales, Management Trainee, dan Business Development' : 'Open to Sales, Management Trainee, and Business Development opportunities'}</h2><p className="mt-4 max-w-2xl text-base leading-relaxed text-navy-700">{id ? 'Terbuka untuk peran Management Trainee Sales, Sales Trainee, Sales Development, B2B Sales, dan Business Development.' : 'Open to Management Trainee Sales, Sales Trainee, Sales Development, B2B Sales, and Business Development roles.'}</p></Reveal>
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
