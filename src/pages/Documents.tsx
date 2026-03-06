import React from 'react';
import { FileText } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';

export const Documents: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-[#1A3C5E] px-6 pt-12 pb-6">
        <h1 className="text-2xl font-bold text-white">Documents</h1>
      </div>

      <div className="flex flex-col items-center justify-center px-6 py-20">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <FileText size={40} className="text-gray-400" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Coming Soon</h2>
        <p className="text-gray-600 text-center">
          Document management features will be available here soon.
        </p>
      </div>

      <BottomNav />
    </div>
  );
};
