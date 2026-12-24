import {
  PiggyBank,
  TrendingDown,
  Handshake,
  PackageSearch,
  Truck,
  Briefcase,
  Search,
  Coins,
  Link2,
  MonitorSmartphone,
} from 'lucide-react';
import { CompanyLogo } from '@/components/CompanyLogo';
import { Reveal } from '@/components/Reveal';
import { budgetDashboardSample, poDashboardSample, quotationSample, type CaseStudy } from '@/data/portfolio';
import { useLanguage } from '@/i18n/LanguageContext';

const achievementIcons = { savings: PiggyBank, trending: TrendingDown, negotiation: Handshake, items: PackageSearch, ontime: Truck, portfolio: Briefcase };
const capabilityIcons = { sourcing: Search, cost: Coins, supply: Link2, digital: MonitorSmartphone };

export function IllustrationBadge({ dark = false }: { dark?: boolean }) {
  const { t } = useLanguage();
  return <span className={`inline-block rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest2 ${dark ? 'bg-white/10 text-navy-200' : 'bg-navy-100 text-navy-600'}`}>{t('Illustrative Example')}</span>;
}

function StatusChip({ status }: { status: string }) {
  const { t } = useLanguage();
  const style = status === 'Overdue' ? 'bg-accent-100 text-accent-700' : status === 'Due This Week' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700';
  return <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${style}`}>{t(status)}</span>;
}

export function PODashboardPreview() {
  const { t } = useLanguage();
  return (
    <div className="overflow-hidden rounded-lg border border-navy-100 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-navy-100 bg-navy-50 px-4 py-2.5">
        <p className="text-[11px] font-bold uppercase tracking-widest2 text-navy-700">{t('PO Monitoring Dashboard')}</p>
        <IllustrationBadge />
      </div>
      <div className="grid grid-cols-4 divide-x divide-navy-100 border-b border-navy-100">
        {poDashboardSample.summary.map((item) => (
          <div key={item.label} className="px-3 py-3 text-center">
            <p className={`text-sm font-bold sm:text-lg ${item.label === 'Overdue POs' ? 'text-accent-600' : 'text-navy-900'}`}>{item.value}</p>
            <p className="mt-0.5 text-[9px] font-medium uppercase tracking-wide text-navy-500 sm:text-[10px]">{t(item.label)}</p>
          </div>
        ))}
      </div>
      <table className="w-full text-left text-[10px] sm:text-xs">
        <thead>
          <tr className="border-b border-navy-100 text-[9px] uppercase tracking-wide text-navy-500 sm:text-[10px]">
            <th className="px-4 py-2 font-medium">{t('PO Number')}</th>
            <th className="px-4 py-2 font-medium">{t('Supplier')}</th>
            <th className="px-4 py-2 font-medium">{t('Status')}</th>
            <th className="px-4 py-2 text-right font-medium">{t('Due')}</th>
          </tr>
        </thead>
        <tbody>
          {poDashboardSample.rows.map((row) => (
            <tr key={row.po} className="border-b border-navy-50 last:border-0">
              <td className="px-4 py-2 font-bold text-navy-900">{row.po}</td>
              <td className="px-4 py-2 text-navy-700">{row.supplier}</td>
              <td className="px-4 py-2"><StatusChip status={row.status} /></td>
              <td className="px-4 py-2 text-right text-navy-500">{t(row.due)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function BudgetDashboardPreview() {
  const { t } = useLanguage();
  return (
    <div className="overflow-hidden rounded-lg border border-navy-100 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-navy-100 bg-navy-50 px-4 py-2.5">
        <p className="text-[11px] font-bold uppercase tracking-widest2 text-navy-700">{t('Weekly Budget Dashboard')}</p>
        <IllustrationBadge />
      </div>
      <div className="grid grid-cols-3 divide-x divide-navy-100 border-b border-navy-100">
        {budgetDashboardSample.kpis.map((kpi) => (
          <div key={kpi.label} className="px-3 py-3 text-center">
            <p className="text-xs font-bold text-navy-900 sm:text-sm">{kpi.value}</p>
            <p className="mt-0.5 text-[9px] font-medium uppercase tracking-wide text-navy-500">{t(kpi.label)}</p>
          </div>
        ))}
      </div>
      <div className="space-y-2.5 px-4 py-4">
        <p className="text-[10px] font-bold uppercase tracking-widest2 text-navy-500">{t('Budget Monitoring by Project')}</p>
        {budgetDashboardSample.projects.map((p, i) => (
          <div key={p.name}>
            <div className="mb-1 flex justify-between text-[10px] text-navy-600"><span>{p.name}</span><span>{p.share}% {t('committed')}</span></div>
            <div className="h-1.5 overflow-hidden rounded-full bg-navy-100"><div className="animate-bar h-full rounded-full bg-accent-500" style={{ width: `${p.share}%`, animationDelay: `${i * 120}ms` }} /></div>
          </div>
        ))}
        <p className="pt-1 text-[10px] italic text-navy-400">{t('Illustrative layout only — figures are sample values, not actual financial data.')}</p>
      </div>
    </div>
  );
}

export function QuotationPreview() {
  const { t } = useLanguage();
  return (
    <div className="overflow-hidden rounded-lg border border-navy-100 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-navy-100 bg-navy-50 px-4 py-2.5">
        <p className="text-[11px] font-bold uppercase tracking-widest2 text-navy-700">{t('Quotation Comparison')}</p>
        <IllustrationBadge />
      </div>
      <div className="space-y-3 px-4 py-4">
        {quotationSample.items.map((q, i) => (
          <div key={q.supplier} className="flex items-center gap-3">
            <span className="w-20 shrink-0 text-xs font-bold text-navy-900">{q.supplier}</span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-navy-100"><div className={`animate-bar h-full rounded-full ${q.priceIndex === 88 ? 'bg-emerald-500' : 'bg-navy-300'}`} style={{ width: `${q.priceIndex}%`, animationDelay: `${i * 120}ms` }} /></div>
            <span className="w-24 shrink-0 text-right text-[10px] text-navy-500">{t(q.leadtime)}</span>
          </div>
        ))}
        <div className="rounded bg-emerald-50 px-3 py-2 text-[10px] text-emerald-700">{t('Supplier B selected after commercial evaluation & negotiation (illustrative sample data).')}</div>
      </div>
    </div>
  );
}

export function LogisticsPreview() {
  const { t } = useLanguage();
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="rounded-lg border border-accent-200 bg-accent-50 p-4">
        <div className="mb-3 flex items-center justify-between"><p className="text-[10px] font-bold uppercase tracking-widest2 text-accent-700">{t('Before')}</p><Truck className="h-4 w-4 text-accent-500" /></div>
        <p className="text-sm font-bold text-navy-900">{t('Direct Air Freight')}</p>
        <p className="mt-1 text-xs leading-relaxed text-navy-600">{t('Direct air shipment to Bandung site — high transport cost.')}</p>
      </div>
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
        <div className="mb-3 flex items-center justify-between"><p className="text-[10px] font-bold uppercase tracking-widest2 text-emerald-700">{t('After')}</p><Link2 className="h-4 w-4 text-emerald-600" /></div>
        <p className="text-sm font-bold text-navy-900">{t('Sea Freight via 3PL')}</p>
        <p className="mt-1 text-xs leading-relaxed text-navy-600">{t('Sea freight with 3PL coordination, aligned to delivery schedules.')}</p>
      </div>
    </div>
  );
}

export function BlanketPreview() {
  const { t } = useLanguage();
  return (
    <div className="grid items-center gap-3 rounded-lg border border-navy-100 bg-navy-50 p-4 sm:grid-cols-[1fr_auto_1fr]">
      <div className="space-y-1.5">{['Request A', 'Request B', 'Request C', 'Request D'].map((request) => <div key={request} className="rounded border border-navy-200 bg-white px-2.5 py-1.5 text-[10px] text-navy-700">{t(request)}</div>)}</div>
      <span className="justify-self-center rotate-90 text-lg font-bold text-accent-500 sm:rotate-0">&rarr;</span>
      <div className="space-y-1.5"><p className="text-[10px] font-bold uppercase tracking-widest2 text-navy-500">{t('Consolidated Requirements')}</p>{['Blanket PO 1', 'Blanket PO 2', 'Blanket PO 3'].map((blanket) => <div key={blanket} className="rounded border border-accent-200 bg-accent-50 px-2.5 py-1.5 text-[10px] font-medium text-navy-800">{blanket}</div>)}</div>
    </div>
  );
}

export function CaseVisual({ visual }: { visual: CaseStudy['visual'] }) {
  switch (visual) {
    case 'po-dashboard': return <PODashboardPreview />;
    case 'budget-dashboard': return <BudgetDashboardPreview />;
    case 'quotation': return <QuotationPreview />;
    case 'logistics': return <LogisticsPreview />;
    case 'blanket': return <BlanketPreview />;
  }
}

export { Reveal, CompanyLogo, achievementIcons, capabilityIcons };
