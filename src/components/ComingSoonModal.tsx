import React from 'react';
import { X, LucideIcon } from 'lucide-react';

interface ComingSoonModalProps {
  isOpen: boolean;
  onClose: () => void;
  icon: LucideIcon;
  title: string;
  description: string;
}

export const ComingSoonModal: React.FC<ComingSoonModalProps> = ({
  isOpen,
  onClose,
  icon: Icon,
  title,
  description,
}) => {
  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/30 z-40 transition-opacity"
        onClick={onClose}
      />
      <div className="fixed inset-x-0 bottom-0 z-50 animate-slide-up">
        <div className="bg-white rounded-t-3xl shadow-2xl p-6 max-w-md mx-auto">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Icon size={24} className="text-[#1A3C5E]" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">{title}</h3>
                <span className="inline-block mt-1 px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-semibold rounded">
                  Coming Soon
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          <p className="text-gray-600 text-sm mb-6 leading-relaxed">
            {description}
          </p>

          <button
            onClick={onClose}
            className="w-full bg-[#1A3C5E] text-white py-3 rounded-xl font-semibold hover:bg-[#2A5A7E] transition-colors"
          >
            Got it
          </button>
        </div>
      </div>
    </>
  );
};
