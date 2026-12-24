import { useEffect } from 'react';
import { LanguageProvider } from '@/i18n/LanguageContext';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { ProcurementPortfolioPage } from '@/pages/ProcurementPortfolioPage';
import { SalesPortfolioPage } from '@/pages/SalesPortfolioPage';

function normalizePath(pathname: string) {
  const normalized = pathname.replace(/\/+$/, '');
  return normalized || '/';
}

export default function App() {
  const path = normalizePath(window.location.pathname);

  useEffect(() => {
    const metadata = {
      '/': {
        title: 'Aldiko Banjar Nahor — Procurement & Business Development',
        description: 'Professional portfolio of Aldiko Banjar Nahor across Procurement, Strategic Sourcing, Sales, and Business Development.',
      },
      '/procurement': {
        title: 'Aldiko Banjar Nahor — Procurement & Strategic Sourcing',
        description: 'Procurement, strategic sourcing, supply chain, process improvement, and project portfolio of Aldiko Banjar Nahor.',
      },
      '/sales': {
        title: 'Aldiko Banjar Nahor — Sales & Business Development',
        description: 'Sales, B2B customer engagement, prospecting, commercial strategy, and business development portfolio of Aldiko Banjar Nahor.',
      },
    }[path] ?? {
      title: 'Aldiko Banjar Nahor — Professional Portfolio',
      description: 'Professional portfolio of Aldiko Banjar Nahor.',
    };
    document.title = metadata.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', metadata.description);
  }, [path]);

  switch (path) {
    case '/':
      return <LanguageProvider><HomePage /></LanguageProvider>;
    case '/procurement':
      return <ProcurementPortfolioPage />;
    case '/sales':
      return <SalesPortfolioPage />;
    default:
      return <LanguageProvider><NotFoundPage /></LanguageProvider>;
  }
}
