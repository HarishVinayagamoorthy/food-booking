import React, { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { BRAND_FALLBACK_IMAGE, getOptimizedImageUrl } from '@/lib/image';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  optimizeWidth?: number;
  imageClassName?: string;
}

export function ImageWithFallback({ 
  src, 
  alt, 
  className,
  imageClassName,
  loading = "lazy",
  decoding = "async",
  optimizeWidth = 800,
  ...props 
}: ImageWithFallbackProps) {
  const initialSrc = src ? getOptimizedImageUrl(src, optimizeWidth) : BRAND_FALLBACK_IMAGE;
  const [imgSrc, setImgSrc] = useState<string>(initialSrc);
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>(src ? 'loading' : 'error');
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!src) {
      setImgSrc(BRAND_FALLBACK_IMAGE);
      setStatus('error');
    } else {
      setImgSrc(getOptimizedImageUrl(src, optimizeWidth));
      setStatus('loading');
    }
  }, [src, optimizeWidth]);

  // Handle cached images
  useEffect(() => {
    if (status === 'loading' && imgRef.current?.complete) {
      if (imgRef.current.naturalWidth > 0) {
        setStatus('success');
      } else {
        setStatus('error');
        setImgSrc(BRAND_FALLBACK_IMAGE);
      }
    }
  }, [imgSrc, status]);

  const handleLoad = () => {
    if (status === 'loading') {
      setStatus('success');
      
      // Temporary Dev-Only Debug
      if (typeof window !== 'undefined' && (window as any).__IMAGE_DEBUG_MODE__) {
        console.log(`[Image Success] ${alt || src}`);
      }
    }
  };

  const handleError = () => {
    if (imgSrc !== BRAND_FALLBACK_IMAGE) {
      setImgSrc(BRAND_FALLBACK_IMAGE);
      setStatus('error');
      
      // Temporary Dev-Only Debug
      if (typeof window !== 'undefined' && (window as any).__IMAGE_DEBUG_MODE__) {
        console.error(`[Image Error] Failed to load: ${src} for alt: ${alt}`);
      }
    }
  };

  return (
    <div className={cn("relative overflow-hidden w-full h-full", className)}>
      {status === 'loading' && (
        <div className="absolute inset-0 bg-brand-lightgray animate-pulse z-10" />
      )}
      <img
        ref={imgRef}
        src={imgSrc}
        alt={alt || "Food image"}
        loading={loading}
        decoding={decoding}
        className={cn(
          "w-full h-full transition-opacity duration-300", 
          status === 'success' || status === 'error' ? "opacity-100" : "opacity-0",
          imageClassName || "object-cover"
        )}
        onLoad={handleLoad}
        onError={handleError}
        {...props}
      />
    </div>
  );
}
