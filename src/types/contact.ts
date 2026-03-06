export type ContactRole =
  | 'Landlord'
  | 'Tenant'
  | 'Buyer'
  | 'Seller'
  | 'Lawyer'
  | 'Banker'
  | 'Prospect'
  | 'Other';

export type Nationality =
  | 'Malaysian'
  | 'Singaporean'
  | 'Chinese'
  | 'Japanese'
  | 'Korean'
  | 'British'
  | 'Australian'
  | 'American'
  | 'Other';

export interface Contact {
  id: string;
  user_id: string;
  full_name: string;
  nric: string | null;
  phone: string | null;
  whatsapp: string | null;
  email: string | null;
  role: ContactRole;
  nationality: string | null;
  notes: string | null;
  pdpa_consent: boolean;
  pdpa_consent_date: string | null;
  created_at: string;
}
