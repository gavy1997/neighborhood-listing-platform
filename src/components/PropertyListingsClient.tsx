'use client';

import React, { useMemo, useState } from 'react';
import SearchFilters from './SearchFilters';
import PropertyCard from './PropertyCard';

export interface PropertyAddress {
  street?: string;
  city?: string;
  state?: string;
  zip?: string;
}

export interface PropertyItem {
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
  if (typeof address === 'string') return address;

  return [address.street, address.city, address.state, address.zip]
    .filter(Boolean)
    .join(', ');
}

export default function PropertyListingsClient({
  properties,
}: {
  properties: PropertyItem[];
}) {
  const [maxPrice, setMaxPrice] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [location, setLocation] = useState('');

  const locations = useMemo(() => {
    return Array.from(
      new Set(
        properties
          .map((property) => {
            if (typeof property.address === 'string') {
              return property.address.split(',').at(-2)?.trim();
            }
            return property.address?.city;
          })
          .filter((city): city is string => Boolean(city))
      )
    );
  }, [properties]);

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const price = Number(property.price ?? 0);

      const matchesPrice =
        !maxPrice || price <= Number(maxPrice);

      const type = String(
        property.propertyType ?? property.type ?? ''
      ).toLowerCase();

      const matchesType =
        !propertyType || type === propertyType.toLowerCase();

      const address = formatAddress(property.address).toLowerCase();

      const matchesLocation =
        !location || address.includes(location.toLowerCase());

      return matchesPrice && matchesType && matchesLocation;
    });
  }, [properties, maxPrice, propertyType, location]);

  const handleReset = () => {
    setMaxPrice('');
    setPropertyType('');
    setLocation('');
  };

  return (
    <section>
      <SearchFilters
        maxPrice={maxPrice}
        onMaxPriceChange={setMaxPrice}
        propertyType={propertyType}
        onPropertyTypeChange={setPropertyType}
        location={location}
        onLocationChange={setLocation}
        locations={locations}
        onResetFilters={handleReset}
      />

      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold">
          Available Properties
        </h2>
        <span className="text-sm text-gray-600">
          {filteredProperties.length} properties found
        </span>
      </div>

      {filteredProperties.length === 0 ? (
        <div className="rounded-lg border bg-gray-50 p-8 text-center">
          <h3 className="font-semibold text-gray-800">
            No properties found
          </h3>
          <p className="mt-2 text-sm text-gray-600">
            Try changing your search filters.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-4 rounded-md bg-blue-600 px-4 py-2 text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={{
                ...property,
                title: property.title ?? `Property ${property.id}`,
                address: formatAddress(property.address),
              }}
            />
          ))}
        </div>
      )}
    </section>
  );
}
