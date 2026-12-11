import type { FormEvent } from 'react'
import type { Filters } from '../../../shared/types'

export function SearchFilters({ onSearch }: { onSearch: (filters: Filters) => void }) {
  function apply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    onSearch({ minPrice: Number(form.get('minPrice')), propertyType: form.get('propertyType') as Filters['propertyType'] })
  }
  return (
    <form role="search" aria-label="Property search filters" className="filters" onSubmit={apply}>
      <div>
        <label htmlFor="min-price">Min Price</label>
        <select name="minPrice" id="min-price">
          <option value="0">Any price</option>
          <option value="650000">$650,000</option>
          <option value="800000">$800,000</option>
          <option value="1000000">$1,000,000</option>
        </select>
      </div>
      <div>
        <label htmlFor="property-type">Property Type</label>
        <select name="propertyType" id="property-type">
          <option value="all">All property types</option>
          <option value="single-family">Single-family</option>
          <option value="condo">Condo</option>
          <option value="townhouse">Townhouse</option>
        </select>
      </div>
      <button className="primary" type="submit">Apply filters</button>
    </form>
  )
}
