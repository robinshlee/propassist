import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useContacts } from '../hooks/useContacts';
import { PDPAInfoModal } from '../components/PDPAInfoModal';
import { ArrowLeft, Loader, Info } from 'lucide-react';
import { Contact, ContactRole } from '../types/contact';
import { CONTACT_ROLES, NATIONALITIES, formatNRIC } from '../utils/contactHelpers';

export const ContactForm: React.FC = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { contacts, saveContact } = useContacts(user?.id);

  const existingContact = id ? contacts.find(c => c.id === id) : null;

  const [formData, setFormData] = useState<Omit<Contact, 'id' | 'user_id' | 'created_at'>>({
    full_name: '',
    nric: null,
    phone: null,
    whatsapp: null,
    email: null,
    role: 'Prospect',
    nationality: null,
    notes: null,
    pdpa_consent: false,
    pdpa_consent_date: null,
  });

  const [sameAsPhone, setSameAsPhone] = useState(false);
  const [customNationality, setCustomNationality] = useState('');
  const [showPDPAInfo, setShowPDPAInfo] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (existingContact) {
      setFormData({
        full_name: existingContact.full_name,
        nric: existingContact.nric,
        phone: existingContact.phone,
        whatsapp: existingContact.whatsapp,
        email: existingContact.email,
        role: existingContact.role,
        nationality: existingContact.nationality,
        notes: existingContact.notes,
        pdpa_consent: existingContact.pdpa_consent,
        pdpa_consent_date: existingContact.pdpa_consent_date,
      });

      if (existingContact.phone === existingContact.whatsapp) {
        setSameAsPhone(true);
      }

      if (existingContact.nationality && !NATIONALITIES.includes(existingContact.nationality as any)) {
        setCustomNationality(existingContact.nationality);
      }
    }
  }, [existingContact]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    if (name === 'nric') {
      setFormData(prev => ({
        ...prev,
        [name]: formatNRIC(value) || null,
      }));
    } else if (name === 'nationality') {
      if (value === 'Other') {
        setFormData(prev => ({ ...prev, nationality: customNationality || null }));
      } else {
        setFormData(prev => ({ ...prev, [name]: value || null }));
        setCustomNationality('');
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value || null,
      }));
    }

    if (name === 'phone' && sameAsPhone) {
      setFormData(prev => ({ ...prev, whatsapp: value || null }));
    }
  };

  const handleSameAsPhoneChange = (checked: boolean) => {
    setSameAsPhone(checked);
    if (checked) {
      setFormData(prev => ({ ...prev, whatsapp: prev.phone }));
    }
  };

  const handlePDPAConsentChange = (checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      pdpa_consent: checked,
      pdpa_consent_date: checked ? new Date().toISOString() : null,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const finalNationality = formData.nationality === 'Other' 
        ? customNationality || null 
        : formData.nationality;

      await saveContact(
        { ...formData, nationality: finalNationality },
        id
      );
      navigate('/contacts');
    } catch (error) {
      console.error('Failed to save contact:', error);
      alert('Failed to save contact. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const isNationalityOther = formData.nationality && !NATIONALITIES.includes(formData.nationality as any);

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      <div className="bg-[#1A3C5E] px-6 pt-12 pb-6 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/contacts')}
            className="text-white hover:text-blue-200 transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-2xl font-bold text-white">
            {id ? 'Edit Contact' : 'Add Contact'}
          </h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="px-6 py-6 space-y-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-lg font-bold text-[#1A3C5E] mb-4">Basic Information</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="full_name"
                value={formData.full_name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
                placeholder="Enter full name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Role *
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
              >
                {CONTACT_ROLES.map(role => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                NRIC
              </label>
              <input
                type="text"
                name="nric"
                value={formData.nric || ''}
                onChange={handleInputChange}
                maxLength={16}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
                placeholder="123456-78-9012"
              />
              <p className="text-xs text-gray-500 mt-1">Format: 123456-78-9012</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nationality
              </label>
              <select
                name="nationality"
                value={isNationalityOther ? 'Other' : (formData.nationality || '')}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
              >
                <option value="">Select nationality</option>
                {NATIONALITIES.map(nat => (
                  <option key={nat} value={nat}>{nat}</option>
                ))}
              </select>
            </div>

            {(formData.nationality === 'Other' || isNationalityOther) && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Specify Nationality
                </label>
                <input
                  type="text"
                  value={customNationality}
                  onChange={(e) => {
                    setCustomNationality(e.target.value);
                    setFormData(prev => ({ ...prev, nationality: e.target.value || null }));
                  }}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
                  placeholder="Enter nationality"
                />
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-lg font-bold text-[#1A3C5E] mb-4">Contact Details</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone || ''}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
                placeholder="+60123456789"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 mb-2">
                <input
                  type="checkbox"
                  checked={sameAsPhone}
                  onChange={(e) => handleSameAsPhoneChange(e.target.checked)}
                  className="w-4 h-4 text-[#1A3C5E] border-gray-300 rounded focus:ring-[#1A3C5E]"
                />
                <span className="text-sm font-medium text-gray-700">
                  WhatsApp same as phone
                </span>
              </label>
            </div>

            {!sameAsPhone && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  WhatsApp Number
                </label>
                <input
                  type="tel"
                  name="whatsapp"
                  value={formData.whatsapp || ''}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
                  placeholder="+60123456789"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email || ''}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
                placeholder="email@example.com"
              />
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
                placeholder="Additional notes about this contact..."
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-[#1A3C5E]">PDPA Consent</h2>
            <button
              type="button"
              onClick={() => setShowPDPAInfo(true)}
              className="text-blue-600 hover:text-blue-700"
            >
              <Info size={20} />
            </button>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={formData.pdpa_consent}
                onChange={(e) => handlePDPAConsentChange(e.target.checked)}
                className="mt-1 w-4 h-4 text-[#1A3C5E] border-gray-300 rounded focus:ring-[#1A3C5E]"
              />
              <span className="text-sm text-gray-700">
                I confirm this contact has given consent to collect and store their personal data under Malaysia's Personal Data Protection Act 2010.
              </span>
            </label>

            {formData.pdpa_consent && formData.pdpa_consent_date && (
              <p className="text-xs text-green-600 mt-3">
                Consent recorded on {new Date(formData.pdpa_consent_date).toLocaleDateString('en-MY', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            )}
          </div>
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
            id ? 'Update Contact' : 'Add Contact'
          )}
        </button>
      </form>

      <PDPAInfoModal
        isOpen={showPDPAInfo}
        onClose={() => setShowPDPAInfo(false)}
      />
    </div>
  );
};
