import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';
import { useAuth } from '../contexts/AuthContext';
import { useDocuments } from '../hooks/useDocuments';
import { DocumentRow } from '../components/DocumentRow';
import { DocumentWithProperty } from '../types/document';

type TabType = 'all' | 'property' | 'general';

export const Documents: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { documents, loading } = useDocuments(user?.id);
  const [activeTab, setActiveTab] = useState<TabType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedProperties, setExpandedProperties] = useState<Set<string>>(new Set());

  const filteredDocuments = useMemo(() => {
    let filtered = documents;

    if (searchQuery) {
      filtered = filtered.filter(doc =>
        doc.doc_type.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (activeTab === 'general') {
      filtered = filtered.filter(doc => doc.entity_type === 'general');
    } else if (activeTab === 'property') {
      filtered = filtered.filter(doc => doc.entity_type === 'property');
    }

    return filtered;
  }, [documents, searchQuery, activeTab]);

  const groupedByProperty = useMemo(() => {
    const groups: Record<string, DocumentWithProperty[]> = {};
    
    filteredDocuments.forEach(doc => {
      if (doc.entity_type === 'property' && doc.property_address) {
        if (!groups[doc.property_address]) {
          groups[doc.property_address] = [];
        }
        groups[doc.property_address].push(doc);
      }
    });

    return groups;
  }, [filteredDocuments]);

  const toggleProperty = (propertyAddress: string) => {
    const newExpanded = new Set(expandedProperties);
    if (newExpanded.has(propertyAddress)) {
      newExpanded.delete(propertyAddress);
    } else {
      newExpanded.add(propertyAddress);
    }
    setExpandedProperties(newExpanded);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-[#1A3C5E] px-6 pt-12 pb-6">
        <h1 className="text-2xl font-bold text-white mb-4">Document Vault</h1>

        <div className="relative">
          <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border-0 focus:ring-2 focus:ring-white/20"
          />
        </div>
      </div>

      <div className="bg-white border-b border-gray-200">
        <div className="flex">
          {[
            { id: 'all' as TabType, label: 'All' },
            { id: 'property' as TabType, label: 'By Property' },
            { id: 'general' as TabType, label: 'General' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-3 text-sm font-semibold transition-colors ${
                activeTab === tab.id
                  ? 'text-[#1A3C5E] border-b-2 border-[#1A3C5E]'
                  : 'text-gray-500'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="pb-6">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1A3C5E]"></div>
          </div>
        ) : filteredDocuments.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 px-6">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Search size={40} className="text-gray-400" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">No Documents Found</h2>
            <p className="text-gray-600 text-center">
              {searchQuery ? 'Try a different search term' : 'Upload your first document to get started'}
            </p>
          </div>
        ) : activeTab === 'property' ? (
          <div>
            {Object.entries(groupedByProperty).map(([propertyAddress, docs]) => (
              <div key={propertyAddress} className="mb-2">
                <button
                  onClick={() => toggleProperty(propertyAddress)}
                  className="w-full bg-gray-100 px-6 py-3 text-left font-semibold text-gray-900 hover:bg-gray-200 transition-colors"
                >
                  {propertyAddress} ({docs.length})
                </button>
                {expandedProperties.has(propertyAddress) && (
                  <div className="bg-white">
                    {docs.map(doc => (
                      <DocumentRow
                        key={doc.id}
                        document={doc}
                        onClick={() => navigate(`/documents/${doc.id}`)}
                      />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white">
            {filteredDocuments.map(doc => (
              <DocumentRow
                key={doc.id}
                document={doc}
                onClick={() => navigate(`/documents/${doc.id}`)}
              />
            ))}
          </div>
        )}
      </div>

      <button
        onClick={() => navigate('/documents/upload')}
        className="fixed bottom-24 right-6 w-14 h-14 bg-[#1A3C5E] text-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#2A5A7E] transition-colors z-10"
      >
        <Plus size={24} />
      </button>

      <BottomNav />
    </div>
  );
};
