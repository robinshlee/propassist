import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload, FileText, Image as ImageIcon } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useDocuments } from '../hooks/useDocuments';
import { useProperties } from '../hooks/useProperties';
import { DocumentCategory, SUGGESTED_DOC_TYPES } from '../types/document';

export const UploadDocument: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { uploadDocument } = useDocuments(user?.id);
  const { properties } = useProperties(user?.id);

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [category, setCategory] = useState<DocumentCategory>('Agency Form');
  const [docType, setDocType] = useState('');
  const [propertyId, setPropertyId] = useState('');
  const [validityDate, setValidityDate] = useState('');
  const [deadlineDate, setDeadlineDate] = useState('');
  const [deadlineReminder, setDeadlineReminder] = useState(false);
  const [notes, setNotes] = useState('');
  const [uploading, setUploading] = useState(false);

  const suggestedTypes = SUGGESTED_DOC_TYPES[category];

  useEffect(() => {
    if (file) {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreview(reader.result as string);
        };
        reader.readAsDataURL(file);
      } else {
        setPreview(null);
      }
    }
  }, [file]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      const validTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
      if (validTypes.includes(selectedFile.type)) {
        setFile(selectedFile);
      } else {
        alert('Please select a PDF or image file (JPG, PNG)');
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !docType) return;

    try {
      setUploading(true);
      await uploadDocument(file, {
        entity_type: propertyId ? 'property' : 'general',
        entity_id: propertyId || null,
        doc_category: category,
        doc_type: docType,
        validity_date: validityDate || null,
        deadline_date: deadlineDate || null,
        deadline_reminder: deadlineReminder,
        notes: notes || null,
      });
      navigate('/documents');
    } catch (error) {
      alert('Failed to upload document');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-[#1A3C5E] px-6 pt-12 pb-6">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => navigate('/documents')} className="text-white">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-2xl font-bold text-white">Upload Document</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            Select File *
          </label>
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={handleFileChange}
            className="hidden"
            id="file-upload"
            required
          />
          <label
            htmlFor="file-upload"
            className="flex items-center justify-center gap-3 w-full p-6 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-[#1A3C5E] transition-colors"
          >
            <Upload size={24} className="text-gray-400" />
            <span className="text-gray-600">
              {file ? file.name : 'Choose PDF or Image'}
            </span>
          </label>

          {preview && (
            <div className="mt-4">
              <img src={preview} alt="Preview" className="w-full h-48 object-cover rounded-xl" />
            </div>
          )}

          {file && !preview && (
            <div className="mt-4 flex items-center gap-3 p-4 bg-white rounded-xl">
              <FileText size={40} className="text-gray-600" />
              <div>
                <p className="font-semibold text-gray-900">{file.name}</p>
                <p className="text-sm text-gray-500">{(file.size / 1024).toFixed(2)} KB</p>
              </div>
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            Document Category *
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as DocumentCategory)}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
            required
          >
            <option value="Agency Form">Agency Form</option>
            <option value="App Document">App Document</option>
            <option value="Bank">Bank</option>
            <option value="Lawyer">Lawyer</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            Document Type *
          </label>
          {suggestedTypes.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-2">
              {suggestedTypes.map(type => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setDocType(type)}
                  className={`px-3 py-1 rounded-lg text-sm font-semibold transition-colors ${
                    docType === type
                      ? 'bg-[#1A3C5E] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          )}
          <input
            type="text"
            value={docType}
            onChange={(e) => setDocType(e.target.value)}
            placeholder="Enter document type"
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            Link to Property (Optional)
          </label>
          <select
            value={propertyId}
            onChange={(e) => setPropertyId(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
          >
            <option value="">None (General Document)</option>
            {properties.map(property => (
              <option key={property.id} value={property.id}>
                {property.address}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Validity Date
            </label>
            <input
              type="date"
              value={validityDate}
              onChange={(e) => setValidityDate(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Deadline Date
            </label>
            <input
              type="date"
              value={deadlineDate}
              onChange={(e) => setDeadlineDate(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
            />
          </div>
        </div>

        {deadlineDate && (
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="deadline-reminder"
              checked={deadlineReminder}
              onChange={(e) => setDeadlineReminder(e.target.checked)}
              className="w-5 h-5 rounded border-gray-300 text-[#1A3C5E] focus:ring-[#1A3C5E]"
            />
            <label htmlFor="deadline-reminder" className="text-sm text-gray-700">
              Show reminder on Home screen when deadline is within 14 days
            </label>
          </div>
        )}

        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            Notes (Optional)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={4}
            placeholder="Add any additional notes..."
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={uploading || !file || !docType}
          className="w-full bg-[#1A3C5E] text-white py-4 rounded-xl font-semibold hover:bg-[#2A5A7E] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          {uploading ? 'Uploading...' : 'Upload Document'}
        </button>
      </form>
    </div>
  );
};
