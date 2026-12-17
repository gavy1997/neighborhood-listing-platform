
import Image from 'next/image';

interface Property {
  id: string | number;
  title: string;
  address?: string;
  price?: number;
  bedrooms?: number;
  propertyType?: string;
  type?: string;
  imageUrl?: string;
}

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <article className="overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-lg">
      <div className="relative h-56 w-full bg-gray-100">
        {property.imageUrl ? (
          <Image
            src={property.imageUrl}
            alt={property.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-500">
            Property image unavailable
          </div>
        )}
      </div>

      <div className="space-y-2 p-4">
        <h3 className="text-lg font-bold text-gray-900">
          {property.title}
        </h3>

        {typeof property.price === 'number' && (
          <p className="text-xl font-bold text-blue-700">
            ${property.price.toLocaleString('en-US')}
        </p>
        )}

        <div className="flex flex-wrap gap-3 text-sm text-gray-600">
          {property.bedrooms !== undefined && (
            <span>{property.bedrooms} Bedrooms</span>
          )}
          <span>{property.propertyType ?? property.type ?? 'Property'}</span>
        </div>

        {property.address && (
          <p className="border-t pt-3 text-sm text-gray-500">
            {property.address}
          </p>
        )}
      </div>
    </article>
  );
}
'use client';

import { useState } from 'react';
import Image from 'next/image';

interface Property {
  id: string | number;
  title: string;
  address?: string;
  price?: number;
  bedrooms?: number;
  propertyType?: string;
  type?: string;
  imageUrl?: string;
}

const FALLBACK_IMAGE = '/images/suburban.jpg';

export default function PropertyCard({ property }: { property: Property }) {
  const [imgSrc, setImgSrc] = useState(property.imageUrl || FALLBACK_IMAGE);

  return (
    <article className="overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-lg">
      <div className="relative h-56 w-full bg-gray-100">
        <Image
          src={imgSrc}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
          onError={() => {
            if (imgSrc !== FALLBACK_IMAGE) {
              setImgSrc(FALLBACK_IMAGE);
            }
          }}
        />
      </div>

      <div className="space-y-2 p-4">
        <h3 className="text-lg font-bold text-gray-900">
          {property.title}
        </h3>

        {typeof property.price === 'number' && (
          <p className="text-xl font-bold text-blue-700">
            ${property.price.toLocaleString('en-US')}
          </p>
        )}

        <div className="flex flex-wrap gap-3 text-sm text-gray-600">
          {property.bedrooms !== undefined && (
            <span>{property.bedrooms} Bedrooms</span>
          )}
          <span>{property.propertyType ?? property.type ?? 'Property'}</span>
        </div>

        {property.address && (
          <p className="border-t pt-3 text-sm text-gray-500">
            {property.address}
          </p>
        )}
      </div>
    </article>
  );
}
