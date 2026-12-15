
'use client';

interface SearchFiltersProps {
  maxPrice: string;
  onMaxPriceChange: (value: string) => void;
  propertyType: string;
  onPropertyTypeChange: (value: string) => void;
  location: string;
  onLocationChange: (value: string) => void;
  locations: string[];
  onResetFilters: () => void;
}

export function SearchFilters({
  maxPrice,
  onMaxPriceChange,
  propertyType,
  onPropertyTypeChange,
  location,
  onLocationChange,
  locations,
  onResetFilters,
}: SearchFiltersProps) {
  return (
    <section className="mb-6 rounded-lg border bg-gray-50 p-4">
      <h2 className="mb-4 text-lg font-semibold">
        Search and Filter Properties
      </h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">

        <div>
          <label className="mb-1 block text-sm font-medium">
            Location
          </label>
          <select
            value={location}
            onChange={(e) => onLocationChange(e.target.value)}
            className="w-full rounded-md border bg-white p-2"
          >
            <option value="">All Locations</option>
            {locations.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            Maximum Price ($)
          </label>
          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(e.target.value)}
            placeholder="Any Price"
            className="w-full rounded-md border bg-white p-2"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            Property Type
          </label>
          <select
            value={propertyType}
            onChange={(e) => onPropertyTypeChange(e.target.value)}
            className="w-full rounded-md border bg-white p-2"
          >
            <option value="">All Types</option>
            <option value="Loft">Loft</option>
            <option value="House">House</option>
            <option value="Apartment">Apartment</option>
          </select>
        </div>

        <div className="flex items-end">
          <button
            type="button"
            onClick={onResetFilters}
            className="w-full rounded-md border bg-white px-4 py-2 font-medium hover:bg-gray-100"
          >
            Reset Filters
          </button>
        </div>

      </div>
    </section>
  );
}

export default SearchFilters;
