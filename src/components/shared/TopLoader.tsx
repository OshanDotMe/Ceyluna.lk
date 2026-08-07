// File: src/components/shared/TopLoader.tsx
'use client';

import NextTopLoader from 'nextjs-toploader';

export default function TopLoader() {
  return (
    <NextTopLoader
      color="#7A0016"
      height={3}
      showSpinner={false}
      shadow="0 0 12px #D4AF37, 0 0 6px #7A0016"
      easing="ease"
      speed={300}
      zIndex={9999}
    />
  );
}