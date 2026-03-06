import React from 'react';
import { AlertCircle, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ProfileCompletionBannerProps {
  onDismiss: () => void;
}

export const ProfileCompletionBanner: React.FC<ProfileCompletionBannerProps> = ({ onDismiss }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-orange-50 border-l-4 border-orange-500 p-4 mb-6 rounded-r-lg">
      <div className="flex items-start gap-3">
        <AlertCircle className="text-orange-500 flex-shrink-0 mt-0.5" size={20} />
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-orange-900 mb-1">
            Complete Your REN Profile
          </h3>
          <p className="text-sm text-orange-800 mb-3">
            Your professional information is required to generate documents. Please complete your profile to continue.
          </p>
          <button
            onClick={() => navigate('/ren-profile')}
            className="bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors"
          >
            Complete Profile Now
          </button>
        </div>
        <button
          onClick={onDismiss}
          className="text-orange-500 hover:text-orange-700 transition-colors"
        >
          <X size={20} />
        </button>
      </div>
    </div>
  );
};
