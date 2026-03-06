import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useContacts } from '../hooks/useContacts';
import { ArrowLeft, Edit, Trash2, Phone, MessageCircle, Mail, CheckCircle, AlertTriangle, Building2 } from 'lucide-react';
import { getRoleBadgeColor, formatPhoneForWhatsApp } from '../utils/contactHelpers';

export const ContactDetail: React.FC = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { contacts, deleteContact } = useContacts(user?.id);

  const contact = contacts.find(c => c.id === id);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  if (!contact) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Contact not found</p>
      </div>
    );
  }

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteContact(contact.id);
      navigate('/contacts');
    } catch (error) {
      console.error('Failed to delete contact:', error);
      alert('Failed to delete contact. Please try again.');
      setDeleting(false);
    }
  };

  const handleCall = () => {
    if (contact.phone) {
      window.location.href = `tel:${contact.phone}`;
    }
  };

  const handleWhatsApp = () => {
    if (contact.whatsapp) {
      const formattedNumber = formatPhoneForWhatsApp(contact.whatsapp);
      window.open(`https://wa.me/${formattedNumber}`, '_blank');
    }
  };

  const handleEmail = () => {
    if (contact.email) {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-[#1A3C5E] px-6 pt-12 pb-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate('/contacts')}
            className="text-white hover:text-blue-200 transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <div className="flex gap-3">
            <button
              onClick={() => navigate(`/contacts/edit/${contact.id}`)}
              className="text-white hover:text-blue-200 transition-colors"
            >
              <Edit size={20} />
            </button>
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="text-red-300 hover:text-red-200 transition-colors"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>

        <h1 className="text-2xl font-bold text-white mb-3">
          {contact.full_name}
        </h1>

        <div className="flex items-center gap-3 mb-2">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getRoleBadgeColor(contact.role)}`}>
            {contact.role}
          </span>
          {contact.nationality && (
            <span className="text-sm text-blue-100">
              {contact.nationality}
            </span>
          )}
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        <div className="flex gap-3">
          {contact.phone && (
            <button
              onClick={handleCall}
              className="flex-1 bg-white rounded-2xl shadow-lg p-4 hover:shadow-xl transition-shadow flex flex-col items-center gap-2"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Phone size={24} className="text-blue-600" />
              </div>
              <span className="text-sm font-medium text-gray-900">Call</span>
            </button>
          )}

          {contact.whatsapp && (
            <button
              onClick={handleWhatsApp}
              className="flex-1 bg-white rounded-2xl shadow-lg p-4 hover:shadow-xl transition-shadow flex flex-col items-center gap-2"
            >
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <MessageCircle size={24} className="text-green-600" />
              </div>
              <span className="text-sm font-medium text-gray-900">WhatsApp</span>
            </button>
          )}

          {contact.email && (
            <button
              onClick={handleEmail}
              className="flex-1 bg-white rounded-2xl shadow-lg p-4 hover:shadow-xl transition-shadow flex flex-col items-center gap-2"
            >
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Mail size={24} className="text-purple-600" />
              </div>
              <span className="text-sm font-medium text-gray-900">Email</span>
            </button>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-lg font-bold text-[#1A3C5E] mb-4">Contact Information</h2>

          <div className="space-y-3">
            {contact.nric && (
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">NRIC</span>
                <span className="text-sm font-semibold text-gray-900">{contact.nric}</span>
              </div>
            )}

            {contact.phone && (
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Phone</span>
                <span className="text-sm font-semibold text-gray-900">{contact.phone}</span>
              </div>
            )}

            {contact.whatsapp && (
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">WhatsApp</span>
                <span className="text-sm font-semibold text-gray-900">{contact.whatsapp}</span>
              </div>
            )}

            {contact.email && (
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Email</span>
                <span className="text-sm font-semibold text-gray-900 break-all">{contact.email}</span>
              </div>
            )}
          </div>
        </div>

        {contact.notes && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-lg font-bold text-[#1A3C5E] mb-3">Notes</h2>
            <p className="text-gray-700 whitespace-pre-wrap">{contact.notes}</p>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-lg font-bold text-[#1A3C5E] mb-4">PDPA Consent</h2>

          {contact.pdpa_consent ? (
            <div className="flex items-start gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
              <CheckCircle size={20} className="text-green-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-green-900 mb-1">
                  Consent Given
                </p>
                <p className="text-xs text-green-700">
                  Recorded on {new Date(contact.pdpa_consent_date!).toLocaleDateString('en-MY', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <AlertTriangle size={20} className="text-amber-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-amber-900 mb-1">
                  No Consent Recorded
                </p>
                <p className="text-xs text-amber-700">
                  Please obtain PDPA consent before processing personal data
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-[#1A3C5E]">Linked Properties</h2>
            <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-semibold">
              0
            </span>
          </div>
          <div className="flex flex-col items-center justify-center py-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-3">
              <Building2 size={32} className="text-gray-400" />
            </div>
            <p className="text-sm text-gray-600 text-center">
              No linked properties yet
            </p>
          </div>
        </div>
      </div>

      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Contact?</h3>
            <p className="text-gray-600 mb-4">
              This will permanently delete this contact. This action cannot be undone.
            </p>
            <p className="text-sm text-amber-600 mb-6">
              Note: Deleting this contact will not delete any linked tenancies or deals.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                disabled={deleting}
                className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1 bg-red-500 text-white py-3 rounded-xl font-semibold hover:bg-red-600 transition-colors disabled:opacity-50"
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
