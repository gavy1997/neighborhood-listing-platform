import { useState } from 'react';

const FALLBACK_IMAGE_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'%3E%3Crect fill='%23e2e8f0' width='800' height='450'/%3E%3Ctext fill='%23475569' font-family='sans-serif' font-size='24' x='50%25' y='50%25' text-anchor='middle' dominant-baseline='middle'%3EProperty Photo Unavailable%3C/text%3E%3C/svg%3E";

export function PropertyCard({ property }: { property: any }) {
  const [imgSrc, setImgSrc] = useState(property?.imageUrl || FALLBACK_IMAGE_SVG);

  return (
    <div>
      <img
        src={imgSrc}
        alt={property?.imageAlt || 'Property listing'}
        onError={() => setImgSrc(FALLBACK_IMAGE_SVG)}
        className="h-full w-full object-cover"
        loading="lazy"
      />
    </div>
  );
}