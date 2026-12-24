import { LanguageProvider } from '@/i18n/LanguageContext';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { ProcurementPortfolioPage } from '@/pages/ProcurementPortfolioPage';
import { SalesPortfolioPage } from '@/pages/SalesPortfolioPage';

function normalizePath(pathname: string) {
  const normalized = pathname.replace(/\/+$/, '');
  return normalized || '/';
}

export default function App() {
  const path = normalizePath(window.location.pathname);

  switch (path) {
    case '/':
    case '/procurement':
      return <ProcurementPortfolioPage />;
    case '/sales':
      return <SalesPortfolioPage />;
    default:
      return <LanguageProvider><NotFoundPage /></LanguageProvider>;
  }
}
