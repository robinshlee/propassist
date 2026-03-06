import React from 'react';
import { Bed, Bath, Car, Building2 } from 'lucide-react';
import { PropertyWithPhotos } from '../types/property';
import { getPropertyTypeBadgeColor, getTenureBadgeColor } from '../utils/propertyHelpers';

interface PropertyCardProps {
  property: PropertyWithPhotos;
  onClick: () => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, onClick }) => {
  const coverPhoto = property.photos[0]?.photo_url;

  return (
    <button
      onClick={onClick}
      className="w-full bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
    >
      <div className="relative h-48 bg-gray-100">
        {coverPhoto ? (
          <img
            src={coverPhoto}
            alt={property.address}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Building2 size={48} className="text-gray-300" />
          </div>
        )}
        <div className="absolute top-3 right-3 flex gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getPropertyTypeBadgeColor(property.property_type)}`}>
            {property.property_type}
          </span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-900 mb-2 text-left line-clamp-2">
          {property.address}
        </h3>

        <div className="flex items-center gap-2 mb-3">
          <span className={`px-2 py-1 rounded-md text-xs font-medium border ${getTenureBadgeColor(property.tenure)}`}>
            {property.tenure}
          </span>
          <span className="text-xs text-gray-500">
            {property.city}, {property.state}
          </span>
        </div>

        <div className="flex items-center gap-4 text-gray-600">
          {property.bedrooms > 0 && (
            <div className="flex items-center gap-1">
              <Bed size={16} />
              <span className="text-sm font-medium">{property.bedrooms}</span>
            </div>
          )}
          {property.bathrooms > 0 && (
            <div className="flex items-center gap-1">
              <Bath size={16} />
              <span className="text-sm font-medium">{property.bathrooms}</span>
            </div>
          )}
          {property.parking > 0 && (
            <div className="flex items-center gap-1">
              <Car size={16} />
              <span className="text-sm font-medium">{property.parking}</span>
            </div>
          )}
        </div>

        {property.built_up_sqft && (
          <p className="text-xs text-gray-500 mt-2">
            Built-up: {property.built_up_sqft.toLocaleString()} sqft
          </p>
        )}
      </div>
    </button>
  );
};
