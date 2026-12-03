'use client';

import { useState } from 'react';
import Image, { type ImageProps } from 'next/image';
import { Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SafeImageProps extends Omit<ImageProps, 'onError'> {
  fallbackTitle?: string;
  containerClassName?: string;
}

export default function SafeImage({
  alt,
  className,
  containerClassName,
  fallbackTitle,
  ...props
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={cn(
          'flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1B1B20] via-[#141418] to-[#231F17] p-6 text-center text-[#FAF8F3]',
          containerClassName
        )}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center border border-[#B48B3E]/40 text-[#CFA960]">
          <Sparkles className="h-5 w-5" />
        </div>
        <p className="max-w-xs text-sm font-medium text-[#FAF8F3]/90">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <Image
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setHasError(true)}
      {...props}
    />
  );
}
