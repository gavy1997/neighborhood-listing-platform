
'use client';

import { useMemo, useState } from 'react';
import PropertyCard from './PropertyCard';

interface PropertyAddress {
  street?: string;
  city?: string;
  state?: string;
  zip?: string;
}

interface PropertyItem {
  id: string | number;
  title?: string;
  address?: string | PropertyAddress;
  price?: number;
  bedrooms?: number;
  propertyType?: string;
  type?: string;
  imageUrl?: string;
}

function formatAddress(address?: string | PropertyAddress): string {
  if (!address) return '';

  if (typeof address === 'string') {
    return address;
  }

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
  const [minPrice, setMinPrice] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [location, setLocation] = useState('');

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const priceMatches =
        !minPrice ||
        Number(property.price ?? 0) >= Number(minPrice);

      const type = String(
        property.propertyType ?? property.type ?? ''
      ).toLowerCase();

      const typeMatches =
        !propertyType ||
        type.includes(propertyType.toLowerCase());

      const address = formatAddress(property.address).toLowerCase();

      const locationMatches =
        !location ||
        address.includes(location.toLowerCase());

      return priceMatches && typeMatches && locationMatches;
    });
  }, [properties, minPrice, propertyType, location]);

  return (
    <section>
      <div className="mb-6 grid grid-cols-1 gap-4 rounded-xl border bg-gray-50 p-4 md:grid-cols-3">

        <div>
          <label className="mb-1 block text-sm font-medium">
            Minimum Price
          </label>
          <input
            type="number"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            placeholder="Minimum price"
            className="w-full rounded-md border bg-white p-2"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            Property Type
          </label>
          <select
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="w-full rounded-md border bg-white p-2"
          >
            <option value="">All Types</option>
            <option value="Loft">Loft</option>
            <option value="House">House</option>
            <option value="Apartment">Apartment</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            Location
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="City or address"
            className="w-full rounded-md border bg-white p-2"
          />
        </div>

        <button
          type="button"
          onClick={() => {
            setMinPrice('');
            setPropertyType('');
            setLocation('');
          }}
          className="rounded-md border bg-white px-4 py-2 md:col-span-3"
        >
          Reset Filters
        </button>
      </div>

      <p className="mb-4 text-sm text-gray-600">
        Showing {filteredProperties.length} properties
      </p>

      {filteredProperties.length === 0 ? (
        <p>No matching properties found.</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {filteredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={{
                ...property,
                title: property.title ?? 'Property Listing',
                address: formatAddress(property.address),
              }}
            />
          ))}
        </div>
      )}
    </section>
  );
}
