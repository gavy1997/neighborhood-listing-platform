
import PropertyListingsClient, {
  type PropertyItem,
} from '../components/PropertyListingsClient';

import SponsorBanner from '../components/SponsorBanner';

const sampleProperties: PropertyItem[] = [
  {
    id: 1,
    title: 'Modern Downtown Loft',
    address: '123 Main St, Suite 4B, Cityville',
    price: 2400,
    bedrooms: 2,
    propertyType: 'Loft',
    imageUrl: '/images/loft.jpg',
  },
  {
    id: 2,
    title: 'Seaside Cottage',
    address: {
      street: '45 Ocean Ave',
      city: 'Seaside',
      state: 'CA',
      zip: '90001',
    },
    price: 3200,
    bedrooms: 3,
    propertyType: 'House',
    imageUrl: '/images/cottage.jpg',
  },
  {
    id: 3,
    title: 'Suburban Family Home',
    address: {
      street: '789 Maple Dr',
      city: 'Suburbia',
      state: 'CA',
      zip: '90002',
    },
    price: 2800,
    bedrooms: 4,
    propertyType: 'House',
    imageUrl: '/images/suburban.jpg',
  },
  {
    id: 4,
    title: 'Sunny Pool House',
    address: {
      street: '101 Palm Way',
      city: 'Cityville',
      state: 'CA',
      zip: '90003',
    },
    price: 3600,
    bedrooms: 3,
    propertyType: 'House',
    imageUrl: '/images/pool-house.jpg',
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto max-w-7xl p-6">
      <h1 className="mb-6 text-3xl font-bold">
        Property Listings
      </h1>

      <PropertyListingsClient properties={sampleProperties} />

      <div className="mt-10">
        <SponsorBanner
          propertyId={String(sampleProperties[0].id)}
          targetZip="90001"
        />
      </div>
    </main>
  );
}
