import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export function NotFoundPage() {
  const { language } = useLanguage();
  const isIndonesian = language === 'id';

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-950 px-6 font-sans text-white">
      <div className="max-w-md text-center">
        <p className="text-[11px] font-bold uppercase tracking-widest2 text-accent-300">404</p>
        <h1 className="mt-4 text-3xl font-bold">{isIndonesian ? 'Halaman tidak ditemukan' : 'Page not found'}</h1>
        <p className="mt-4 text-sm leading-relaxed text-navy-200">{isIndonesian ? 'Alamat yang Anda buka tidak tersedia.' : 'The address you opened is not available.'}</p>
        <a href="/" className="mt-8 inline-flex items-center gap-2 rounded bg-accent-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-accent-700"><ArrowLeft className="h-4 w-4" />{isIndonesian ? 'Kembali ke homepage' : 'Back to homepage'}</a>
      </div>
    </div>
  );
}
