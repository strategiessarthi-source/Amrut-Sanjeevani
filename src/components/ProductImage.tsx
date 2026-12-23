import React, { useState, useEffect } from 'react';
import { ImagePlus, Droplets } from 'lucide-react';

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  placeholderLabel?: string;
  compact?: boolean;
}

export const ProductImage: React.FC<ProductImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = 'w-full h-full',
  placeholderLabel = 'src/assets/images/organic-honey.png',
  compact = false,
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    if (compact) {
      return (
        <div
          className={`${containerClassName} bg-gradient-to-br from-[#163020] to-[#0D1711] border border-[#E8D85B]/30 flex flex-col items-center justify-center text-[#E8D85B]`}
          title={alt}
        >
          <Droplets className="w-5 h-5 opacity-90" />
        </div>
      );
    }

    return (
      <div
        className={`${containerClassName} bg-gradient-to-br from-[#163020] via-[#102418] to-[#0D1711] border border-dashed border-[#E8D85B]/40 flex flex-col items-center justify-center text-center p-6 relative overflow-hidden`}
      >
        <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-[#E8D85B]/10 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-36 h-36 rounded-full bg-[#D7A84B]/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-[#E8D85B]/10 border border-[#E8D85B]/30 flex items-center justify-center shadow-inner">
            <ImagePlus className="w-7 h-7 text-[#E8D85B]" />
          </div>
          <div>
            <p className="text-sm font-bold font-serif-luxury text-[#F7F3E8] tracking-wide">
              {alt}
            </p>
            <p className="text-[11px] text-[#E8D85B]/90 mt-1 font-medium">
              Product Image Slot
            </p>
          </div>
          <span className="text-[10px] font-mono text-[#F7F3E8]/60 bg-[#0D1711]/70 border border-white/10 px-3 py-1 rounded-full break-all">
            {placeholderLabel}
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
    />
  );
};
