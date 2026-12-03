import { useEffect, useState } from 'react';

interface BrandLogoImageProps {
  src: string;
  alt: string;
  brand: 'xeenaps' | 'maindi';
  sizeClassName?: string;
}

export function BrandLogoImage({
  src,
  alt,
  brand,
  sizeClassName = 'w-8 h-8',
}: BrandLogoImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <span
        aria-label={alt}
        className="w-8 h-8 inline-flex items-center justify-center rounded-lg bg-sky-900 text-amber-400 font-extrabold text-sm shrink-0 select-none"
      >
        {brand === 'xeenaps' ? 'X' : 'M'}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${sizeClassName} object-contain shrink-0 rounded-lg`}
    />
  );
}
