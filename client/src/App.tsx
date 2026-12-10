import { useEffect, useState } from 'react';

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

  const fetchProperties = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const baseUrl =
        (import.meta as unknown as { env?: { VITE_API_BASE_URL?: string } }).env
          ?.VITE_API_BASE_URL ?? '';
      const res = await fetch(`${baseUrl}/api/properties`);
      if (!res.ok) {
        throw new Error(`Server responded with status ${res.status}`);
      }
      const data: unknown = await res.json();
      setProperties(Array.isArray(data) ? (data as Property[]) : []);
    } catch {
      setError(
        'Unable to load property listings right now. Our database may be temporarily offline.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void fetchProperties();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <h1 className="text-xl font-bold">Neighborhood Listings</h1>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-7xl px-4 py-6">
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
            {properties.map((property) => {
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