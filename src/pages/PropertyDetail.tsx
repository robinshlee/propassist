import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useProperties } from '../hooks/useProperties';
import { ArrowLeft, Edit, Trash2, Bed, Bath, Car, Maximize, FileText, ChevronLeft, ChevronRight, Building2 } from 'lucide-react';
import { getPropertyTypeBadgeColor, getTenureBadgeColor } from '../utils/propertyHelpers';

export const PropertyDetail: React.FC = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { properties, deleteProperty } = useProperties(user?.id);

  const property = properties.find(p => p.id === id);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  if (!property) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Property not found</p>
      </div>
    );
  }

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteProperty(property.id);
      navigate('/properties');
    } catch (error) {
      console.error('Failed to delete property:', error);
      alert('Failed to delete property. Please try again.');
      setDeleting(false);
    }
  };

  const nextPhoto = () => {
    setCurrentPhotoIndex((prev) => 
      prev === property.photos.length - 1 ? 0 : prev + 1
    );
  };

  const prevPhoto = () => {
    setCurrentPhotoIndex((prev) => 
      prev === 0 ? property.photos.length - 1 : prev - 1
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative">
        {property.photos.length > 0 ? (
          <div className="relative h-80 bg-gray-900">
            <img
              src={property.photos[currentPhotoIndex].photo_url}
              alt={property.address}
              className="w-full h-full object-cover"
            />
            
            {property.photos.length > 1 && (
              <>
                <button
                  onClick={prevPhoto}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={nextPhoto}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                >
                  <ChevronRight size={24} />
                </button>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                  {currentPhotoIndex + 1} / {property.photos.length}
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="h-80 bg-gray-200 flex items-center justify-center">
            <Building2 size={64} className="text-gray-400" />
          </div>
        )}

        <button
          onClick={() => navigate('/properties')}
          className="absolute top-6 left-6 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>

        <button
          onClick={() => navigate(`/properties/edit/${property.id}`)}
          className="absolute top-6 right-16 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
        >
          <Edit size={20} />
        </button>

        <button
          onClick={() => setShowDeleteConfirm(true)}
          className="absolute top-6 right-6 bg-red-500/90 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
        >
          <Trash2 size={20} />
        </button>
      </div>

      <div className="px-6 py-6 space-y-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex gap-2 mb-3">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getPropertyTypeBadgeColor(property.property_type)}`}>
              {property.property_type}
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getTenureBadgeColor(property.tenure)}`}>
              {property.tenure}
            </span>
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {property.address}
          </h1>
          <p className="text-gray-600">
            {property.city}, {property.state} {property.postcode}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-lg font-bold text-[#1A3C5E] mb-4">Property Features</h2>

          <div className="grid grid-cols-3 gap-4 mb-6">
            {property.bedrooms > 0 && (
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Bed size={24} className="text-blue-600" />
                </div>
                <p className="text-2xl font-bold text-gray-900">{property.bedrooms}</p>
                <p className="text-xs text-gray-600">Bedrooms</p>
              </div>
            )}

            {property.bathrooms > 0 && (
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Bath size={24} className="text-blue-600" />
                </div>
                <p className="text-2xl font-bold text-gray-900">{property.bathrooms}</p>
                <p className="text-xs text-gray-600">Bathrooms</p>
              </div>
            )}

            {property.parking > 0 && (
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Car size={24} className="text-blue-600" />
                </div>
                <p className="text-2xl font-bold text-gray-900">{property.parking}</p>
                <p className="text-xs text-gray-600">Parking</p>
              </div>
            )}
          </div>

          <div className="space-y-3 border-t border-gray-200 pt-4">
            {property.built_up_sqft && (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Maximize size={16} className="text-gray-500" />
                  <span className="text-sm text-gray-600">Built-up Area</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {property.built_up_sqft.toLocaleString()} sqft
                </span>
              </div>
            )}

            {property.land_area_sqft && (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Maximize size={16} className="text-gray-500" />
                  <span className="text-sm text-gray-600">Land Area</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {property.land_area_sqft.toLocaleString()} sqft
                </span>
              </div>
            )}

            {property.furnishing && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Furnishing</span>
                <span className="text-sm font-semibold text-gray-900">
                  {property.furnishing}
                </span>
              </div>
            )}
          </div>
        </div>

        {property.notes && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-lg font-bold text-[#1A3C5E] mb-3">Notes</h2>
            <p className="text-gray-700 whitespace-pre-wrap">{property.notes}</p>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-[#1A3C5E]">Documents</h2>
            <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-semibold">
              0
            </span>
          </div>
          <p className="text-sm text-gray-600">
            Documents linked to this property will appear here
          </p>
        </div>
      </div>

      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Property?</h3>
            <p className="text-gray-600 mb-6">
              This will permanently delete this property and all its photos. This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                disabled={deleting}
                className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1 bg-red-500 text-white py-3 rounded-xl font-semibold hover:bg-red-600 transition-colors disabled:opacity-50"
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
