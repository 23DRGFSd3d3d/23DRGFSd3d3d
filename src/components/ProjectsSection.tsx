import { projects } from '@/data/portfolio';
import { copy, text, type LocalizedText } from '@/data/sales';
import { Reveal } from '@/components/Reveal';
import { CaseVisual } from '@/components/Visuals';
import { ArrowRight, Lightbulb } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

interface ProjectsSectionProps {
  onOpenCase: (id: string) => void;
}

const hombarHighlights: LocalizedText[] = [
  copy('Market opportunity identification', 'Identifikasi peluang pasar'),
  copy('Customer & business requirements', 'Kebutuhan pelanggan & bisnis'),
  copy('Value proposition & service positioning', 'Value proposition & posisi layanan'),
  copy('Sourcing workflow development', 'Pengembangan alur kerja sourcing'),
];

export function ProjectsSection({ onOpenCase }: ProjectsSectionProps) {
  const { language } = useLanguage();
  const costProjects = projects.filter((project) => ['project-03', 'project-04', 'project-05'].includes(project.id));
  const performanceProjects = projects.filter((project) => ['project-01', 'project-02'].includes(project.id));

  return (
    <section id="projects" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-widest2 text-accent-600">{text(copy('Projects', 'Proyek'), language)}</p>
          <h2 className="text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">{text(copy('Business & Commercial Case Studies', 'Studi Kasus Bisnis & Komersial'), language)}</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-navy-700">{text(copy('Practical business problems, the approach taken, and the measurable outcome — organized around business development, cost optimization, and supplier performance.', 'Masalah bisnis nyata, pendekatan yang dilakukan, dan hasil terukur — disusun berdasarkan business development, optimasi biaya, dan performa supplier.'), language)}</p>
        </Reveal>

        <ThemeHeading language={language} letter="A" title={copy('Hombar Sourcing — B2B Business Initiative', 'Hombar Sourcing — Inisiatif Bisnis B2B')} />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Reveal className="md:col-span-2 lg:col-span-3">
            <article className="h-full rounded-xl border border-navy-100 bg-navy-50 p-6 transition-all hover:border-navy-300 hover:shadow-md sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent-600 text-white"><Lightbulb className="h-6 w-6" /></span>
                <div className="max-w-3xl">
                  <h3 className="text-lg font-bold text-navy-950">{text(copy('Building a B2B sourcing service from a real market need', 'Membangun layanan sourcing B2B dari kebutuhan pasar nyata'), language)}</h3>
                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-navy-700">
                    <p>{text(copy('Problem: industrial and construction buyers struggled to identify suitable suppliers, manage sourcing requests, and compare commercial options.', 'Masalah: buyer industri dan konstruksi kesulitan mengidentifikasi supplier yang sesuai, mengelola permintaan sourcing, dan membandingkan opsi komersial.'), language)}</p>
                    <p>{text(copy('Approach: founded Hombar Sourcing, a digital-supported B2B sourcing initiative — conducting market research and prospect outreach, translating customer requirements into service design, and developing the value proposition and business positioning.', 'Pendekatan: mendirikan Hombar Sourcing, inisiatif sourcing B2B berdukungan digital — melakukan riset pasar dan outreach prospek, menerjemahkan kebutuhan pelanggan menjadi desain layanan, serta mengembangkan value proposition dan posisi bisnis.'), language)}</p>
                    <p>{text(copy('Outcome: an end-to-end sourcing workflow covering supplier identification, RFQ management, quotation comparison, and negotiation support.', 'Hasil: alur kerja sourcing end-to-end yang mencakup identifikasi supplier, pengelolaan RFQ, perbandingan penawaran, dan dukungan negosiasi.'), language)}</p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {hombarHighlights.map((highlight) => (
                      <span key={highlight.en} className="rounded-full border border-navy-200 bg-white px-3 py-1 text-[11px] font-medium text-navy-700">{text(highlight, language)}</span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>

        <ThemeHeading language={language} letter="B" title={copy('Procurement Cost Optimization', 'Optimasi Biaya Pengadaan')} />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {costProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} language={language} delay={i * 80} onOpenCase={onOpenCase} />
          ))}
        </div>

        <ThemeHeading language={language} letter="C" title={copy('Supplier & Operational Performance Improvement', 'Peningkatan Performa Supplier & Operasional')} />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {performanceProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} language={language} delay={i * 80} onOpenCase={onOpenCase} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ThemeHeading({ language, letter, title }: { language: 'en' | 'id'; letter: string; title: LocalizedText }) {
  return (
    <Reveal>
      <div className="mb-5 mt-12 flex items-center gap-3 first:mt-12">
        <span className="flex h-8 w-8 items-center justify-center rounded bg-accent-600 text-xs font-bold text-white">{letter}</span>
        <h3 className="text-xl font-bold text-navy-950">{text(title, language)}</h3>
      </div>
    </Reveal>
  );
}

function ProjectCard({ project, language, delay, onOpenCase }: { project: (typeof projects)[number]; language: 'en' | 'id'; delay: number; onOpenCase: (id: string) => void }) {
  return (
    <Reveal delay={delay} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-navy-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-navy-300 hover:shadow-lg">
        <div className="bg-navy-50 p-4">
          <CaseVisual visual={project.visual} />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest2 text-accent-600">
            <span>{project.company}</span>
            <span className="h-px flex-1 bg-navy-100" />
          </div>
          <h4 className="mt-2 text-base font-bold leading-snug text-navy-950">{text(copy(project.title, project.title), language)}</h4>
          {(project.role || project.period) && (
            <p className="mt-1.5 text-xs text-navy-600">
              {project.role && <span>{text(copy(project.role, project.role), language)}</span>}
              {project.role && project.period && <span> · </span>}
              {project.period && <span>{text(copy(project.period, project.period), language)}</span>}
            </p>
          )}
          <p className="mt-3 rounded bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">{text(copy(project.keyResult, project.keyResult), language)}</p>
          <button type="button" onClick={() => onOpenCase(project.id)} className="mt-5 inline-flex items-center gap-2 self-start rounded border border-navy-300 px-4 py-2 text-xs font-bold text-navy-900 transition-colors group-hover:border-accent-600 group-hover:bg-accent-600 group-hover:text-white">
            {text(copy('View Case Study', 'Lihat Studi Kasus'), language)}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </article>
    </Reveal>
  );
}
