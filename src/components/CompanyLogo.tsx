import { useState } from 'react';

interface CompanyLogoProps {
  src?: string;
  name: string;
  size?: 'sm' | 'md';
}

/*
 * Small monochrome-friendly logo chip. Shows the company name as fallback text
 * until the real logo file is uploaded to public/logos/.
 */
export function CompanyLogo({ src, name, size = 'sm' }: CompanyLogoProps) {
  const [failed, setFailed] = useState(false);

  const dims = size === 'md' ? 'h-9' : 'h-7';

  if (!src || failed) return null;

  return (
    <img
      src={src}
      alt={`${name} logo`}
      onError={() => setFailed(true)}
      className={`${dims} w-auto max-w-[110px] rounded object-contain object-left`}
    />
  );
}
