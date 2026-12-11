import { useEffect, useState } from 'react';
import {
  SearchFilters,
  type PropertyTypeFilter,
} from './components/SearchFilters';

export interface PropertyAddress {
  street?: string;
  city?: string;
  state?: string;
  zipCode?: string;
}

export interface Property {
  id: string;
  title?: string;
  price?: number;
  propertyType?: string;
  address?: string | PropertyAddress;
  neighborhood?: string;
  imageUrl?: string;
  image_url?: string;
  [key: string]: unknown;
}

function formatAddress(address: Property['address']): string {
  if (!address) {
    return '';
  }
  if (typeof address === 'string') {
    return address;
  }
  const cityStateZip = [address.city, address.state, address.zipCode]
    .filter((part): part is string => Boolean(part && part.trim()))
    .join(' ');
  return [address.street, cityStateZip]
    .filter((part): part is string => Boolean(part && part.trim()))
    .join(', ');
}

export default function App() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const [minPrice, setMinPrice] = useState<string>('');
  const [propertyType, setPropertyType] = useState<PropertyTypeFilter>('all');
  const [location, setLocation] = useState<string>('all');
  const [priceError, setPriceError] = useState<string | undefined>(undefined);

  const fetchProperties = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/properties');
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      const data: unknown = await response.json();
      const list = Array.isArray(data)
        ? data
        : Array.isArray((data as { properties?: unknown })?.properties)
          ? (data as { properties: Property[] }).properties
          : [];
      setProperties(list as Property[]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to load property listings.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void fetchProperties();
  }, []);

  const handleMinPriceChange = (value: string) => {
    setMinPrice(value);
    if (value.trim() === '') {
      setPriceError(undefined);
      return;
    }
    const parsed = Number(value);
    if (Number.isNaN(parsed) || parsed < 0) {
      setPriceError('Enter a valid non-negative minimum price.');
    } else {
      setPriceError(undefined);
    }
  };

  const handleResetFilters = () => {
    setMinPrice('');
    setPropertyType('all');
    setLocation('all');
    setPriceError(undefined);
  };

  const parsedMinPrice = minPrice.trim() === '' ? null : Number(minPrice);
  const hasValidMinPrice =
    parsedMinPrice !== null &&
    !Number.isNaN(parsedMinPrice) &&
    parsedMinPrice >= 0;

  const filteredProperties = properties.filter((property) => {
    if (hasValidMinPrice && (property.price ?? 0) < parsedMinPrice) {
      return false;
    }
    if (propertyType !== 'all' && property.propertyType !== propertyType) {
      return false;
    }
    if (location !== 'all') {
      const target = location.toLowerCase();
      const city =
        typeof property.address === 'string'
          ? property.address
          : property.address?.city ?? '';
      const neighborhood = property.neighborhood ?? '';
      if (
        !city.toLowerCase().includes(target) &&
        !neighborhood.toLowerCase().includes(target)
      ) {
        return false;
      }
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <h1 className="text-xl font-bold">Neighborhood Listings</h1>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-7xl px-4 py-6">
        <section aria-label="Filter listings" className="mb-6 space-y-3">
          <SearchFilters
            minPrice={minPrice}
            propertyType={propertyType}
            priceError={priceError}
            onMinPriceChange={handleMinPriceChange}
            onPropertyTypeChange={setPropertyType}
            onReset={handleResetFilters}
          />
          <div className="flex items-center gap-2">
            <label htmlFor="filter-location" className="text-sm font-medium">
              Location
            </label>
            <select
              id="filter-location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm"
            >
              <option value="all">All Locations</option>
              <option value="Los Angeles">Los Angeles</option>
              <option value="Pasadena">Pasadena</option>
              <option value="Long Beach">Long Beach</option>
            </select>
          </div>
        </section>

        {error && (
          <div
            role="alert"
            aria-live="assertive"
            className="my-6 rounded-lg border border-red-300 bg-red-50 p-4 text-red-900"
          >
            <h2 className="font-bold">Service Temporarily Unavailable</h2>
            <p className="mt-1 text-sm">{error}</p>
            <button
              type="button"
              onClick={() => void fetchProperties()}
              className="mt-3 rounded-md bg-red-800 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:outline-none"
            >
              Retry Connection
            </button>
          </div>
        )}

        {isLoading ? (
          <p className="py-8 text-sm text-gray-600">Loading listings...</p>
        ) : (
          <section
            aria-label="Property listings"
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProperties.map((property) => {
              const imageSrc = property.imageUrl ?? property.image_url;
              const formattedAddress = formatAddress(property.address);

              return (
                <article
                  key={property.id}
                  className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
                >
                  {imageSrc && (
                    <img
                      src={imageSrc}
                      alt={property.title ?? `Property ${property.id}`}
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                      className="mb-3 h-48 w-full rounded object-cover"
                    />
                  )}
                  <h2 className="text-base font-semibold">
                    {property.title ?? property.id}
                  </h2>
                  {formattedAddress && (
                    <p className="mt-1 text-sm text-gray-600">
                      {formattedAddress}
                    </p>
                  )}
                </article>
              );
            })}
          </section>
        )}
      </main>
    </div>
  );
}