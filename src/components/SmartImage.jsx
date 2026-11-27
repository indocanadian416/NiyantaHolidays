import { useState } from 'react';

// An image that sits on a colour gradient. If the photo fails to load,
// the gradient remains, so visitors never see a broken image icon.
export default function SmartImage({ src, alt, gradient, className = '', eager = false }) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className={`smart-img ${className}`}
      style={{ background: gradient || 'linear-gradient(135deg, #24395a, #1c2e4a)' }}
      role={failed ? 'img' : undefined}
      aria-label={failed ? alt : undefined}
    >
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
