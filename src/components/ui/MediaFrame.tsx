import { useState } from 'react';
import { CircuitBoard } from 'lucide-react';
import { cn } from '../../lib/cn';

export interface MediaFrameProps {
  src?: string;
  alt: string;
  fallbackLabel?: string;
  aspectRatio?: '16/9' | '4/3' | '3/2' | '1/1' | 'auto';
  scrim?: boolean;
  className?: string;
  imgClassName?: string;
}

const ASPECT_CLASSES: Record<NonNullable<MediaFrameProps['aspectRatio']>, string> = {
  '16/9': 'aspect-video',
  '4/3': 'aspect-[4/3]',
  '3/2': 'aspect-[3/2]',
  '1/1': 'aspect-square',
  auto: '',
};

/**
 * Resilient media container that guarantees a styled light engineering fallback
 * if an image path is unavailable or fails to load.
 */
export function MediaFrame({
  src,
  alt,
  fallbackLabel = 'Visual Slot',
  aspectRatio = '16/9',
  scrim = false,
  className,
  imgClassName,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);
  const showFallback = !src || hasError;

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]',
        ASPECT_CLASSES[aspectRatio],
        className
      )}
    >
      {showFallback ? (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 engineering-grid-bg"
          aria-label={alt}
          role="img"
        >
          <div className="relative flex h-11 w-11 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#2563EB]">
            <CircuitBoard className="h-5 w-5" aria-hidden="true" />
          </div>
          <span className="relative text-xs font-mono text-[#64748B] tracking-wide text-center">
            {fallbackLabel}
          </span>
        </div>
      ) : (
        <>
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={cn('h-full w-full object-cover object-center', imgClassName)}
          />
          {scrim ? (
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-[#0F172A]/15 to-transparent pointer-events-none"
              aria-hidden="true"
            />
          ) : null}
        </>
      )}
    </div>
  );
}
