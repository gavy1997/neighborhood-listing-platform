import { useState } from 'react'
import type { Property } from '../../../shared/types'

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

export function PropertyCard({ property, saved, onToggle }: {
  property: Property
  saved: boolean
  onToggle: () => void
}) {
  const [failedImage, setFailedImage] = useState<string | undefined>()
  const unavailable = failedImage === property.imageUrl
  return (
    <article className="property" aria-labelledby={`heading-${property.id}`}>
      <div className="media">
        {unavailable ? (
          <div className="fallback" role="img" aria-label={`Property Photo Unavailable. ${property.imageAlt}`}>
            <span aria-hidden="true">Property Photo Unavailable</span>
          </div>
        ) : (
          <img src={property.imageUrl} onError={() => setFailedImage(property.imageUrl)} alt={property.imageAlt} decoding="async" width="640" height="360" />
        )}
      </div>
      <div className="property-content">
        <p className="price">{currency.format(property.price)}</p>
        <h3 id={`heading-${property.id}`}>{property.title}</h3>
        <p>{property.address.street}, {property.address.city}, {property.address.state} {property.address.zipCode}</p>
        <ul className="facts" aria-label="Property facts">
          <li>{property.bedrooms} beds</li>
          <li>{property.bathrooms} baths</li>
          <li>{property.squareFeet.toLocaleString('en-US')} sqft</li>
        </ul>
        <button type="button" aria-pressed={saved} aria-label={`Save ${property.address.street} to favorites`} onClick={onToggle}>
          <span aria-hidden="true">{saved ? '♥ Saved' : '♡ Save'}</span>
        </button>
      </div>
    </article>
  )
}
