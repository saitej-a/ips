import { useState } from 'react';
import type { AspectRatio } from '@/types';
import { cn } from '@/lib/utils';

export interface AssetImageProps {
  src?: string | null;
  alt: string;
  aspectRatio: AspectRatio;
  dimensionsLabel: string;
  fallbackLabel: string;
  objectPosition?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

const ASPECT_CLASS_MAP: Record<AspectRatio, string> = {
  '1:1': 'aspect-square',
  '4:3': 'aspect-[4/3]',
  '3:4': 'aspect-[3/4]',
  '4:5': 'aspect-[4/5]',
  '16:9': 'aspect-video',
};

/**
 * Renders verified /ref/* photography with zero CLS or a labeled neutral muted
 * aspect-ratio placeholder whenever a standalone asset is absent or fails to load.
 */
export function AssetImage({
  src,
  alt,
  aspectRatio,
  dimensionsLabel,
  fallbackLabel,
  objectPosition = 'object-center',
  className,
  loading = 'lazy',
}: AssetImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const aspectClass = ASPECT_CLASS_MAP[aspectRatio];

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={`${fallbackLabel} (${aspectRatio} • ${dimensionsLabel})`}
        className={cn(
          'relative flex w-full items-center justify-center overflow-hidden rounded-[6px] border border-dashed border-border-strong/50 bg-muted-surface p-4 text-center',
          aspectClass,
          className
        )}
      >
        <div className="flex flex-col items-center gap-1.5">
          <span className="font-mono text-xs font-semibold tracking-wide text-ink-secondary">
            [ {aspectRatio} • {dimensionsLabel} • {fallbackLabel} ]
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative w-full overflow-hidden rounded-[6px] bg-muted-surface',
        aspectClass,
        className
      )}
    >
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-muted-surface"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={cn(
          'h-full w-full object-cover transition-opacity duration-300',
          objectPosition,
          isLoaded ? 'opacity-100' : 'opacity-0'
        )}
      />
    </div>
  );
}
