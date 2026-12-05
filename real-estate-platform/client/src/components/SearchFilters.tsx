import type { Property } from '../../shared/types';

export type PropertyTypeFilter = 'all' | Property['propertyType'];

export interface FilterState {
  minPrice: string;
  propertyType: PropertyTypeFilter;
}

interface SearchFiltersProps {
  filters: FilterState;
  onChange: (nextFilters: FilterState) => void;
  onReset?: () => void;
}

export function SearchFilters({
  filters,
  onChange,
  onReset,
}: SearchFiltersProps) {
  const handleMinPriceChange = (value: string) => {
    onChange({
      ...filters,
      minPrice: value,
    });
  };

  const handlePropertyTypeChange = (value: string) => {
    onChange({
      ...filters,
      propertyType: value as PropertyTypeFilter,
    });
  };

  return (
    <form
      aria-label="Filter properties"
      onSubmit={(event) => event.preventDefault()}
    >
      <div>
        <label htmlFor="min-price-input">Minimum Price (USD)</label>
        <input
          id="min-price-input"
          type="number"
          min={0}
          step={10000}
          placeholder="e.g., 500000"
          value={filters.minPrice}
          onChange={(event) => handleMinPriceChange(event.target.value)}
        />
      </div>

      <div>
        <label htmlFor="property-type-select">Property Type</label>
        <select
          id="property-type-select"
          value={filters.propertyType}
          onChange={(event) => handlePropertyTypeChange(event.target.value)}
        >
          <option value="all">All Property Types</option>
          <option value="single-family">Single-Family</option>
          <option value="condo">Condo</option>
          <option value="townhouse">Townhouse</option>
        </select>
      </div>

      {onReset && (
        <button type="button" onClick={onReset}>
          Reset Filters
        </button>
      )}
    </form>
  );
}