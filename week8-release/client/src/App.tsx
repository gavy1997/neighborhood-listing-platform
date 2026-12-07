import { useEffect, useState } from 'react'
import type { Filters, Property, Sponsor } from '../../shared/types'
import { PropertyCard } from './components/PropertyCard'
import { SearchFilters } from './components/SearchFilters'
import { SponsorBanner } from './components/SponsorBanner'

const initial: Filters = { minPrice: 0, propertyType: 'all' }

function readFavorites(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem('oakridge-residences:favorites') ?? '[]')
    return Array.isArray(saved) ? saved.filter((id): id is string => typeof id === 'string') : []
  } catch {
    return []
  }
}

async function readJson<T>(url: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error('Request failed')
  return response.json() as Promise<T>
}

export function App() {
  const [request, setRequest] = useState({ filters: initial })
  const [result, setResult] = useState<{ request: typeof request; properties: Property[] | null; sponsor: Sponsor | null }>()
  const [favorites, setFavorites] = useState(readFavorites)
  const loading = result?.request !== request
  const properties = loading ? undefined : result.properties

  useEffect(() => {
    const abort = new AbortController()
    const query = new URLSearchParams({ minPrice: String(request.filters.minPrice), propertyType: request.filters.propertyType })
    void Promise.allSettled([
      readJson<Property[]>(`/api/properties?${query}`, abort.signal),
      readJson<Sponsor | null>('/api/sponsors', abort.signal),
    ]).then(([listings, sponsor]) => {
      if (!abort.signal.aborted) {
        setResult({
          request,
          properties: listings.status === 'fulfilled' ? listings.value : null,
          sponsor: sponsor.status === 'fulfilled' ? sponsor.value : null,
        })
      }
    })
    return () => abort.abort()
  }, [request])

  useEffect(() => {
    try { localStorage.setItem('oakridge-residences:favorites', JSON.stringify(favorites)) } catch { /* Memory-only when storage is unavailable. */ }
  }, [favorites])

  function toggleFavorite(id: string) {
    setFavorites(current => current.includes(id) ? current.filter(value => value !== id) : [...current, id])
  }

  return (
    <>
      <a href="#main" className="skip">Skip to listings</a>
      <header className="masthead"><div className="wrap"><strong>Oakridge Residences</strong><span>Pasadena &amp; Altadena</span></div></header>
      <main id="main" tabIndex={-1} className="wrap">
        <h1>Featured Real Estate</h1>
        <p className="intro">Explore sample listings in Pasadena and Altadena.</p>
        <SearchFilters onSearch={filters => setRequest({ filters })} />
        {!loading && result.sponsor && <SponsorBanner sponsor={result.sponsor} />}
        <section aria-labelledby="results-title">
          <h2 id="results-title">Property listings</h2>
          <p role="status" aria-live="polite">
            {loading ? 'Loading property listings…' : properties ? `Showing ${properties.length} matching ${properties.length === 1 ? 'property' : 'properties'}.` : ''}
          </p>
          {properties === null && (
            <div className="error">
              <p role="alert">Service Temporarily Unavailable. Try again to reload the listings.</p>
              <button type="button" onClick={() => setRequest({ filters: request.filters })}>Retry listings</button>
            </div>
          )}
          {properties?.length === 0 && <p>Try a lower minimum price or a different property type.</p>}
          <div className="grid">
            {properties?.map(property => (
              <PropertyCard key={property.id} property={property} saved={favorites.includes(property.id)} onToggle={() => toggleFavorite(property.id)} />
            ))}
          </div>
        </section>
      </main>
      <footer className="wrap">CIS 3610 course demonstration · Sample properties and demonstration sponsor</footer>
    </>
  )
}
