import { useState } from 'react';
import type { MediaAsset } from '@/src/types/editorial';

interface EditorialMediaProps {
  media: MediaAsset;
  title?: string;
  subtitle?: string;
  aspectClass?: string;
  priority?: boolean;
  className?: string;
}

function ArchivalBotanicalSvg({ motif }: { motif: MediaAsset['plateMotif'] }) {
  switch (motif) {
    case 'snapper':
      return (
        <svg viewBox="0 0 120 90" className="h-24 w-32 stroke-stone-700/75" fill="none" strokeWidth="1.2">
          <path d="M18 45 C36 22, 74 20, 96 45 C74 70, 36 68, 18 45 Z" />
          <path d="M96 45 L112 32 L108 45 L112 58 Z" />
          <circle cx="34" cy="41" r="2" fill="currentColor" className="text-stone-700/75" />
          <path d="M48 33 C52 40, 52 50, 48 57" />
          <path d="M22 72 Q60 78 98 72" strokeDasharray="3 3" />
        </svg>
      );
    case 'hearth':
      return (
        <svg viewBox="0 0 120 90" className="h-24 w-32 stroke-stone-700/75" fill="none" strokeWidth="1.2">
          <path d="M22 68 L98 68" />
          <path d="M32 68 L42 54 L78 54 L88 68" />
          <path d="M52 50 C48 38, 56 30, 52 20" />
          <path d="M64 50 C68 38, 60 28, 66 18" />
          <path d="M74 50 C77 41, 72 34, 76 26" />
        </svg>
      );
    case 'cardamom':
      return (
        <svg viewBox="0 0 120 90" className="h-24 w-32 stroke-stone-700/75" fill="none" strokeWidth="1.2">
          <ellipse cx="48" cy="48" rx="16" ry="9" transform="rotate(-24 48 48)" />
          <path d="M34 54 C44 48, 54 44, 62 42" />
          <ellipse cx="76" cy="40" rx="13" ry="7.5" transform="rotate(18 76 40)" />
          <circle cx="62" cy="64" r="2.2" />
          <circle cx="70" cy="61" r="2" />
          <circle cx="66" cy="68" r="1.8" />
        </svg>
      );
    case 'citrus':
      return (
        <svg viewBox="0 0 120 90" className="h-24 w-32 stroke-stone-700/75" fill="none" strokeWidth="1.2">
          <circle cx="60" cy="45" r="25" />
          <circle cx="60" cy="45" r="20" strokeDasharray="2 2" />
          <path d="M60 25 L60 65 M40 45 L80 45 M46 31 L74 59 M74 31 L46 59" />
        </svg>
      );
    case 'mortar':
      return (
        <svg viewBox="0 0 120 90" className="h-24 w-32 stroke-stone-700/75" fill="none" strokeWidth="1.2">
          <path d="M34 42 C34 64, 46 72, 60 72 C74 72, 86 64, 86 42 Z" />
          <path d="M30 42 L90 42" />
          <path d="M46 72 L44 78 L76 78 L74 72" />
          <path d="M72 42 L92 18 C95 15, 99 18, 96 22 L78 42" />
        </svg>
      );
    case 'grains':
      return (
        <svg viewBox="0 0 120 90" className="h-24 w-32 stroke-stone-700/75" fill="none" strokeWidth="1.2">
          <path d="M60 76 L60 16" />
          <ellipse cx="52" cy="30" rx="5" ry="9" transform="rotate(-30 52 30)" />
          <ellipse cx="68" cy="36" rx="5" ry="9" transform="rotate(30 68 36)" />
          <ellipse cx="52" cy="46" rx="5" ry="9" transform="rotate(-30 52 46)" />
          <ellipse cx="68" cy="52" rx="5" ry="9" transform="rotate(30 68 52)" />
        </svg>
      );
    case 'vessel':
      return (
        <svg viewBox="0 0 120 90" className="h-24 w-32 stroke-stone-700/75" fill="none" strokeWidth="1.2">
          <path d="M38 34 L82 34 L76 68 C75 73, 45 73, 44 68 Z" />
          <path d="M82 40 C94 40, 94 56, 80 56" />
          <path d="M30 74 L90 74" />
          <path d="M52 26 C50 20, 55 16, 53 11" />
          <path d="M66 26 C64 20, 69 16, 67 11" />
        </svg>
      );
    case 'aubergine':
    case 'botanical':
    default:
      return (
        <svg viewBox="0 0 120 90" className="h-24 w-32 stroke-stone-700/75" fill="none" strokeWidth="1.2">
          <path d="M60 76 C60 54, 62 34, 60 16" />
          <path d="M60 56 C44 50, 38 36, 46 28 C54 32, 58 44, 60 56 Z" />
          <path d="M60 46 C76 40, 82 26, 74 18 C66 22, 62 34, 60 46 Z" />
          <circle cx="60" cy="14" r="3" />
        </svg>
      );
  }
}

export function EditorialMedia({
  media,
  title,
  subtitle,
  aspectClass = 'aspect-[4/3]',
  priority = false,
  className = '',
}: EditorialMediaProps) {
  const [imageError, setImageError] = useState(false);

  if (media.src && !imageError) {
    const webpSrc =
      media.src.startsWith('/src/assets/images/') && media.src.endsWith('.jpg')
        ? media.src.replace(/\.jpg$/, '.webp')
        : null;

    return (
      <div className={`relative overflow-hidden bg-[#f6f4ee] ${aspectClass} ${className}`}>
        <picture>
          {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
          <img
            src={media.src}
            alt={media.alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        </picture>
      </div>
    );
  }

  // Bespoke archival botanical plate for secondary items or image fallbacks
  return (
    <div
      role="img"
      aria-label={media.alt}
      className={`relative flex flex-col items-center justify-between overflow-hidden border border-[#eae6dd] bg-[#fcfbf8] p-6 text-center ${aspectClass} ${className}`}
    >
      <div className="flex w-full items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em] text-[#6d675d]">
        <span>Archival Plate</span>
        <span>{media.treatment}</span>
      </div>

      <div className="my-auto flex flex-col items-center gap-3 px-2">
        <ArchivalBotanicalSvg motif={media.plateMotif} />
        {title && (
          <p className="font-editorial text-xl font-semibold leading-tight text-[#161614] line-clamp-2">
            {title}
          </p>
        )}
        {subtitle && (
          <p className="max-w-xs text-xs leading-relaxed text-[#5c5850] line-clamp-2">{subtitle}</p>
        )}
      </div>

      <div className="w-full border-t border-[#e2ded4] pt-2 text-[11px] tracking-wide text-[#6d675d]">
        {media.credit}
      </div>
    </div>
  );
}
