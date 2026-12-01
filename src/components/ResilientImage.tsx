import {useState} from 'react';
import {Waves} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
  width?: number;
  height?: number;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  priority = false,
  width = 1200,
  height = 900,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[200px] bg-gradient-to-br from-[#0B3C5D] via-[#134E6F] to-[#2E6F40] flex flex-col items-center justify-center p-6 text-center text-white"
      >
        <Waves className="w-8 h-8 text-[#8EDCE6] mb-3 opacity-90" aria-hidden="true" />
        <p className="font-display text-sm font-medium tracking-tight text-white/95 max-w-xs">
          {fallbackTitle || alt}
        </p>
        <span className="mt-1 text-xs text-white/75">Ecocean Chile · Archipiélago de Chiloé</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
