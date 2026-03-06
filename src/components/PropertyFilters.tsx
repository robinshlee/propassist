import React from 'react';
import { X } from 'lucide-react';
import { PropertyType, MalaysianState } from '../types/property';
import { PROPERTY_TYPES, MALAYSIAN_STATES } from '../utils/propertyHelpers';

interface PropertyFiltersProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTypes: PropertyType[];
  selectedStates: MalaysianState[];
  onTypesChange: (types: PropertyType[]) => void;
  onStatesChange: (states: MalaysianState[]) => void;
  onApply: () => void;
  onClear: () => void;
}

export const PropertyFilters: React.FC<PropertyFiltersProps> = ({
  isOpen,
  onClose,
  selectedTypes,
  selectedStates,
  onTypesChange,
  onStatesChange,
  onApply,
  onClear,
}) => {
  if (!isOpen) return null;

  const toggleType = (type: PropertyType) => {
    if (selectedTypes.includes(type)) {
      onTypesChange(selectedTypes.filter(t => t !== type));
    } else {
      onTypesChange([...selectedTypes, type]);
    }
  };

  const toggleState = (state: MalaysianState) => {
    if (selectedStates.includes(state)) {
      onStatesChange(selectedStates.filter(s => s !== state));
    } else {
      onStatesChange([...selectedStates, state]);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
      <div className="bg-white w-full max-h-[80vh] rounded-t-3xl overflow-hidden">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Filters</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>

        <div className="overflow-y-auto max-h-[calc(80vh-140px)] px-6 py-4">
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Property Type</h3>
            <div className="flex flex-wrap gap-2">
              {PROPERTY_TYPES.map(type => (
                <button
                  key={type}
                  onClick={() => toggleType(type)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium border transition-colors ${
                    selectedTypes.includes(type)
                      ? 'bg-[#1A3C5E] text-white border-[#1A3C5E]'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-[#1A3C5E]'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">State</h3>
            <div className="flex flex-wrap gap-2">
              {MALAYSIAN_STATES.map(state => (
                <button
                  key={state}
                  onClick={() => toggleState(state as MalaysianState)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium border transition-colors ${
                    selectedStates.includes(state as MalaysianState)
                      ? 'bg-[#1A3C5E] text-white border-[#1A3C5E]'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-[#1A3C5E]'
                  }`}
                >
                  {state}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t border-gray-200 px-6 py-4 flex gap-3">
          <button
            onClick={onClear}
            className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
          >
            Clear All
          </button>
          <button
            onClick={onApply}
            className="flex-1 bg-[#1A3C5E] text-white py-3 rounded-xl font-semibold hover:bg-[#2A5A7E] transition-colors"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
};
