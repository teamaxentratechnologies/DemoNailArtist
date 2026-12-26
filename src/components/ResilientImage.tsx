import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  loading = 'lazy',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F4EDE6] via-[#E8D9CE] to-[#DFC5C2] p-6 text-center text-[#302522] ${containerClassName || className}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="mb-3 h-5 w-5 text-[#8C635E]" strokeWidth={1.25} aria-hidden="true" />
        <p className="font-serif text-lg tracking-wide text-[#302522]">
          {fallbackTitle ?? 'Nail Atelier'}
        </p>
        <p className="mt-1 text-xs text-[#5C4B46]">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#ECE3DA] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`transition-opacity duration-700 ease-out ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}
