import { useState } from 'react';
import { ChevronDown, Briefcase } from 'lucide-react';
import { experience } from '@/data/portfolio';
import { CompanyLogo, Reveal } from '@/components/Visuals';
import { useLanguage } from '@/i18n/LanguageContext';

export function ExperienceSection() {
  const [open, setOpen] = useState<string | null>(experience[0]?.company ?? null);
  const { t } = useLanguage();

  return (
    <section id="experience" className="bg-navy-50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-widest2 text-accent-600">
            {t('Experience')}
          </p>
          <h2 className="mb-3 text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">
            {t('Career Timeline')}
          </h2>
          <p className="max-w-3xl text-base leading-relaxed text-navy-700">
            {t('Where I have worked. The delivered projects and results behind each role are explored in the Projects and Innovation sections below.')}
          </p>
        </Reveal>

        <div className="relative mt-12 border-l-2 border-navy-200 pl-6 sm:pl-10">
          {experience.map((job, i) => {
            const isOpen = open === job.company;
            return (
              <Reveal key={job.company} delay={i * 90}>
                <div className="relative mb-6 last:mb-0">
                  <span
                    className={`absolute -left-[31px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-[47px] ${
                      job.current ? 'border-accent-500 bg-accent-500' : 'border-navy-400 bg-white'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : job.company)}
                    aria-expanded={isOpen}
                    className={`w-full rounded-xl border bg-white p-6 text-left transition-all duration-300 ${
                      isOpen ? 'border-navy-300 shadow-md' : 'border-navy-100 hover:border-navy-300 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <CompanyLogo src={job.logo} name={job.company} size="md" />
                          <h3 className="text-base font-bold text-navy-950 sm:text-lg">{job.company}</h3>
                          {job.current && (
                            <span className="rounded-full bg-accent-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest2 text-accent-700">
                              {t('Current')}
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-sm font-medium text-navy-800">{t(job.role)}</p>
                        <p className="mt-0.5 text-xs text-navy-500">{t(job.period)}</p>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-navy-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </div>

                    {isOpen && (
                      <div className="mt-5 border-t border-navy-100 pt-5">
                        <p className="text-sm leading-relaxed text-navy-700">{t(job.summary)}</p>
                        <p className="mb-2.5 mt-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest2 text-navy-500">
                          <Briefcase className="h-3.5 w-3.5 text-accent-500" />
                          {t('Focus')}
                        </p>
                        <div className="grid gap-2 sm:grid-cols-2">
                          {job.focus.map((f) => (
                            <div key={f} className="flex items-center gap-2 rounded border border-navy-100 bg-navy-50 px-3 py-2 text-xs text-navy-700">
                              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />
                              {t(f)}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
