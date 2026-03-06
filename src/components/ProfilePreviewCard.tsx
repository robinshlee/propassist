import React from 'react';
import { Mail, Phone, Award, Building2 } from 'lucide-react';
import { RenProfile } from '../types/profile';

interface ProfilePreviewCardProps {
  profile: Partial<RenProfile>;
  agencyLogoPreview?: string;
  signaturePreview?: string;
}

export const ProfilePreviewCard: React.FC<ProfilePreviewCardProps> = ({
  profile,
  agencyLogoPreview,
  signaturePreview,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-[#1A3C5E]">
      <div className="bg-gradient-to-r from-[#1A3C5E] to-[#2A5A7E] px-6 py-4">
        <h3 className="text-white font-semibold text-sm">Document Footer Preview</h3>
      </div>

      <div className="p-6">
        <div className="flex items-start gap-4 mb-6">
          {(agencyLogoPreview || profile.agency_logo_url) ? (
            <img
              src={agencyLogoPreview || profile.agency_logo_url || ''}
              alt="Agency Logo"
              className="w-16 h-16 object-contain rounded-lg border border-gray-200"
            />
          ) : (
            <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200">
              <Building2 size={24} className="text-gray-400" />
            </div>
          )}

          <div className="flex-1">
            <h4 className="text-lg font-bold text-[#1A3C5E] mb-1">
              {profile.full_name || 'Your Name'}
            </h4>
            <div className="flex items-center gap-2 mb-2">
              <Award size={14} className="text-gray-600" />
              <span className="text-sm font-medium text-gray-700">
                {profile.ren_tag || 'REN XXXXX'}
              </span>
              {profile.board && (
                <span className="text-xs bg-[#1A3C5E] text-white px-2 py-0.5 rounded">
                  {profile.board}
                </span>
              )}
            </div>
            <p className="text-sm text-gray-600 font-medium">
              {profile.agency_name || 'Agency Name'}
            </p>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-4 space-y-2">
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <Phone size={14} className="text-gray-500" />
            <span>{profile.phone || '+60 12-345 6789'}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <Mail size={14} className="text-gray-500" />
            <span>{profile.email || 'email@example.com'}</span>
          </div>
        </div>

        {(signaturePreview || profile.signature_url) && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500 mb-2">Signature:</p>
            <img
              src={signaturePreview || profile.signature_url || ''}
              alt="Signature"
              className="h-12 object-contain"
            />
          </div>
        )}

        {profile.license_number && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500">
              License: {profile.license_number}
              {profile.license_expiry && (
                <span className="ml-2">
                  • Expires: {new Date(profile.license_expiry).toLocaleDateString('en-MY')}
                </span>
              )}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
