import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Share2, Trash2, Edit, FileText, Image as ImageIcon } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useDocuments } from '../hooks/useDocuments';
import { CATEGORY_COLORS } from '../types/document';
import { format, differenceInDays, isPast } from 'date-fns';

export const DocumentDetail: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { documents, deleteDocument } = useDocuments(user?.id);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showCopyToast, setShowCopyToast] = useState(false);

  const document = documents.find(doc => doc.id === id);

  useEffect(() => {
    if (!document && documents.length > 0) {
      navigate('/documents');
    }
  }, [document, documents, navigate]);

  if (!document) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1A3C5E]"></div>
      </div>
    );
  }

  const isImage = document.file_url.match(/\.(jpg|jpeg|png)$/i);

  const getDeadlineInfo = () => {
    if (!document.deadline_date) return null;
    
    const daysUntil = differenceInDays(new Date(document.deadline_date), new Date());
    
    if (isPast(new Date(document.deadline_date))) {
      return {
        color: 'text-red-600',
        text: `Overdue by ${Math.abs(daysUntil)} day${Math.abs(daysUntil) !== 1 ? 's' : ''}`,
      };
    } else {
      return {
        color: 'text-green-600',
        text: `${daysUntil} day${daysUntil !== 1 ? 's' : ''} remaining`,
      };
    }
  };

  const deadlineInfo = getDeadlineInfo();

  const handleShare = () => {
    navigator.clipboard.writeText(document.file_url);
    setShowCopyToast(true);
    setTimeout(() => setShowCopyToast(false), 2000);
  };

  const handleDelete = async () => {
    try {
      await deleteDocument(document.id, document.file_url);
      navigate('/documents');
    } catch (error) {
      alert('Failed to delete document');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-[#1A3C5E] px-6 pt-12 pb-6">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => navigate('/documents')} className="text-white">
            <ArrowLeft size={24} />
          </button>
          <button
            onClick={() => navigate(`/documents/${id}/edit`)}
            className="text-white"
          >
            <Edit size={24} />
          </button>
        </div>
        <h1 className="text-2xl font-bold text-white">{document.doc_type}</h1>
      </div>

      <div className="p-6 space-y-6">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {isImage ? (
            <img
              src={document.file_url}
              alt={document.doc_type}
              className="w-full h-64 object-cover"
            />
          ) : (
            <div className="flex flex-col items-center justify-center py-12 bg-gray-50">
              <FileText size={64} className="text-gray-400 mb-4" />
              <p className="text-gray-600 font-semibold">{document.doc_type}</p>
              <p className="text-sm text-gray-500">PDF Document</p>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4">
          <div>
            <p className="text-sm text-gray-500 mb-1">Category</p>
            <span className={`inline-block px-3 py-1 rounded-lg text-sm font-semibold ${CATEGORY_COLORS[document.doc_category]}`}>
              {document.doc_category}
            </span>
          </div>

          {document.property_address && (
            <div>
              <p className="text-sm text-gray-500 mb-1">Linked Property</p>
              <p className="font-semibold text-gray-900">{document.property_address}</p>
            </div>
          )}

          <div>
            <p className="text-sm text-gray-500 mb-1">Uploaded</p>
            <p className="font-semibold text-gray-900">
              {format(new Date(document.uploaded_at), 'dd MMMM yyyy, h:mm a')}
            </p>
          </div>

          {document.validity_date && (
            <div>
              <p className="text-sm text-gray-500 mb-1">Valid Until</p>
              <p className="font-semibold text-gray-900">
                {format(new Date(document.validity_date), 'dd MMMM yyyy')}
              </p>
            </div>
          )}

          {document.deadline_date && (
            <div>
              <p className="text-sm text-gray-500 mb-1">Deadline</p>
              <p className="font-semibold text-gray-900">
                {format(new Date(document.deadline_date), 'dd MMMM yyyy')}
              </p>
              {deadlineInfo && (
                <p className={`text-sm font-semibold mt-1 ${deadlineInfo.color}`}>
                  {deadlineInfo.text}
                </p>
              )}
            </div>
          )}

          {document.notes && (
            <div>
              <p className="text-sm text-gray-500 mb-1">Notes</p>
              <p className="text-gray-900">{document.notes}</p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => window.open(document.file_url, '_blank')}
            className="flex items-center justify-center gap-2 bg-[#1A3C5E] text-white py-3 rounded-xl font-semibold hover:bg-[#2A5A7E] transition-colors"
          >
            <ExternalLink size={20} />
            Open File
          </button>

          <button
            onClick={handleShare}
            className="flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
          >
            <Share2 size={20} />
            Share
          </button>
        </div>

        <button
          onClick={() => setShowDeleteConfirm(true)}
          className="w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 py-3 rounded-xl font-semibold hover:bg-red-100 transition-colors"
        >
          <Trash2 size={20} />
          Delete Document
        </button>
      </div>

      {showDeleteConfirm && (
        <>
          <div
            className="fixed inset-0 bg-black/30 z-40"
            onClick={() => setShowDeleteConfirm(false)}
          />
          <div className="fixed inset-x-0 bottom-0 z-50 animate-slide-up">
            <div className="bg-white rounded-t-3xl shadow-2xl p-6 max-w-md mx-auto">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Document?</h3>
              <p className="text-gray-600 mb-6">
                This action cannot be undone. The document will be permanently deleted.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="py-3 rounded-xl font-semibold bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="py-3 rounded-xl font-semibold bg-red-600 text-white hover:bg-red-700 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {showCopyToast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-6 py-3 rounded-xl shadow-lg z-50">
          Link copied to clipboard
        </div>
      )}
    </div>
  );
};
