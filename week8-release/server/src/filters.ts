import { propertyTypes, type Filters, type PropertyType } from '../../shared/types.js'

export function parseFilters(query: Record<string, unknown>): Filters | string {
  const { minPrice = '', propertyType = 'all' } = query
  if (typeof minPrice !== 'string' || !/^[0-9]*$/.test(minPrice)
      || Number(minPrice) > 100_000_000) {
    return 'Invalid minPrice parameter.'
  }
  if (typeof propertyType !== 'string' || (propertyType !== 'all'
      && !propertyTypes.includes(propertyType as PropertyType))) {
    return 'Invalid propertyType parameter.'
  }
  return { minPrice: Number(minPrice), propertyType: propertyType as Filters['propertyType'] }
}
