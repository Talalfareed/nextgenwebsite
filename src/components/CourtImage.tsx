import { useState } from 'react';

interface CourtImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function CourtImage({ src, alt, className = '', loading = 'eager' }: CourtImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#ECE8DF] text-[#101010]/70 p-6 border border-[#101010]/10 ${className}`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#FF6B24]"
        >
          <circle cx="18" cy="18" r="15" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3 18H33M18 3V33" stroke="currentColor" strokeWidth="1.2" />
          <path d="M8 7C12 12 12 24 8 29M28 7C24 12 24 24 28 29" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <span className="text-xs tracking-wide text-center max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
