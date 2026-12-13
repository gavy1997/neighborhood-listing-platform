import { useState } from 'react';
export function PropertyCard({ property }: { property: any }) {
  const [imgSrc, setImgSrc] = useState(property?.imageUrl || '');
  return <div><img src={imgSrc} alt={property?.imageAlt || ''} onError={() => setImgSrc('')} /></div>;
}
