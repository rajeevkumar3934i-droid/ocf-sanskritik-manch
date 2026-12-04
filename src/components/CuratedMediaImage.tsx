import { useState } from 'react';
import { CuratedMediaMap } from '../utils/mediaStore';

interface CuratedMediaImageProps {
  src: string;
  alt: string;
  slotId?: string;
  curatedMedia?: CuratedMediaMap;
  className?: string;
  caption?: string;
  objectPosition?: string;
}

export function CuratedMediaImage({
  src,
  alt,
  slotId,
  curatedMedia,
  className = 'w-full h-full object-cover',
  caption,
  objectPosition,
}: CuratedMediaImageProps) {
  const [hasError, setHasError] = useState(false);
  const resolvedSrc = (slotId && curatedMedia?.[slotId]) || src;

  if (hasError || !resolvedSrc) {
    return (
      <div className="w-full h-full min-h-[180px] bg-[#EBE6DF] border border-[#D6CEBE] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-10 h-10 border border-[#B8AD9E] rounded-full flex items-center justify-center mb-3 text-[#78350F] font-serif text-lg">
          ॐ
        </div>
        <p className="font-serif text-base text-[#1C1917] max-w-xs">{alt}</p>
        {caption && (
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#57534E] mt-2">
            {caption}
          </p>
        )}
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      style={objectPosition ? { objectPosition } : undefined}
    />
  );
}
