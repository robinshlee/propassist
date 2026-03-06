import React from 'react';
import { X, Shield } from 'lucide-react';

interface PDPAInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PDPAInfoModal: React.FC<PDPAInfoModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Shield size={20} className="text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">About PDPA</h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={24} />
          </button>
        </div>

        <div className="space-y-4 text-sm text-gray-700">
          <p>
            <strong>Personal Data Protection Act 2010 (PDPA)</strong> is Malaysia's law that protects individuals' personal information.
          </p>

          <div>
            <h4 className="font-semibold text-gray-900 mb-2">What it means for you:</h4>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>You must get consent before collecting personal data</li>
              <li>You must explain how you'll use the data</li>
              <li>You must keep the data secure</li>
              <li>Individuals can request to see or delete their data</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Personal data includes:</h4>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Name, NRIC, contact details</li>
              <li>Financial information</li>
              <li>Property ownership details</li>
              <li>Any information that can identify a person</li>
            </ul>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <p className="text-amber-800 text-xs">
              <strong>Important:</strong> Always obtain verbal or written consent from your contacts before storing their information. Keep records of when consent was given.
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full mt-6 bg-[#1A3C5E] text-white py-3 rounded-xl font-semibold hover:bg-[#2A5A7E] transition-colors"
        >
          Got it
        </button>
      </div>
    </div>
  );
};
