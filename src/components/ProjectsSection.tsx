import { projects } from '@/data/portfolio';
import { Reveal } from '@/components/Reveal';
import { CaseVisual } from '@/components/Visuals';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

interface ProjectsSectionProps {
  onOpenCase: (id: string) => void;
}

export function ProjectsSection({ onOpenCase }: ProjectsSectionProps) {
  const { t } = useLanguage();

  return (
    <section id="projects" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-widest2 text-accent-600">{t('Projects')}</p>
          <h2 className="text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">{t('Procurement Case Studies')}</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-navy-700">{t('Real procurement problems, the approach taken, and the measurable business impact. Open each case study to see the full workflow, tools and results.')}</p>
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={i * 80} className={i === 0 ? 'md:col-span-2 lg:col-span-2' : ''}>
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-navy-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-navy-300 hover:shadow-lg">
                <div className="bg-navy-50 p-4">
                  <CaseVisual visual={project.visual} />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest2 text-accent-600">
                    <span>{t('Case')} {project.number}</span>
                    <span className="h-px flex-1 bg-navy-100" />
                  </div>
                  <h3 className="mt-2 text-base font-bold leading-snug text-navy-950">{t(project.title)}</h3>
                  <p className="mt-1.5 text-xs text-navy-600">
                    {project.company} · {t(project.role ?? project.rolePlaceholder ?? '')}
                    {project.periodPlaceholder && <span className="italic"> {t(project.periodPlaceholder)}</span>}
                    {project.period && <span> · {t(project.period)}</span>}
                  </p>
                  <p className="mt-3 rounded bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">{t(project.keyResult)}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tools.slice(0, 3).map((tool) => (
                      <span key={tool} className="rounded border border-navy-200 bg-navy-50 px-2 py-0.5 text-[10px] text-navy-600">{t(tool)}</span>
                    ))}
                  </div>
                  <button type="button" onClick={() => onOpenCase(project.id)} className="mt-5 inline-flex items-center gap-2 self-start rounded border border-navy-300 px-4 py-2 text-xs font-bold text-navy-900 transition-colors group-hover:border-accent-600 group-hover:bg-accent-600 group-hover:text-white">
                    {t('View Case Study')}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
