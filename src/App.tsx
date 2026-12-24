import { ProcurementPortfolioPage } from '@/pages/ProcurementPortfolioPage';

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
    default:
      return <ProcurementPortfolioPage />;
  }
}
