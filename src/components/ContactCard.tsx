import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { Contact } from '../types/contact';
import { getRoleBadgeColor, formatPhoneForWhatsApp } from '../utils/contactHelpers';

interface ContactCardProps {
  contact: Contact;
  onClick: () => void;
}

export const ContactCard: React.FC<ContactCardProps> = ({ contact, onClick }) => {
  const handleWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (contact.whatsapp) {
      const formattedNumber = formatPhoneForWhatsApp(contact.whatsapp);
      window.open(`https://wa.me/${formattedNumber}`, '_blank');
    }
  };

  return (
    <button
      onClick={onClick}
      className="w-full bg-white rounded-2xl shadow-lg p-4 hover:shadow-xl transition-shadow text-left"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900 mb-2">
            {contact.full_name}
          </h3>
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${getRoleBadgeColor(contact.role)}`}>
            {contact.role}
          </span>
        </div>
        {contact.whatsapp && (
          <button
            onClick={handleWhatsApp}
            className="ml-3 bg-green-500 text-white p-2 rounded-full hover:bg-green-600 transition-colors"
          >
            <MessageCircle size={20} />
          </button>
        )}
      </div>

      {contact.phone && (
        <div className="flex items-center gap-2 text-gray-600">
          <Phone size={16} />
          <span className="text-sm">{contact.phone}</span>
        </div>
      )}

      {contact.nationality && (
        <p className="text-xs text-gray-500 mt-2">
          {contact.nationality}
        </p>
      )}
    </button>
  );
};
