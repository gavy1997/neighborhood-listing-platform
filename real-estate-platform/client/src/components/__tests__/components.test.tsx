import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import type { Property, Sponsor } from '../../../../shared/types';
import { PropertyCard } from '../PropertyCard';
import { SponsorBanner } from '../SponsorBanner';
import { SearchFilters, type FilterState } from '../SearchFilters';

const mockProperty: Property = {
  id: 'prop-101',
  title: 'Mid-Century Modern Villa',
  price: 1250000,
  bedrooms: 3,
  bathrooms: 2,
  squareFeet: 2100,
  imageUrl: 'https://example.com/home.jpg',
  imageAlt: 'Front view of single-story mid-century home',
  propertyType: 'single-family',
  address: {
    street: '1428 Elm Avenue',
    city: 'Pasadena',
    state: 'CA',
    zipCode: '91104',
  },
};

const mockSponsor: Sponsor = {
  id: 'spon-01',
  businessName: 'Pacific Coast Mortgage',
  headline: 'Lock in 30-year fixed rates under 5.8% this week only.',
  ctaText: 'Check Eligibility',
  targetUrl: 'https://example.com/rates',
  logoUrl: 'https://example.com/logo.png',
  logoAlt: 'Pacific Coast Mortgage corporate emblem',
};

describe('Week 2 Accessible UI Components', () => {
  it('PropertyCard renders property details, formatted price, and image alt text', () => {
    render(<PropertyCard property={mockProperty} />);

    expect(screen.getByRole('article', { name: 'Mid-Century Modern Villa' })).toBeInTheDocument();
    expect(screen.getByText('$1,250,000')).toBeInTheDocument();
    expect(screen.getByText('1428 Elm Avenue, Pasadena, CA 91104')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('2,100')).toBeInTheDocument();
    expect(screen.getByAltText('Front view of single-story mid-century home')).toBeInTheDocument();
  });

  it('SponsorBanner renders sponsor label, logo alt text, headline, and link', () => {
    render(<SponsorBanner sponsor={mockSponsor} />);

    expect(screen.getByRole('complementary', { name: 'Sponsored by Pacific Coast Mortgage' })).toBeInTheDocument();
    expect(screen.getByText('Sponsored')).toBeInTheDocument();
    expect(screen.getByAltText('Pacific Coast Mortgage corporate emblem')).toBeInTheDocument();
    expect(screen.getByText('Lock in 30-year fixed rates under 5.8% this week only.')).toBeInTheDocument();

    const link = screen.getByRole('link', { name: 'Check Eligibility from Pacific Coast Mortgage' });
    expect(link).toHaveAttribute('href', 'https://example.com/rates');
  });

  it('SearchFilters updates minPrice and propertyType and calls onReset', () => {
    const onChange = vi.fn();
    const onReset = vi.fn();
    const filters: FilterState = { minPrice: '', propertyType: 'all' };

    render(<SearchFilters filters={filters} onChange={onChange} onReset={onReset} />);

    const priceInput = screen.getByLabelText('Minimum Price (USD)');
    fireEvent.change(priceInput, { target: { value: '800000' } });
    expect(onChange).toHaveBeenCalledWith({ minPrice: '800000', propertyType: 'all' });

    const typeSelect = screen.getByLabelText('Property Type');
    fireEvent.change(typeSelect, { target: { value: 'condo' } });
    expect(onChange).toHaveBeenCalledWith({ minPrice: '', propertyType: 'condo' });

    const resetButton = screen.getByRole('button', { name: 'Reset Filters' });
    fireEvent.click(resetButton);
    expect(onReset).toHaveBeenCalledTimes(1);
  });
});