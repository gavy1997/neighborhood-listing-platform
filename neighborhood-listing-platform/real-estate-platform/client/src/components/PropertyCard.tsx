import type { Property } from '../../shared/types';

interface PropertyCardProps {
  property: Property;
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);

const formatPropertyType = (type: Property['propertyType']) => {
  switch (type) {
    case 'single-family':
      return 'Single-Family';
    case 'condo':
      return 'Condo';
    case 'townhouse':
      return 'Townhouse';
  }
};

export function PropertyCard({ property }: PropertyCardProps) {
  const fullAddress = `${property.address.street}, ${property.address.city}, ${property.address.state} ${property.address.zipCode}`;

  return (
    <article aria-label={property.title}>
      <img src={property.imageUrl} alt={property.imageAlt} />
      <div>
        <span>{formatPropertyType(property.propertyType)}</span>
        <p aria-label="Listing price">{formatPrice(property.price)}</p>
        <h2>{property.title}</h2>
        <p>{fullAddress}</p>
        <dl>
          <div>
            <dt>Bedrooms</dt>
            <dd>{property.bedrooms}</dd>
          </div>
          <div>
            <dt>Bathrooms</dt>
            <dd>{property.bathrooms}</dd>
          </div>
          <div>
            <dt>Square Feet</dt>
            <dd>{property.squareFeet.toLocaleString('en-US')}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}