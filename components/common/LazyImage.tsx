
import React, { useState, useEffect, useRef } from 'react';

interface LazyImageProps {
  src: string;
  placeholderSrc?: string;
  alt: string;
  className?: string; // class for the container
  imageClassName?: string; // class for the img itself
  style?: React.CSSProperties;
}

const LazyImage: React.FC<LazyImageProps> = ({ src, placeholderSrc, alt, className, imageClassName, style }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(placeholderSrc || 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let observer: IntersectionObserver;

    if (containerRef.current) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const highResImage = new Image();
              highResImage.src = src;
              highResImage.onload = () => {
                setCurrentSrc(src);
                setIsLoaded(true);
              };
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '200px' } // Load images 200px before they enter the viewport
      );
      observer.observe(containerRef.current);
    }

    return () => {
      if (observer && containerRef.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(containerRef.current);
      }
    };
  }, [src]);
  
  const hasPlaceholder = !!placeholderSrc;

  return (
    <div
      ref={containerRef}
      style={style}
      className={`relative overflow-hidden ${!hasPlaceholder && !isLoaded ? 'bg-gray-200 animate-pulse' : ''} ${className || ''}`}
    >
      <img
        src={currentSrc}
        alt={alt}
        className={`transition-all duration-500 hover:scale-105 ${imageClassName || 'w-full h-full object-cover'} ${isLoaded && hasPlaceholder ? 'scale-100 blur-0' : (hasPlaceholder ? 'scale-110 blur-md' : '')} ${isLoaded ? 'opacity-100' : (hasPlaceholder ? 'opacity-100' : 'opacity-0')}`}
        loading="lazy"
      />
    </div>
  );
};

export default LazyImage;
