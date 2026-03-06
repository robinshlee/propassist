import { ContactRole } from '../types/contact';

export const getRoleBadgeColor = (role: ContactRole): string => {
  switch (role) {
    case 'Landlord':
      return 'bg-[#1A3C5E] text-white border-[#1A3C5E]';
    case 'Tenant':
      return 'bg-teal-100 text-teal-700 border-teal-200';
    case 'Buyer':
      return 'bg-green-100 text-green-700 border-green-200';
    case 'Seller':
      return 'bg-amber-100 text-amber-700 border-amber-200';
    case 'Lawyer':
      return 'bg-purple-100 text-purple-700 border-purple-200';
    case 'Banker':
      return 'bg-blue-100 text-blue-700 border-blue-200';
    case 'Prospect':
      return 'bg-gray-100 text-gray-700 border-gray-200';
    case 'Other':
      return 'bg-gray-50 text-gray-600 border-gray-200';
    default:
      return 'bg-gray-100 text-gray-700 border-gray-200';
  }
};

export const CONTACT_ROLES: ContactRole[] = [
  'Landlord',
  'Tenant',
  'Buyer',
  'Seller',
  'Lawyer',
  'Banker',
  'Prospect',
  'Other',
];

export const NATIONALITIES: Nationality[] = [
  'Malaysian',
  'Singaporean',
  'Chinese',
  'Japanese',
  'Korean',
  'British',
  'Australian',
  'American',
  'Other',
];

export const formatPhoneForWhatsApp = (phone: string): string => {
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '');
  
  // If starts with 0, replace with 60 (Malaysia country code)
  if (cleaned.startsWith('0')) {
    return '60' + cleaned.substring(1);
  }
  
  // If doesn't start with country code, add 60
  if (!cleaned.startsWith('60')) {
    return '60' + cleaned;
  }
  
  return cleaned;
};

export const formatNRIC = (value: string): string => {
  // Remove all non-digit characters
  const cleaned = value.replace(/\D/g, '');
  
  // Format as 123456-78-9012
  if (cleaned.length <= 6) {
    return cleaned;
  } else if (cleaned.length <= 8) {
    return `${cleaned.slice(0, 6)}-${cleaned.slice(6)}`;
  } else {
    return `${cleaned.slice(0, 6)}-${cleaned.slice(6, 8)}-${cleaned.slice(8, 12)}`;
  }
};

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
