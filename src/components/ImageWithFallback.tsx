import { useState } from 'react';
import { SunMedium } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  priority?: boolean;
}

export function ImageWithFallback({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  priority = false,
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="w-full">
      <div
        className={`relative w-full ${aspectClass} overflow-hidden rounded-xl border border-slate-200 bg-slate-100`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            fetchPriority={priority ? 'high' : 'auto'}
            onError={() => setHasError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-600">
            <SunMedium className="w-8 h-8 mb-2 text-amber-600" aria-hidden="true" />
            <span className="text-sm font-medium text-slate-800">{alt}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs text-slate-500 leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
