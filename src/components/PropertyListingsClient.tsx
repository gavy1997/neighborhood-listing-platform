'use client';

import React, { useMemo, useState } from 'react';
import * as SearchFiltersModule from './SearchFilters';
import * as PropertyCardModule from './PropertyCard';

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

export default function PropertyListingsClient({ properties }: { properties: PropertyItem[] }) {
  const [minPrice, setMinPrice] = useState<string>('');
  const [propertyType, setPropertyType] = useState<string>('');
  const [location, setLocation] = useState<string>('');
  const [priceError, setPriceError] = useState<string>('');

  const handleMinPriceChange = (value: string) => {
    setMinPrice(value);
    if (value.trim() !== '' && Number.isNaN(Number(value))) {
      setPriceError('Enter a valid minimum price.');
    } else {
      setPriceError('');
    }
  };

  const handleResetFilters = () => {
    setMinPrice('');
    setPropertyType('');
    setLocation('');
    setPriceError('');
  };

  const filteredProperties = useMemo(() => {
    const trimmedMin = minPrice.trim();
    const parsedMin = Number(trimmedMin);
    const hasValidMin = trimmedMin !== '' && !Number.isNaN(parsedMin);

    return properties.filter((property) => {
      const matchesMinPrice = !hasValidMin || Number(property.price ?? 0) >= parsedMin;

      const rawType = String(property.propertyType ?? property.type ?? '').toLowerCase();
      const matchesType =
        !propertyType.trim() || rawType.includes(propertyType.trim().toLowerCase());

      const formattedLoc = formatAddress(property.address).toLowerCase();
      const matchesLocation =
        !location.trim() || formattedLoc.includes(location.trim().toLowerCase());

      return matchesMinPrice && matchesType && matchesLocation;
    });
  }, [properties, minPrice, propertyType, location]);

  const SearchFiltersComp = (
    SearchFiltersModule as unknown as {
      SearchFilters?: React.ComponentType<Record<string, unknown>>;
      default?: React.ComponentType<Record<string, unknown>>;
    }
  ).SearchFilters ??
    (
      SearchFiltersModule as unknown as {
        default?: React.ComponentType<Record<string, unknown>>;
      }
    ).default;

  const PropertyCardComp = (
    PropertyCardModule as unknown as {
      default?: React.ComponentType<Record<string, unknown>>;
      PropertyCard?: React.ComponentType<Record<string, unknown>>;
    }
  ).default ??
    (
      PropertyCardModule as unknown as {
        PropertyCard?: React.ComponentType<Record<string, unknown>>;
      }
    ).PropertyCard;

  return (
    <>
      {SearchFiltersComp ? (
        <SearchFiltersComp
          minPrice={minPrice}
          onMinPriceChange={handleMinPriceChange}
          propertyType={propertyType}
          onPropertyTypeChange={setPropertyType}
          location={location}
          onLocationChange={setLocation}
          priceError={priceError}
          onResetFilters={handleResetFilters}
        />
      ) : null}

      <section aria-label="Filter Controls" className="mb-6 flex flex-wrap gap-3">
        <div>
  <label htmlFor="filter-controls-location-select" className="mr-2 font-medium">
    Location
  </label>
  <select
    id="filter-controls-location-select"
    value=""
    onChange={(e) => setLocation(e.target.value)}
    className="rounded border px-3 py-1.5"
  >
    <option value="">All Locations</option>
  </select>
</div>
        <div>
          <label htmlFor="property-type-select" className="block text-sm font-medium">
            Property Type
          </label>
          <select
            id="property-type-select"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="rounded border px-3 py-1.5"
          >
            <option value="">All Types</option>
            <option value="Loft">Loft</option>
            <option value="House">House</option>
            <option value="Apartment">Apartment</option>
          </select>
        </div>

        <div>
          <label htmlFor="location-select" className="block text-sm font-medium">
            Location
          </label>
          <select
            id="location-select"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="rounded border px-3 py-1.5"
          >
            <option value="">All Locations</option>
            <option value="Cityville">Cityville</option>
            <option value="Seaside">Seaside</option>
          </select>
        </div>

        <div className="flex items-end">
          <button
            type="button"
            onClick={handleResetFilters}
            className="rounded border bg-gray-100 px-3 py-1.5 text-sm font-medium"
          >
            Reset Filters
          </button>
        </div>
      </section>

      {filteredProperties.length === 0 ? (
        <p>No matching properties found.</p>
      ) : (
        <div className="space-y-4">
          {filteredProperties.map((property) => {
            const addrText = formatAddress(property.address);
            return (
              <div key={property.id} className="rounded border p-4">
                {property.imageUrl ? (
                  <img
                    src={property.imageUrl}
                    alt={property.title ?? `Property ${property.id}`}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                    className="mb-3 h-48 w-full rounded object-cover"
                  />
                ) : null}

                {PropertyCardComp ? (
                  <PropertyCardComp property={property} />
                ) : (
                  <div>
                    <h2 className="text-lg font-semibold">
                      {property.title ?? `Property ${property.id}`}
                    </h2>
                    {addrText ? <p className="text-sm">{addrText}</p> : null}
                    {typeof property.price === 'number' ? (
                      <p className="text-sm font-medium">${property.price.toLocaleString()}</p>
                    ) : null}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}