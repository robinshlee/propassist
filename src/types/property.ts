export type PropertyType =
  | 'Terrace Single Storey'
  | 'Terrace Double Storey'
  | 'Terrace Triple Storey'
  | 'Semi-D'
  | 'Bungalow'
  | 'Condo / Apartment'
  | 'SOHO'
  | 'Serviced Apartment'
  | 'Studio'
  | 'Townhouse'
  | 'Shopoffice Single Storey'
  | 'Shopoffice Double Storey'
  | 'Shopoffice Triple Storey'
  | 'Shop Lot'
  | 'Office'
  | 'Retail Lot'
  | 'Factory'
  | 'Warehouse'
  | 'Industrial Lot'
  | 'Residential Land'
  | 'Commercial Land'
  | 'Industrial Land'
  | 'Agricultural Land'
  | 'Other';

export type Tenure = 'Freehold' | 'Leasehold';

export type Furnishing = 'Fully Furnished' | 'Partially Furnished' | 'Unfurnished';

export type MalaysianState =
  | 'Johor'
  | 'Kedah'
  | 'Kelantan'
  | 'Melaka'
  | 'Negeri Sembilan'
  | 'Pahang'
  | 'Penang'
  | 'Perak'
  | 'Perlis'
  | 'Sabah'
  | 'Sarawak'
  | 'Selangor'
  | 'Terengganu'
  | 'Kuala Lumpur'
  | 'Putrajaya'
  | 'Labuan';

export interface Property {
  id: string;
  user_id: string;
  address: string;
  postcode: string;
  city: string;
  state: MalaysianState;
  property_type: PropertyType;
  tenure: Tenure;
  bedrooms: number;
  bathrooms: number;
  parking: number;
  built_up_sqft: number | null;
  land_area_sqft: number | null;
  furnishing: Furnishing | null;
  notes: string | null;
  created_at: string;
}

export interface PropertyPhoto {
  id: string;
  property_id: string;
  photo_url: string;
  caption: string | null;
  sort_order: number;
  uploaded_at: string;
}

export interface PropertyWithPhotos extends Property {
  photos: PropertyPhoto[];
}
