import { useEffect } from 'react';
import { X, CheckCircle2, Wrench } from 'lucide-react';
import { CompanyLogo, CaseVisual, IllustrationBadge } from '@/components/Visuals';
import { WorkflowDiagram } from '@/components/Shared';
import type { CaseStudy } from '@/data/portfolio';
import { useLanguage } from '@/i18n/LanguageContext';

interface CaseStudyModalProps {
  project: CaseStudy;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const { t } = useLanguage();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-navy-950/60 backdrop-blur-sm sm:items-center sm:p-6" onClick={onClose}>
      <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-navy-100 bg-white/95 px-6 py-4 backdrop-blur sm:px-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest2 text-accent-600">{t('Case Study')} {project.number}</p>
            <h3 className="mt-1 text-lg font-bold leading-snug text-navy-950 sm:text-xl">{t(project.title)}</h3>
          </div>
          <button type="button" onClick={onClose} aria-label={t('Close case study')} className="rounded-full p-2 text-navy-500 transition-colors hover:bg-navy-100 hover:text-navy-900">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-6 py-6 sm:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            <CompanyLogo src={project.logo} name={project.company} size="md" />
            <span className="font-bold text-navy-900">{project.company}</span>
            <span className="text-navy-300">|</span>
            <span className="text-navy-700">{t(project.role ?? project.rolePlaceholder ?? '')}</span>
            {(project.period || project.periodPlaceholder) && (
              <>
                <span className="text-navy-300">|</span>
                <span className="text-navy-700">{t(project.period ?? project.periodPlaceholder ?? '')}</span>
              </>
            )}
          </div>
          {(project.rolePlaceholder || project.periodPlaceholder) && <p className="mt-2 text-[11px] italic text-accent-600">{t('Bracketed placeholders kept for review before publishing.')}</p>}

          <div className="mt-5 rounded-lg border border-navy-100 bg-navy-50 px-4 py-3">
            <p className="text-[10px] font-bold uppercase tracking-widest2 text-navy-500">{t('Key Result')}</p>
            <p className="mt-1 text-base font-bold text-navy-950">{t(project.keyResult)}</p>
          </div>

          <Section n={1} title={t('Project Overview')}>
            <p className="text-sm leading-relaxed text-navy-800">{t(project.overview)}</p>
          </Section>
          <Section n={2} title={t('Business Challenge')}>
            <p className="text-sm leading-relaxed text-navy-800">{t(project.challenge)}</p>
          </Section>
          <Section n={3} title={t('Approach & Implementation')}>
            <ul className="space-y-2">
              {project.approach.map((step, i) => (
                <li key={step} className="flex gap-3 text-sm leading-relaxed text-navy-800">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-100 text-[10px] font-bold text-navy-700">{i + 1}</span>
                  {t(step)}
                </li>
              ))}
            </ul>
          </Section>
          <Section n={4} title={t('Workflow Visualization')}>
            {project.workflow.length > 0 ? <WorkflowDiagram steps={project.workflow.map((step) => t(step))} /> : <CaseVisual visual={project.visual} />}
          </Section>
          <Section n={5} title={t('Tools & Systems')}>
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span key={tool} className="flex items-center gap-1.5 rounded border border-navy-200 bg-navy-50 px-2.5 py-1 text-xs font-medium text-navy-700">
                  <Wrench className="h-3 w-3 text-navy-400" />
                  {t(tool)}
                </span>
              ))}
            </div>
          </Section>
          <Section n={6} title={t('Results & Business Impact')}>
            {project.visual === 'po-dashboard' && (
              <div className="mb-5">
                <div className="mb-2 flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest2 text-navy-500">{t('Monitoring Interface')}</span>
                  <IllustrationBadge />
                </div>
                <CaseVisual visual="po-dashboard" />
              </div>
            )}
            <ul className="space-y-2">
              {project.results.map((result) => (
                <li key={result} className="flex gap-2.5 text-sm leading-relaxed text-navy-800">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  {t(result)}
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div className="mt-8">
      <div className="mb-3 flex items-center gap-2.5">
        <span className="flex h-6 w-6 items-center justify-center rounded bg-accent-600 text-[11px] font-bold text-white">{n}</span>
        <h4 className="text-sm font-bold uppercase tracking-widest2 text-navy-900">{title}</h4>
      </div>
      {children}
    </div>
  );
}
