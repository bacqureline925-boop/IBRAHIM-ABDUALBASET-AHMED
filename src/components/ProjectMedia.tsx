interface ProjectMediaProps {
  src: string;
  alt: string;
  className?: string;
}

export function isVideoSrc(src: string): boolean {
  return /\.(webm|mp4)$/i.test(src);
}

export function ProjectMedia({ src, alt, className = '' }: ProjectMediaProps) {
  if (isVideoSrc(src)) {
    return (
      <video
        src={src}
        autoPlay
        loop
        muted
        playsInline
        className={`w-full h-full object-cover ${className}`}
        aria-label={alt}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
