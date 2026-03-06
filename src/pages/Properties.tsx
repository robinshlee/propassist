import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useProperties } from '../hooks/useProperties';
import { PropertyCard } from '../components/PropertyCard';
import { PropertyFilters } from '../components/PropertyFilters';
import { BottomNav } from '../components/BottomNav';
import { Search, Filter, Plus, Loader } from 'lucide-react';
import { PropertyType, MalaysianState } from '../types/property';

export const Properties: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { properties, loading } = useProperties(user?.id);

  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedTypes, setSelectedTypes] = useState<PropertyType[]>([]);
  const [selectedStates, setSelectedStates] = useState<MalaysianState[]>([]);
  const [appliedTypes, setAppliedTypes] = useState<PropertyType[]>([]);
  const [appliedStates, setAppliedStates] = useState<MalaysianState[]>([]);

  const handleApplyFilters = () => {
    setAppliedTypes(selectedTypes);
    setAppliedStates(selectedStates);
    setShowFilters(false);
  };

  const handleClearFilters = () => {
    setSelectedTypes([]);
    setSelectedStates([]);
    setAppliedTypes([]);
    setAppliedStates([]);
  };

  const filteredProperties = properties.filter(property => {
    const matchesSearch = 
      property.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.property_type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.city.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = appliedTypes.length === 0 || appliedTypes.includes(property.property_type);
    const matchesState = appliedStates.length === 0 || appliedStates.includes(property.state);

    return matchesSearch && matchesType && matchesState;
  });

  const activeFiltersCount = appliedTypes.length + appliedStates.length;

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-[#1A3C5E] px-6 pt-12 pb-6 sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-white mb-4">Properties</h1>

        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search properties..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border-0 focus:ring-2 focus:ring-white"
            />
          </div>
          <button
            onClick={() => setShowFilters(true)}
            className="relative bg-white text-[#1A3C5E] p-3 rounded-xl hover:bg-blue-50 transition-colors"
          >
            <Filter size={20} />
            {activeFiltersCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {activeFiltersCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="px-6 py-6">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader className="animate-spin text-[#1A3C5E]" size={32} />
          </div>
        ) : filteredProperties.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 mb-4">
              {searchQuery || activeFiltersCount > 0
                ? 'No properties match your search'
                : 'No properties yet'}
            </p>
            <button
              onClick={() => navigate('/properties/add')}
              className="bg-[#1A3C5E] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#2A5A7E] transition-colors"
            >
              Add Your First Property
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProperties.map(property => (
              <PropertyCard
                key={property.id}
                property={property}
                onClick={() => navigate(`/properties/${property.id}`)}
              />
            ))}
          </div>
        )}
      </div>

      <button
        onClick={() => navigate('/properties/add')}
        className="fixed bottom-24 right-6 bg-[#1A3C5E] text-white w-14 h-14 rounded-full shadow-lg hover:bg-[#2A5A7E] transition-colors flex items-center justify-center z-20"
      >
        <Plus size={24} />
      </button>

      <PropertyFilters
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
        selectedTypes={selectedTypes}
        selectedStates={selectedStates}
        onTypesChange={setSelectedTypes}
        onStatesChange={setSelectedStates}
        onApply={handleApplyFilters}
        onClear={handleClearFilters}
      />

      <BottomNav />
    </div>
  );
};
