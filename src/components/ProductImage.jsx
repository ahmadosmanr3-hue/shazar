import { useState } from 'react';

export default function ProductImage({ src, alt, className = '' }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden bg-shazar-coffee/20">
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-shazar-coffee/30 via-shazar-mocha/20 to-shazar-coffee/30" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-all duration-700 ${loaded ? 'scale-100 opacity-100 blur-0' : 'scale-105 opacity-0 blur-sm'} ${className}`}
      />
    </div>
  );
}
