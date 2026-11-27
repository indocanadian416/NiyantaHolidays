import { useState } from 'react';

// An image that sits on a colour gradient. If the photo fails to load,
// the gradient remains, so visitors never see a broken image icon.
export default function SmartImage({ src, alt, gradient, className = '', eager = false }) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className={`smart-img ${className}`}
      style={{ background: gradient || 'linear-gradient(135deg, #16335c, #0b1f3a)' }}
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
