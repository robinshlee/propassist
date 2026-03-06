export interface RenProfile {
  user_id: string;
  full_name: string;
  ren_tag: string;
  board: 'BOVAEA' | 'LPPEH';
  agency_name: string;
  agency_logo_url: string | null;
  license_number: string;
  license_expiry: string;
  phone: string;
  email: string;
  signature_url: string | null;
}

export interface ProfileFormData {
  full_name: string;
  ren_tag: string;
  board: 'BOVAEA' | 'LPPEH';
  agency_name: string;
  agency_logo: File | null;
  license_number: string;
  license_expiry: string;
  phone: string;
  email: string;
  signature: File | null;
}
