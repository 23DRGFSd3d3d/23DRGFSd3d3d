import { Mail, Phone, Linkedin, MapPin, ArrowRight } from 'lucide-react';
import { headline, supportingStatement, aboutText, achievements, contact } from '@/data/portfolio';
import { achievementIcons, Reveal } from '@/components/Visuals';
import { useLanguage } from '@/i18n/LanguageContext';

export function OverviewSection() {
  const { t } = useLanguage();

  return (
    <section id="overview">
      <div className="bg-navy-950 pb-20 pt-36 text-white sm:pb-24 sm:pt-44">
        <div className="mx-auto max-w-6xl px-6">
          <p
            className="animate-fade-up text-[11px] font-bold uppercase tracking-widest2 text-accent-300"
            style={{ animationDelay: '0ms' }}
          >
            {t('Procurement Professional')}
          </p>
          <h1
            className="animate-fade-up mt-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl"
            style={{ animationDelay: '120ms' }}
          >
            Aldiko Banjar Nahor
          </h1>
          <div
            className="animate-fade-up mt-6 h-1 w-16 bg-accent-500"
            style={{ animationDelay: '240ms' }}
          />
          <p
            className="animate-fade-up mt-6 max-w-2xl text-xs font-bold uppercase leading-relaxed tracking-widest2 text-navy-200 sm:text-sm"
            style={{ animationDelay: '320ms' }}
          >
            {t(headline)}
          </p>
          <p
            className="animate-fade-up mt-4 max-w-2xl text-base leading-relaxed text-navy-100 sm:text-lg"
            style={{ animationDelay: '400ms' }}
          >
            {t(supportingStatement)}
          </p>
          <div
            className="animate-fade-up mt-10 flex flex-wrap gap-4"
            style={{ animationDelay: '500ms' }}
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded bg-accent-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-accent-700"
            >
              {t('Explore Projects')}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="rounded border border-white/30 px-6 py-3 text-sm font-bold text-white transition-colors hover:border-accent-300 hover:text-accent-300"
            >
              {t('Contact Me')}
            </a>
          </div>
        </div>
      </div>

      <div className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-widest2 text-accent-600">
              {t('Profile')}
            </p>
            <p className="max-w-3xl text-base leading-relaxed text-navy-700 sm:text-lg">
              {t(aboutText)}
            </p>
          </Reveal>

          <Reveal delay={100}>
            <p className="mb-6 mt-14 text-[11px] font-bold uppercase tracking-widest2 text-accent-600">
              {t('Key Achievements — Verified Portfolio Figures')}
            </p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.map((item, i) => {
              const Icon = achievementIcons[item.icon];
              return (
                <Reveal key={item.label} delay={i * 70}>
                  <div className="group flex h-full flex-col rounded-xl border border-navy-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-300 hover:shadow-lg">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-50 text-accent-600 transition-colors group-hover:bg-accent-600 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <p className="mt-5 text-3xl font-bold tracking-tight text-navy-950">
                      {item.value}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-navy-600">{t(item.label)}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  const { t } = useLanguage();
  const items = [
    { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}`, external: false },
    { icon: Phone, label: 'Phone', value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, '')}`, external: false },
    { icon: Linkedin, label: 'LinkedIn', value: 'LinkedIn Profile', href: contact.linkedin, external: true },
    { icon: MapPin, label: 'Location', value: contact.location, href: null, external: false },
  ];

  return (
    <section id="contact" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-2 text-[11px] font-bold uppercase tracking-widest2 text-accent-600">
          {t('Contact')}
        </p>
        <h2 className="mb-4 text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">
          {t('Professional Connection')}
        </h2>
        <p className="mb-10 max-w-2xl text-base leading-relaxed text-navy-700">
          {t('Open to discussing procurement, strategic sourcing and supply chain opportunities.')}
        </p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, label, value, href, external }) => {
            const content = (
              <div className="flex h-full items-start gap-3 rounded-lg border border-navy-100 p-5 transition-all hover:-translate-y-0.5 hover:border-navy-300 hover:shadow-md">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent-600" />
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-widest2 text-navy-500">
                    {t(label)}
                  </p>
                  <p className="mt-1 break-words text-sm font-medium text-navy-900">{t(value)}</p>
                </div>
              </div>
            );
            return href ? (
              <a key={label} href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
                {content}
              </a>
            ) : (
              <div key={label}>{content}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
