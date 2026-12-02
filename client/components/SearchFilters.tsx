import type { PropertyType } from '../../../shared/types';

export type PropertyTypeFilter = 'all' | PropertyType;

interface SearchFiltersProps {
  minPrice: string;
  propertyType: PropertyTypeFilter;
  priceError?: string;
  onMinPriceChange: (value: string) => void;
  onPropertyTypeChange: (value: PropertyTypeFilter) => void;
  onReset: () => void;
}

export function SearchFilters({
  minPrice,
  propertyType,
  priceError,
  onMinPriceChange,
  onPropertyTypeChange,
  onReset,
}: SearchFiltersProps) {
  return (
    <form
      role="search"
      aria-label="Filter properties"
      onSubmit={(e) => e.preventDefault()}
      className="rounded-xl border border-slate-300 bg-white p-4 shadow-sm"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:items-end">
        <div>
          <label
            htmlFor="filter-min-price"
            className="block text-sm font-semibold text-slate-900"
          >
            Minimum Price ($)
          </label>
          <input
            id="filter-min-price"
            name="minPrice"
            type="number"
            min="0"
            step="10000"
            placeholder="e.g. 500000"
            value={minPrice}
            onChange={(e) => onMinPriceChange(e.target.value)}
            aria-invalid={Boolean(priceError)}
            aria-describedby={priceError ? 'min-price-error' : undefined}
            className="mt-1 block w-full rounded-lg border border-slate-400 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          />
          {priceError && (
            <p
              id="min-price-error"
              role="alert"
              className="mt-1 text-xs font-semibold text-red-700"
            >
              {priceError}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="filter-property-type"
            className="block text-sm font-semibold text-slate-900"
          >
            Property Type
          </label>
          <select
            id="filter-property-type"
            name="propertyType"
            value={propertyType}
            onChange={(e) =>
              onPropertyTypeChange(e.target.value as PropertyTypeFilter)
            }
            className="mt-1 block w-full rounded-lg border border-slate-400 bg-white px-3 py-2 text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            <option value="all">All Property Types</option>
            <option value="single-family">Single-Family Home</option>
            <option value="condo">Condo</option>
            <option value="townhouse">Townhouse</option>
          </select>
        </div>

        <div>
          <button
            type="button"
            onClick={onReset}
            className="w-full rounded-lg border border-slate-400 bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:w-auto"
          >
            Reset Filters
          </button>
        </div>
      </div>
    </form>
  );
}