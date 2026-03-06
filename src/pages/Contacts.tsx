import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useContacts } from '../hooks/useContacts';
import { ContactCard } from '../components/ContactCard';
import { BottomNav } from '../components/BottomNav';
import { Search, Plus, Loader } from 'lucide-react';
import { ContactRole } from '../types/contact';
import { CONTACT_ROLES } from '../utils/contactHelpers';

export const Contacts: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { contacts, loading } = useContacts(user?.id);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<ContactRole | 'All'>('All');

  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = 
      contact.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (contact.phone && contact.phone.includes(searchQuery)) ||
      (contact.nric && contact.nric.includes(searchQuery));

    const matchesRole = selectedRole === 'All' || contact.role === selectedRole;

    return matchesSearch && matchesRole;
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-[#1A3C5E] px-6 pt-12 pb-6 sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-white mb-4">Contacts</h1>

        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search by name, phone, or NRIC..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border-0 focus:ring-2 focus:ring-white"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <button
            onClick={() => setSelectedRole('All')}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              selectedRole === 'All'
                ? 'bg-white text-[#1A3C5E]'
                : 'bg-[#2A5A7E] text-white hover:bg-[#3A6A8E]'
            }`}
          >
            All
          </button>
          {CONTACT_ROLES.map(role => (
            <button
              key={role}
              onClick={() => setSelectedRole(role)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedRole === role
                  ? 'bg-white text-[#1A3C5E]'
                  : 'bg-[#2A5A7E] text-white hover:bg-[#3A6A8E]'
              }`}
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 py-6">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader className="animate-spin text-[#1A3C5E]" size={32} />
          </div>
        ) : filteredContacts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 mb-4">
              {searchQuery || selectedRole !== 'All'
                ? 'No contacts match your search'
                : 'No contacts yet'}
            </p>
            <button
              onClick={() => navigate('/contacts/add')}
              className="bg-[#1A3C5E] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#2A5A7E] transition-colors"
            >
              Add Your First Contact
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredContacts.map(contact => (
              <ContactCard
                key={contact.id}
                contact={contact}
                onClick={() => navigate(`/contacts/${contact.id}`)}
              />
            ))}
          </div>
        )}
      </div>

      <button
        onClick={() => navigate('/contacts/add')}
        className="fixed bottom-24 right-6 bg-[#1A3C5E] text-white w-14 h-14 rounded-full shadow-lg hover:bg-[#2A5A7E] transition-colors flex items-center justify-center z-20"
      >
        <Plus size={24} />
      </button>

      <BottomNav />
    </div>
  );
};
