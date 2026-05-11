// components/optimized-image.tsx
import React from "react";

interface OptimizedImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  mobileSrc?: string;
  mobileWidth?: number;
  mobileHeight?: number;
  className?: string;
  priority?: boolean;
  breakpoint?: string;
}

const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  width,
  height,
  mobileSrc,
  mobileWidth,
  mobileHeight,
  className = "",
  priority = false,
  breakpoint = "768px",
}) => {
  if (mobileSrc) {
    return (
      <picture className={className}>
        <source media={`(max-width: ${breakpoint})`} srcSet={mobileSrc} />
        <img
          src={src}
          alt={alt}
          width={mobileWidth}
          height={mobileHeight}
          decoding={priority ? "sync" : "async"}
          fetchPriority={priority ? "high" : "auto"}
          loading={priority ? "eager" : "lazy"}
          style={{
            width: "100%",
            height: "auto",
          }}
        />
      </picture>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      loading={priority ? "eager" : "lazy"}
      style={{
        width: "100%",
        height: "auto",
        aspectRatio: `${width}/${height}`,
      }}
    />
  );
};

export { OptimizedImage };
