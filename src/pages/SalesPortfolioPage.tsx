import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Building2,
  CheckCircle2,
  CircleDollarSign,
  Factory,
  Handshake,
  Lightbulb,
  LineChart,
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
import { PortfolioNav } from '@/components/PortfolioNav';
import { Reveal } from '@/components/Reveal';
import { useLanguage, LanguageProvider } from '@/i18n/LanguageContext';
import { contact, education, projects } from '@/data/portfolio';
import {
  copy,
  crossFunctionalExperiences,
  salesCapabilities,
  salesExperiences,
  salesInitiatives,
  salesMetrics,
  perspectivePoints,
  text,
  type LocalizedText,
  type SalesCapability,
  type SalesExperience,
  type SalesMetric,
} from '@/data/sales';

const salesLinks = [
  { href: '#overview', label: copy('Overview', 'Ringkasan') },
  { href: '#experience', label: copy('Sales Experience', 'Pengalaman Sales') },
  { href: '#cross-functional', label: copy('Cross-Functional', 'Lintas Fungsi') },
  { href: '#achievements', label: copy('Achievements', 'Pencapaian') },
  { href: '#capabilities', label: copy('Capabilities', 'Kompetensi') },
  { href: '#perspective', label: copy('Buyer & Seller Perspective', 'Perspektif Buyer & Seller') },
  { href: '#initiatives', label: copy('Initiatives', 'Inisiatif') },
  { href: '#education', label: copy('Education', 'Pendidikan') },
  { href: '#contact', label: copy('Contact', 'Kontak') },
];

const salesSectionIds = salesLinks.map((link) => link.href.slice(1));

const experienceIcons: Record<SalesExperience['icon'], LucideIcon> = {
  sales: TrendingUp,
  logistics: Route,
  procurement: Factory,
  engineering: Briefcase,
  innovation: Lightbulb,
};

const metricIcons: Record<SalesMetric['icon'], LucideIcon> = {
  performance: TrendingUp,
  project: Briefcase,
  savings: CircleDollarSign,
  cost: LineChart,
  delivery: CheckCircle2,
  negotiation: Handshake,
};

const capabilityIcons: Record<SalesCapability['icon'], LucideIcon> = {
  lead: Target,
  customer: MessageCircle,
  commercial: Handshake,
  market: Search,
  solution: Users,
  strategy: Network,
};

const profileCopy = copy(
  'A commercially minded professional with hands-on experience in Sales, B2B prospecting, Procurement, Strategic Sourcing, and Supply Chain. I understand how customer needs become business requirements, how buyers evaluate solutions, and how consistent follow-up turns relevant conversations into next steps.',
  'Profesional dengan pola pikir komersial dan pengalaman langsung di Sales, prospecting B2B, Procurement, Strategic Sourcing, dan Supply Chain. Saya memahami bagaimana kebutuhan pelanggan menjadi kebutuhan bisnis, bagaimana buyer mengevaluasi solusi, dan bagaimana follow-up yang konsisten mengubah percakapan yang relevan menjadi langkah berikutnya.'
);

const buyerSellerCopy = copy(
  'My Procurement background gives me a practical buyer-side perspective. That perspective strengthens Sales conversations because I can connect customer needs with operational fit, commercial value, supplier reliability, and the decision process behind a B2B purchase.',
  'Latar belakang Procurement memberi saya perspektif praktis dari sisi buyer. Perspektif ini memperkuat percakapan Sales karena saya dapat menghubungkan kebutuhan pelanggan dengan kesesuaian operasional, nilai komersial, reliabilitas supplier, dan proses pengambilan keputusan dalam pembelian B2B.'
);

export function SalesPortfolioPage() {
  return (
    <LanguageProvider>
      <SalesContent />
    </LanguageProvider>
  );
}

