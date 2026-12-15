
import Image from 'next/image';

interface Property {
  id: string;
  title: string;
  image_url?: string;
  [key: string]: any;
}

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const imageSrc =
    property.title === 'Suburban Family Home'
      ? '/images/pool-house.jpg'
      : property.image_url || '/placeholder.jpg';

  return (
    <div className="border rounded-lg p-4 shadow-sm">
      <div className="relative w-full h-48 mb-2">
        <Image
          src={imageSrc}
          alt={
            property.title === 'Suburban Family Home'
              ? 'Modern luxury pool house'
              : property.title
          }
          fill
          className="object-cover rounded-md"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>

      <h3 className="font-semibold text-lg">
        {property.title}
      </h3>
    </div>
  );
}

export default PropertyCard;
