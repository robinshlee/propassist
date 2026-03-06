export type DocumentCategory = 'Agency Form' | 'App Document' | 'Bank' | 'Lawyer' | 'Other';

export type EntityType = 'property' | 'general';

export interface Document {
  id: string;
  user_id: string;
  entity_type: EntityType;
  entity_id: string | null;
  doc_category: DocumentCategory;
  doc_type: string;
  file_url: string;
  validity_date: string | null;
  deadline_date: string | null;
  deadline_reminder: boolean;
  notes: string | null;
  uploaded_at: string;
}

export interface DocumentWithProperty extends Document {
  property_address?: string;
}

export const CATEGORY_COLORS: Record<DocumentCategory, string> = {
  'Agency Form': 'bg-amber-100 text-amber-700',
  'App Document': 'bg-[#1A3C5E] text-white',
  'Bank': 'bg-blue-100 text-blue-700',
  'Lawyer': 'bg-purple-100 text-purple-700',
  'Other': 'bg-gray-100 text-gray-700',
};

export const SUGGESTED_DOC_TYPES: Record<DocumentCategory, string[]> = {
  'Agency Form': ['LOO', 'LOI', 'Booking Receipt', 'Exclusive Authority', 'Tenancy Agreement'],
  'App Document': [],
  'Bank': ['Loan Approval Letter', 'Valuation Report'],
  'Lawyer': ['SPA', 'Title Search'],
  'Other': [],
};