function SalesContent() {
  const { language, t: translateProcurement } = useLanguage();
  const t = (value: LocalizedText) => text(value, language);

  return (
    <div className="bg-white font-sans text-navy-900 antialiased">
      <PortfolioNav sectionIds={salesSectionIds} links={salesLinks} />
      <main>
        <section id="overview" className="bg-navy-950 pb-20 pt-36 text-white sm:pb-24 sm:pt-44">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <p className="text-[11px] font-bold uppercase tracking-widest2 text-accent-300">Sales &amp; Business Development</p>
              <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">Aldiko Banjar Nahor</h1>
              <div className="mt-6 h-1 w-16 bg-accent-500" />
              <p className="mt-6 max-w-3xl text-xs font-bold uppercase leading-relaxed tracking-widest2 text-navy-200 sm:text-sm">Sales &amp; Business Development | B2B Commercial &amp; Customer Growth</p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-100 sm:text-lg">{t(copy('Building relevant customer conversations through prospecting, needs analysis, solution communication, and commercially grounded follow-up.', 'Membangun percakapan pelanggan yang relevan melalui prospecting, analisis kebutuhan, komunikasi solusi, dan follow-up yang berlandaskan pertimbangan komersial.'))}</p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#experience" className="inline-flex items-center gap-2 rounded bg-accent-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-accent-700">{t(copy('Explore Sales Experience', 'Jelajahi Pengalaman Sales'))}<ArrowRight className="h-4 w-4" /></a>
                <a href="/procurement" className="rounded border border-white/30 px-6 py-3 text-sm font-bold text-white transition-colors hover:border-accent-300 hover:text-accent-300">{t(copy('View Procurement Portfolio', 'Lihat Portfolio Procurement'))}</a>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <SectionEyebrow label={t(copy('Professional Profile', 'Profil Profesional'))} />
              <p className="max-w-4xl text-lg leading-relaxed text-navy-700">{t(profileCopy)}</p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <ProfileCard icon={MessageCircle} title={t(copy('Customer-facing', 'Berhadapan dengan pelanggan'))} description={t(copy('Comfortable starting conversations, following up, and moving prospects toward a clear next step.', 'Terbiasa memulai percakapan, melakukan follow-up, dan mengarahkan prospek ke langkah berikutnya yang jelas.'))} />
              <ProfileCard icon={Factory} title={t(copy('Business-aware', 'Memahami bisnis'))} description={t(copy('Connects customer needs with operations, procurement requirements, and commercial decision-making.', 'Menghubungkan kebutuhan pelanggan dengan operasi, kebutuhan procurement, dan pengambilan keputusan komersial.'))} />
              <ProfileCard icon={LineChart} title={t(copy('Data-informed', 'Berbasis data'))} description={t(copy('Uses CRM activity, segment research, supplier information, and commercial comparisons to support decisions.', 'Menggunakan aktivitas CRM, riset segmen, informasi supplier, dan perbandingan komersial untuk mendukung keputusan.'))} />
            </div>
          </div>
        </section>

        <ExperienceSection id="experience" title={t(copy('Sales Experience', 'Pengalaman Sales'))} intro={t(copy('Direct experience in prospecting, customer engagement, service presentation, and opportunity follow-up.', 'Pengalaman langsung dalam prospecting, customer engagement, presentasi layanan, dan tindak lanjut peluang.'))} experiences={salesExperiences} language={language} />

        <section id="cross-functional" className="bg-navy-50 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <SectionEyebrow label={t(copy('Cross-Functional Experience', 'Pengalaman Lintas Fungsi'))} />
              <h2 className="text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">{t(copy('A seller who understands the buyer side', 'Seller yang memahami sisi buyer'))}</h2>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-navy-700">{t(copy('Procurement, sourcing, and supply chain experience provide context for how commercial decisions are made inside real operating businesses.', 'Pengalaman procurement, sourcing, dan supply chain memberikan konteks tentang bagaimana keputusan komersial dibuat di dalam bisnis yang beroperasi.'))}</p>
            </Reveal>
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {crossFunctionalExperiences.map((experience, index) => <ExperienceCard key={experience.company} experience={experience} language={language} delay={index * 90} />)}
            </div>
          </div>
        </section>

        <section id="achievements" className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <SectionEyebrow label={t(copy('Key Achievements', 'Pencapaian Utama'))} />
              <h2 className="text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">{t(copy('Verified portfolio figures with clear context', 'Angka portofolio terverifikasi dengan konteks yang jelas'))}</h2>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-navy-700">{t(copy('These figures demonstrate commercial judgment, follow-through, and operational understanding. They are not presented as sales revenue or closing metrics unless explicitly stated.', 'Angka-angka ini menunjukkan pertimbangan komersial, konsistensi follow-up, dan pemahaman operasional. Angka ini tidak disajikan sebagai revenue sales atau metrik closing kecuali dinyatakan secara eksplisit.'))}</p>
            </Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {salesMetrics.map((metric, index) => <MetricCard key={`${metric.value}-${metric.label.en}`} metric={metric} language={language} delay={index * 70} />)}
            </div>
          </div>
        </section>

        <section id="capabilities" className="bg-navy-50 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <SectionEyebrow label={t(copy('Sales & Commercial Capabilities', 'Kompetensi Sales & Komersial'))} />
              <h2 className="text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">{t(copy('From first contact to commercial next step', 'Dari kontak awal ke langkah komersial berikutnya'))}</h2>
            </Reveal>
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {salesCapabilities.map((capability, index) => <CapabilityCard key={capability.title.en} capability={capability} language={language} delay={index * 70} />)}
            </div>
          </div>
        </section>

        <section id="perspective" className="bg-navy-950 py-20 text-white sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
              <Reveal>
                <SectionEyebrow label={t(copy('Understanding Business from Both Sides', 'Memahami Bisnis dari Dua Sisi'))} dark />
                <h2 className="text-3xl font-bold leading-tight sm:text-4xl">{t(copy('Buyer knowledge makes customer conversations more relevant.', 'Pengetahuan buyer membuat percakapan dengan pelanggan lebih relevan.'))}</h2>
                <p className="mt-5 text-base leading-relaxed text-navy-200">{t(buyerSellerCopy)}</p>
              </Reveal>
              <div className="grid gap-3 sm:grid-cols-2">
                {perspectivePoints.map((point, index) => (
                  <Reveal key={point.en} delay={index * 80}>
                    <div className="flex h-full gap-3 rounded-lg border border-white/10 bg-white/[0.06] p-5">
                      <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent-300" />
                      <p className="text-sm leading-relaxed text-navy-100">{t(point)}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="initiatives" className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <SectionEyebrow label={t(copy('Projects & Business Initiatives', 'Proyek & Inisiatif Bisnis'))} />
              <h2 className="text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">{t(copy('Turning business problems into structured opportunities', 'Mengubah masalah bisnis menjadi peluang yang terstruktur'))}</h2>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-navy-700">{t(copy('Hombar Sourcing is presented here through a business development lens while keeping the original sourcing and workflow context intact.', 'Hombar Sourcing ditampilkan dari perspektif business development dengan tetap mempertahankan konteks sourcing dan workflow aslinya.'))}</p>
            </Reveal>
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {salesInitiatives.map((initiative, index) => (
                <Reveal key={initiative.title.en} delay={index * 80}>
                  <article className="flex h-full flex-col rounded-xl border border-navy-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-300 hover:shadow-lg">
                    <div className="flex items-center justify-between gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-50 text-accent-600"><Lightbulb className="h-5 w-5" /></span><span className="text-[10px] font-bold uppercase tracking-widest2 text-accent-600">{t(copy('Hombar Sourcing', 'Hombar Sourcing'))}</span></div>
                    <h3 className="mt-6 text-lg font-bold text-navy-950">{t(initiative.title)}</h3>
                    <p className="mt-2 text-xs font-bold uppercase tracking-wide text-navy-500">{t(initiative.angle)}</p>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-navy-700">{t(initiative.description)}</p>
                    <div className="mt-5 space-y-2 border-t border-navy-100 pt-5">{initiative.focus.map((item) => <div key={item.en} className="flex items-center gap-2 text-xs text-navy-700"><span className="h-1.5 w-1.5 rounded-full bg-accent-500" />{t(item)}</div>)}</div>
                  </article>
                </Reveal>
              ))}
            </div>
            <div className="mt-14">
              <Reveal>
                <h3 className="text-xl font-bold text-navy-950">{t(copy('Selected project context from Procurement', 'Konteks proyek terpilih dari Procurement'))}</h3>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-navy-700">{t(copy('These projects show how I work with operational requirements, supplier relationships, commercial evaluation, logistics, and delivery outcomes — all relevant to a B2B commercial conversation.', 'Proyek-proyek ini menunjukkan cara saya bekerja dengan kebutuhan operasional, hubungan supplier, evaluasi komersial, logistik, dan hasil pengiriman — seluruhnya relevan untuk percakapan komersial B2B.'))}</p>
              </Reveal>
              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {projects.map((project, index) => (
                  <Reveal key={project.id} delay={index * 60}>
                    <article className="flex h-full flex-col rounded-lg border border-navy-100 bg-navy-50 p-5">
                      <p className="text-[10px] font-bold uppercase tracking-widest2 text-accent-600">{t(copy(`Project ${project.number}`, `Proyek ${project.number}`))}</p>
                      <h4 className="mt-3 text-base font-bold leading-snug text-navy-950">{translateProcurement(project.title)}</h4>
                      <p className="mt-2 text-xs font-medium text-navy-600">{project.company}</p>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-700">{translateProcurement(project.overview)}</p>
                      <p className="mt-4 rounded bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">{translateProcurement(project.keyResult)}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <EducationSection language={language} />
        <ContactSection language={language} />
      </main>
      <footer className="bg-navy-950 py-8 text-center"><p className="text-xs text-navy-300">© {new Date().getFullYear()} Aldiko Banjar Nahor. {t(copy('All rights reserved.', 'Hak cipta dilindungi.'))}</p></footer>
    </div>
  );
}

function SectionEyebrow({ label, dark = false }: { label: string; dark?: boolean }) {
  return <p className={`mb-2 text-[11px] font-bold uppercase tracking-widest2 ${dark ? 'text-accent-300' : 'text-accent-600'}`}>{label}</p>;
}

function ProfileCard({ icon: Icon, title, description }: { icon: LucideIcon; title: string; description: string }) {
  return <Reveal><div className="h-full rounded-xl border border-navy-100 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-navy-300 hover:shadow-md"><Icon className="h-5 w-5 text-accent-600" /><h3 className="mt-4 text-sm font-bold text-navy-950">{title}</h3><p className="mt-2 text-sm leading-relaxed text-navy-600">{description}</p></div></Reveal>;
}

function ExperienceSection({ id, title, intro, experiences, language }: { id: string; title: string; intro: string; experiences: SalesExperience[]; language: 'en' | 'id' }) {
  return <section id={id} className="bg-white py-20 sm:py-24"><div className="mx-auto max-w-6xl px-6"><Reveal><SectionEyebrow label={title} /><p className="max-w-3xl text-base leading-relaxed text-navy-700">{intro}</p></Reveal><div className="relative mt-12 border-l-2 border-navy-200 pl-6 sm:pl-10">{experiences.map((experience, index) => <ExperienceCard key={experience.company} experience={experience} language={language} delay={index * 90} />)}</div></div></section>;
}

function ExperienceCard({ experience, language, delay = 0 }: { experience: SalesExperience; language: 'en' | 'id'; delay?: number }) {
  const Icon = experienceIcons[experience.icon];
  return <Reveal delay={delay} className="relative mb-6 last:mb-0"><span className="absolute -left-[31px] top-6 flex h-4 w-4 rounded-full border-2 border-accent-500 bg-accent-500 sm:-left-[47px]" /><article className="rounded-xl border border-navy-100 bg-white p-6 shadow-sm transition-all hover:border-navy-300 hover:shadow-md"><div className="flex items-start gap-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-50 text-accent-600"><Icon className="h-5 w-5" /></span><div className="min-w-0"><h3 className="text-lg font-bold text-navy-950">{experience.company}</h3><p className="mt-1 text-sm font-medium text-navy-800">{text(experience.role, language)}</p><p className="mt-0.5 text-xs text-navy-500">{text(experience.period, language)}</p></div></div><p className="mt-5 text-sm leading-relaxed text-navy-700">{text(experience.summary, language)}</p><div className="mt-5 grid gap-2 sm:grid-cols-2">{experience.bullets.map((bullet) => <div key={bullet.en} className="flex gap-2 rounded border border-navy-100 bg-navy-50 px-3 py-2 text-xs leading-relaxed text-navy-700"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />{text(bullet, language)}</div>)}</div></article></Reveal>;
}

function MetricCard({ metric, language, delay }: { metric: SalesMetric; language: 'en' | 'id'; delay: number }) {
  const Icon = metricIcons[metric.icon];
  return <Reveal delay={delay}><div className="group h-full rounded-xl border border-navy-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-300 hover:shadow-lg"><span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-50 text-accent-600 transition-colors group-hover:bg-accent-600 group-hover:text-white"><Icon className="h-5 w-5" /></span><p className="mt-5 text-3xl font-bold tracking-tight text-navy-950">{metric.value}</p><p className="mt-2 text-sm font-bold leading-relaxed text-navy-700">{text(metric.label, language)}</p><p className="mt-3 text-xs leading-relaxed text-navy-500">{text(metric.context, language)}</p></div></Reveal>;
}

function CapabilityCard({ capability, language, delay }: { capability: SalesCapability; language: 'en' | 'id'; delay: number }) {
  const Icon = capabilityIcons[capability.icon];
  return <Reveal delay={delay}><article className="h-full rounded-xl border border-navy-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-300 hover:shadow-lg"><Icon className="h-5 w-5 text-accent-600" /><h3 className="mt-5 text-base font-bold text-navy-950">{text(capability.title, language)}</h3><p className="mt-2 text-sm leading-relaxed text-navy-600">{text(capability.description, language)}</p></article></Reveal>;
}

function EducationSection({ language }: { language: 'en' | 'id' }) {
  const isIndonesian = language === 'id';
  return <section id="education" className="bg-navy-50 py-20 sm:py-24"><div className="mx-auto max-w-6xl px-6"><Reveal><SectionEyebrow label={isIndonesian ? 'Pendidikan' : 'Education'} /><h2 className="text-3xl font-bold text-navy-950 sm:text-4xl">{isIndonesian ? 'Education & Professional Development' : 'Education & Professional Development'}</h2></Reveal><div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.4fr]"><Reveal><div className="rounded-xl border border-navy-100 bg-white p-6"><p className="text-lg font-bold text-navy-950">{isIndonesian ? 'Gelar Sarjana Teknik Industri' : education.degree}</p><p className="mt-2 text-sm text-navy-700">{education.school}</p><p className="mt-1 text-xs text-navy-500">{isIndonesian ? 'Agustus 2019 – Juni 2023' : education.period}</p></div></Reveal><Reveal delay={100}><div className="rounded-xl border border-navy-100 bg-white p-6"><p className="mb-4 text-[11px] font-bold uppercase tracking-widest2 text-navy-500">{isIndonesian ? 'Pelatihan & Sertifikasi' : 'Training & Certification'}</p><div className="grid gap-3 sm:grid-cols-2">{education.courses.map((course) => <div key={course.name} className="border-l-2 border-accent-400 pl-3"><p className="text-sm font-medium text-navy-800">{course.name}</p><p className="mt-1 text-xs text-navy-500">{course.provider} · {course.year}</p></div>)}</div></div></Reveal></div></div></section>;
}

function ContactSection({ language }: { language: 'en' | 'id' }) {
  const isIndonesian = language === 'id';
  const items = [
    { icon: Mail, label: isIndonesian ? 'Email' : 'Email', value: contact.email, href: `mailto:${contact.email}` },
    { icon: Phone, label: isIndonesian ? 'Telepon' : 'Phone', value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, '')}` },
    { icon: MapPin, label: isIndonesian ? 'Lokasi' : 'Location', value: contact.location, href: null },
  ];
  return <section id="contact" className="bg-white py-20 sm:py-24"><div className="mx-auto max-w-6xl px-6"><Reveal><SectionEyebrow label={isIndonesian ? 'Kontak' : 'Contact'} /><h2 className="text-3xl font-bold text-navy-950 sm:text-4xl">{isIndonesian ? 'Open to commercial conversations' : 'Open to commercial conversations'}</h2><p className="mt-4 max-w-2xl text-base leading-relaxed text-navy-700">{isIndonesian ? 'Terbuka untuk peluang Management Trainee Sales, Sales Trainee, Business Development, B2B Sales, dan peran komersial terkait.' : 'Open to Management Trainee Sales, Sales Trainee, Business Development, B2B Sales, and related commercial opportunities.'}</p></Reveal><div className="mt-10 grid gap-4 sm:grid-cols-3">{items.map(({ icon: Icon, label, value, href }) => { const content = <div className="flex h-full items-start gap-3 rounded-lg border border-navy-100 p-5 transition-all hover:-translate-y-0.5 hover:border-navy-300 hover:shadow-md"><Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent-600" /><div><p className="text-[11px] font-bold uppercase tracking-widest2 text-navy-500">{label}</p><p className="mt-1 break-words text-sm font-medium text-navy-900">{value}</p></div></div>; return href ? <a key={label} href={href}>{content}</a> : <div key={label}>{content}</div>; })}</div></div></section>;
}
