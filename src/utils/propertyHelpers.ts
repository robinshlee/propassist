import { PropertyType } from '../types/property';

export const getPropertyTypeCategory = (type: PropertyType): 'residential' | 'commercial' | 'industrial' | 'land' => {
  const residential: PropertyType[] = [
    'Terrace Single Storey',
    'Terrace Double Storey',
    'Terrace Triple Storey',
    'Semi-D',
    'Bungalow',
    'Condo / Apartment',
    'SOHO',
    'Serviced Apartment',
    'Studio',
    'Townhouse',
  ];

  const commercial: PropertyType[] = [
    'Shopoffice Single Storey',
    'Shopoffice Double Storey',
    'Shopoffice Triple Storey',
    'Shop Lot',
    'Office',
    'Retail Lot',
  ];

  const industrial: PropertyType[] = [
    'Factory',
    'Warehouse',
    'Industrial Lot',
  ];

  const land: PropertyType[] = [
    'Residential Land',
    'Commercial Land',
    'Industrial Land',
    'Agricultural Land',
  ];

  if (residential.includes(type)) return 'residential';
  if (commercial.includes(type)) return 'commercial';
  if (industrial.includes(type)) return 'industrial';
  if (land.includes(type)) return 'land';
  return 'residential';
};

export const getPropertyTypeBadgeColor = (type: PropertyType): string => {
  const category = getPropertyTypeCategory(type);
  
  switch (category) {
    case 'residential':
      return 'bg-blue-100 text-blue-700 border-blue-200';
    case 'commercial':
      return 'bg-amber-100 text-amber-700 border-amber-200';
    case 'industrial':
      return 'bg-gray-100 text-gray-700 border-gray-200';
    case 'land':
      return 'bg-green-100 text-green-700 border-green-200';
    default:
      return 'bg-blue-100 text-blue-700 border-blue-200';
  }
};

export const getTenureBadgeColor = (tenure: string): string => {
  return tenure === 'Freehold'
    ? 'bg-emerald-100 text-emerald-700 border-emerald-200'
    : 'bg-orange-100 text-orange-700 border-orange-200';
};

export const MALAYSIAN_STATES: string[] = [
  'Johor',
  'Kedah',
  'Kelantan',
  'Melaka',
  'Negeri Sembilan',
  'Pahang',
  'Penang',
  'Perak',
  'Perlis',
  'Sabah',
  'Sarawak',
  'Selangor',
  'Terengganu',
  'Kuala Lumpur',
  'Putrajaya',
  'Labuan',
];

export const PROPERTY_TYPES: PropertyType[] = [
  'Terrace Single Storey',
  'Terrace Double Storey',
  'Terrace Triple Storey',
  'Semi-D',
  'Bungalow',
  'Condo / Apartment',
  'SOHO',
  'Serviced Apartment',
  'Studio',
  'Townhouse',
  'Shopoffice Single Storey',
  'Shopoffice Double Storey',
  'Shopoffice Triple Storey',
  'Shop Lot',
  'Office',
  'Retail Lot',
  'Factory',
  'Warehouse',
  'Industrial Lot',
  'Residential Land',
  'Commercial Land',
  'Industrial Land',
  'Agricultural Land',
  'Other',
];
