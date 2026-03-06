import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useProperties } from '../hooks/useProperties';
import { ArrowLeft, Plus, X, Loader, Minus } from 'lucide-react';
import { Property, Tenure, Furnishing, PropertyType, MalaysianState } from '../types/property';
import { PROPERTY_TYPES, MALAYSIAN_STATES } from '../utils/propertyHelpers';

export const PropertyForm: React.FC = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { properties, saveProperty } = useProperties(user?.id);

  const existingProperty = id ? properties.find(p => p.id === id) : null;

  const [formData, setFormData] = useState<Omit<Property, 'id' | 'user_id' | 'created_at'>>({
    address: '',
    postcode: '',
    city: '',
    state: 'Selangor',
    property_type: 'Condo / Apartment',
    tenure: 'Freehold',
    bedrooms: 0,
    bathrooms: 0,
    parking: 0,
    built_up_sqft: null,
    land_area_sqft: null,
    furnishing: null,
    notes: null,
  });

  const [photos, setPhotos] = useState<File[]>([]);
  const [photoPreviews, setPhotoPreviews] = useState<string[]>([]);
  const [existingPhotos, setExistingPhotos] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (existingProperty) {
      setFormData({
        address: existingProperty.address,
        postcode: existingProperty.postcode,
        city: existingProperty.city,
        state: existingProperty.state,
        property_type: existingProperty.property_type,
        tenure: existingProperty.tenure,
        bedrooms: existingProperty.bedrooms,
        bathrooms: existingProperty.bathrooms,
        parking: existingProperty.parking,
        built_up_sqft: existingProperty.built_up_sqft,
        land_area_sqft: existingProperty.land_area_sqft,
        furnishing: existingProperty.furnishing,
        notes: existingProperty.notes,
      });
      setExistingPhotos(existingProperty.photos.map(p => p.photo_url));
    }
  }, [existingProperty]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'built_up_sqft' || name === 'land_area_sqft'
        ? value === '' ? null : Number(value)
        : value,
    }));
  };

  const handleNumberChange = (field: 'bedrooms' | 'bathrooms' | 'parking', delta: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: Math.max(0, prev[field] + delta),
    }));
  };

  const handlePhotoAdd = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const totalPhotos = photos.length + existingPhotos.length + files.length;

    if (totalPhotos > 6) {
      alert('Maximum 6 photos allowed');
      return;
    }

    const newPreviews = files.map(file => URL.createObjectURL(file));
    setPhotos(prev => [...prev, ...files]);
    setPhotoPreviews(prev => [...prev, ...newPreviews]);
  };

  const handlePhotoRemove = (index: number) => {
    setPhotos(prev => prev.filter((_, i) => i !== index));
    setPhotoPreviews(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      await saveProperty(formData, photos, id);
      navigate('/properties');
    } catch (error) {
      console.error('Failed to save property:', error);
      alert('Failed to save property. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const totalPhotos = existingPhotos.length + photos.length;

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      <div className="bg-[#1A3C5E] px-6 pt-12 pb-6 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/properties')}
            className="text-white hover:text-blue-200 transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-2xl font-bold text-white">
            {id ? 'Edit Property' : 'Add Property'}
          </h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="px-6 py-6 space-y-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-lg font-bold text-[#1A3C5E] mb-4">Location</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Address *
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
                placeholder="Enter property address"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Postcode *
                </label>
                <input
                  type="text"
                  name="postcode"
                  value={formData.postcode}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
                  placeholder="12345"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  City *
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
                  placeholder="City"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                State *
              </label>
              <select
                name="state"
                value={formData.state}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
              >
                {MALAYSIAN_STATES.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-lg font-bold text-[#1A3C5E] mb-4">Property Details</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Property Type *
              </label>
              <select
                name="property_type"
                value={formData.property_type}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
              >
                {PROPERTY_TYPES.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tenure *
              </label>
              <div className="flex gap-3">
                {(['Freehold', 'Leasehold'] as Tenure[]).map(tenure => (
                  <button
                    key={tenure}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, tenure }))}
                    className={`flex-1 py-3 rounded-lg font-medium border-2 transition-colors ${
                      formData.tenure === tenure
                        ? 'bg-[#1A3C5E] text-white border-[#1A3C5E]'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-[#1A3C5E]'
                    }`}
                  >
                    {tenure}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bedrooms
              </label>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleNumberChange('bedrooms', -1)}
                  className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <Minus size={20} className="text-gray-600" />
                </button>
                <span className="text-2xl font-bold text-gray-900 w-12 text-center">
                  {formData.bedrooms}
                </span>
                <button
                  type="button"
                  onClick={() => handleNumberChange('bedrooms', 1)}
                  className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <Plus size={20} className="text-gray-600" />
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bathrooms
              </label>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleNumberChange('bathrooms', -1)}
                  className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <Minus size={20} className="text-gray-600" />
                </button>
                <span className="text-2xl font-bold text-gray-900 w-12 text-center">
                  {formData.bathrooms}
                </span>
                <button
                  type="button"
                  onClick={() => handleNumberChange('bathrooms', 1)}
                  className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <Plus size={20} className="text-gray-600" />
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Parking
              </label>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleNumberChange('parking', -1)}
                  className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <Minus size={20} className="text-gray-600" />
                </button>
                <span className="text-2xl font-bold text-gray-900 w-12 text-center">
                  {formData.parking}
                </span>
                <button
                  type="button"
                  onClick={() => handleNumberChange('parking', 1)}
                  className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <Plus size={20} className="text-gray-600" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Built-up (sqft)
                </label>
                <input
                  type="number"
                  name="built_up_sqft"
                  value={formData.built_up_sqft || ''}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
                  placeholder="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Land Area (sqft)
                </label>
                <input
                  type="number"
                  name="land_area_sqft"
                  value={formData.land_area_sqft || ''}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
                  placeholder="0"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Furnishing
              </label>
              <select
                name="furnishing"
                value={formData.furnishing || ''}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
              >
                <option value="">Select furnishing</option>
                <option value="Fully Furnished">Fully Furnished</option>
                <option value="Partially Furnished">Partially Furnished</option>
                <option value="Unfurnished">Unfurnished</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notes
              </label>
              <textarea
                name="notes"
                value={formData.notes || ''}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent resize-none"
                placeholder="Additional notes about the property..."
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-lg font-bold text-[#1A3C5E] mb-4">
            Photos ({totalPhotos}/6)
          </h2>

          <div className="grid grid-cols-3 gap-3">
            {existingPhotos.map((url, index) => (
              <div key={`existing-${index}`} className="relative aspect-square">
                <img
                  src={url}
                  alt={`Property ${index + 1}`}
                  className="w-full h-full object-cover rounded-lg"
                />
                {index === 0 && (
                  <div className="absolute top-2 left-2 bg-[#1A3C5E] text-white text-xs px-2 py-1 rounded">
                    Cover
                  </div>
                )}
              </div>
            ))}

            {photoPreviews.map((preview, index) => (
              <div key={`new-${index}`} className="relative aspect-square">
                <img
                  src={preview}
                  alt={`New ${index + 1}`}
                  className="w-full h-full object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => handlePhotoRemove(index)}
                  className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors"
                >
                  <X size={16} />
                </button>
                {existingPhotos.length === 0 && index === 0 && (
                  <div className="absolute top-2 left-2 bg-[#1A3C5E] text-white text-xs px-2 py-1 rounded">
                    Cover
                  </div>
                )}
              </div>
            ))}

            {totalPhotos < 6 && (
              <label className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center cursor-pointer hover:border-[#1A3C5E] transition-colors">
                <Plus size={32} className="text-gray-400" />
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handlePhotoAdd}
                  className="hidden"
                />
              </label>
            )}
          </div>

          <p className="text-xs text-gray-500 mt-3">
            First photo will be used as the cover image
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full bg-[#1A3C5E] text-white py-4 rounded-2xl font-semibold hover:bg-[#2A5A7E] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {saving ? (
            <>
              <Loader className="animate-spin" size={20} />
              Saving...
            </>
          ) : (
            id ? 'Update Property' : 'Add Property'
          )}
        </button>
      </form>
    </div>
  );
};
