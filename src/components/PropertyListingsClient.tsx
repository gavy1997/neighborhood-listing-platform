
'use client';

import { useMemo, useState } from 'react';
import PropertyCard from './PropertyCard';

export interface PropertyItem {
  id: string | number;
  title: string;
  address?: string | {
    street?: string;
    city?: string;
    state?: string;
    zip?: string;
  };
  price?: number;
  bedrooms?: number;
  propertyType?: string;
  type?: string;
  imageUrl?: string;
}

function formatAddress(address: PropertyItem['address']) {
  if (!address) return '';
  if (typeof address === 'string') return address;

  return [
    address.street,
    address.city,
    address.state,
    address.zip,
  ].filter(Boolean).join(', ');
}

export default function PropertyListingsClient({
  properties,
}: {
  properties: PropertyItem[];
}) {
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [minPrice, setMinPrice] = useState('');

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const address = formatAddress(property.address).toLowerCase();

      const matchesLocation =
        !location || address.includes(location.toLowerCase());

      const matchesType =
        !propertyType ||
        (property.propertyType ?? property.type ?? '')
          .toLowerCase().includes(propertyType.toLowerCase());

      const matchesPrice =
        !minPrice || (property.price ?? 0) >= Number(minPrice);

      return matchesLocation && matchesType && matchesPrice;
    });
  }, [properties, location, propertyType, minPrice]);

  return (
    <section>
      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="rounded-lg border p-3"
        >
          <option value="">All Locations</option>
          <option value="Cityville">Cityville</option>
          <option value="Seaside">Seaside</option>
          <option value="Suburbia">Suburbia</option>
        </select>

        <select
          value={propertyType}
          onChange={(e) => setPropertyType(e.target.value)}
          className="rounded-lg border p-3"
        >
          <option value="">All Property Types</option>
          <option value="Loft">Loft</option>
          <option value="House">House</option>
          <option value="Apartment">Apartment</option>
        </select>

        <select
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          className="rounded-lg border p-3"
        >
          <option value="">Any Minimum Price</option>
          <option value="2000">$2,000+</option>
          <option value="2500">$2,500+</option>
          <option value="3000">$3,000+</option>
        </select>
      </div>

      <button
        onClick={() => {
          setLocation('');
          setPropertyType('');
          setMinPrice('');
        }}
        className="mb-6 rounded-lg border px-4 py-2"
      >
        Reset Filters
      </button>

      {filteredProperties.length === 0 ? (
        <p>No matching properties found.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProperties.map((property) => (
            <div key={property.id}>
              <PropertyCard
                property={{
                  ...property,
                  address: formatAddress(property.address),
                }}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
