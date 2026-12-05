import { StrictMode, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import type { Property, Sponsor } from '../../shared/types';
import { PropertyCard } from './components/PropertyCard';
import { SponsorBanner } from './components/SponsorBanner';
import { SearchFilters, type FilterState } from './components/SearchFilters';

const SAMPLE_PROPERTIES: Property[] = [
  {
    id: 'prop-101',
    title: 'Mid-Century Modern Villa',
    price: 1250000,
    bedrooms: 3,
    bathrooms: 2,
    squareFeet: 2100,
    imageUrl:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    imageAlt:
      'Front view of single-story mid-century home with large floor-to-ceiling windows and xeriscaped lawn',
    propertyType: 'single-family',
    address: {
      street: '1428 Elm Avenue',
      city: 'Pasadena',
      state: 'CA',
      zipCode: '91104',
    },
  },
  {
    id: 'prop-102',
    title: 'Downtown High-Rise Loft',
    price: 789000,
    bedrooms: 1,
    bathrooms: 1,
    squareFeet: 950,
    imageUrl:
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
    imageAlt:
      'Open-concept loft interior featuring exposed brick walls, concrete ceilings, and city views',
    propertyType: 'condo',
    address: {
      street: '400 South Spring St #8B',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90013',
    },
  },
  {
    id: 'prop-103',
    title: 'Craftsman Family Residence',
    price: 915000,
    bedrooms: 4,
    bathrooms: 3,
    squareFeet: 2450,
    imageUrl:
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80',
    imageAlt:
      'Two-story craftsman home with covered wood porch, tapered columns, and gabled roofline',
    propertyType: 'single-family',
    address: {
      street: '2214 Raymond Avenue',
      city: 'Long Beach',
      state: 'CA',
      zipCode: '90806',
    },
  },
];

const SAMPLE_SPONSOR: Sponsor = {
  id: 'spon-01',
  businessName: 'Pacific Coast Mortgage',
  headline: 'Lock in 30-year fixed rates under 5.8% this week only.',
  ctaText: 'Check Eligibility',
  targetUrl: 'https://example.com/rates',
  logoUrl:
    'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=100&q=80',
  logoAlt: 'Pacific Coast Mortgage geometric triangle corporate emblem',
};

const INITIAL_FILTERS: FilterState = {
  minPrice: '',
  propertyType: 'all',
};

function App() {
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);

  const filteredProperties = useMemo(() => {
    const min = filters.minPrice.trim() === '' ? null : Number(filters.minPrice);
    return SAMPLE_PROPERTIES.filter((property) => {
      if (min !== null && !Number.isNaN(min) && property.price < min) {
        return false;
      }
      if (filters.propertyType !== 'all' && property.propertyType !== filters.propertyType) {
        return false;
      }
      return true;
    });
  }, [filters]);

  return (
    <main>
      <h1>Real Estate Platform</h1>
      <SponsorBanner sponsor={SAMPLE_SPONSOR} />
      <SearchFilters
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(INITIAL_FILTERS)}
      />
      <section aria-label="Property listings">
        {filteredProperties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);