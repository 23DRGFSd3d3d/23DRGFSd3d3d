import { GraduationCap, BadgeCheck } from 'lucide-react';
import { education } from '@/data/portfolio';
import { Reveal } from '@/components/Reveal';
import { useLanguage } from '@/i18n/LanguageContext';

export function EducationSection() {
  const { t } = useLanguage();

  return (
    <section id="education" className="bg-navy-50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-widest2 text-accent-600">{t('Education')}</p>
          <h2 className="mb-12 text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">{t('Education & Professional Development')}</h2>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col rounded-xl border border-navy-100 bg-white p-6 transition-shadow hover:shadow-md">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-900 text-white">
                <GraduationCap className="h-5 w-5" />
              </span>
              <p className="mt-5 text-[11px] font-bold uppercase tracking-widest2 text-navy-500">{t("Bachelor's Degree")}</p>
              <h3 className="mt-2 text-lg font-bold text-navy-950">{t(education.degree)}</h3>
              <p className="mt-1 text-sm text-navy-700">{education.school}</p>
              <p className="mt-auto pt-3 text-sm font-medium text-accent-600">{t(education.period)}</p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="h-full rounded-xl border border-navy-100 bg-white p-6">
              <p className="mb-4 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest2 text-navy-500">
                <BadgeCheck className="h-4 w-4 text-accent-500" />
                {t('Training & Certification')}
              </p>
              <ul className="divide-y divide-navy-100">
                {education.courses.map((course) => (
                  <li key={course.name} className="flex items-center justify-between gap-4 py-2.5 first:pt-0 last:pb-0">
                    <div>
                      <p className="text-sm font-medium text-navy-900">{t(course.name)}</p>
                      <p className="text-xs text-navy-500">{course.provider}</p>
                    </div>
                    <span className="text-xs font-bold text-accent-600">{course.year}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
