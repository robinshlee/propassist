import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useRenProfile } from '../hooks/useRenProfile';
import { ProfilePreviewCard } from '../components/ProfilePreviewCard';
import { ArrowLeft, Upload, AlertTriangle, CheckCircle, Loader } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { RenProfile as RenProfileType } from '../types/profile';

export const RenProfile: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { profile, loading, saveProfile, isLicenseExpiringSoon } = useRenProfile(user?.id);

  const [formData, setFormData] = useState<Partial<RenProfileType>>({
    full_name: '',
    ren_tag: '',
    board: 'BOVAEA',
    agency_name: '',
    license_number: '',
    license_expiry: '',
    phone: '',
    email: user?.email || '',
    agency_logo_url: null,
    signature_url: null,
  });

  const [agencyLogo, setAgencyLogo] = useState<File | null>(null);
  const [signature, setSignature] = useState<File | null>(null);
  const [agencyLogoPreview, setAgencyLogoPreview] = useState<string>('');
  const [signaturePreview, setSignaturePreview] = useState<string>('');
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    if (profile) {
      setFormData(profile);
    }
  }, [profile]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'logo' | 'signature') => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      if (type === 'logo') {
        setAgencyLogo(file);
        setAgencyLogoPreview(reader.result as string);
      } else {
        setSignature(file);
        setSignaturePreview(reader.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveSuccess(false);

    try {
      await saveProfile(
        formData as Omit<RenProfileType, 'user_id'>,
        agencyLogo,
        signature
      );
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error) {
      console.error('Failed to save profile:', error);
    } finally {
      setSaving(false);
    }
  };

  if (loading && !profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader className="animate-spin text-[#1A3C5E]" size={32} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      <div className="bg-[#1A3C5E] px-6 pt-12 pb-6 sticky top-0 z-10">
        <div className="flex items-center gap-4 mb-2">
          <button
            onClick={() => navigate('/more')}
            className="text-white hover:text-blue-200 transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-2xl font-bold text-white">REN Profile</h1>
        </div>
        <p className="text-blue-100 text-sm ml-10">
          Professional information for document generation
        </p>
      </div>

      <div className="px-6 py-6">
        {isLicenseExpiringSoon() && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-r-lg">
            <div className="flex items-start gap-3">
              <AlertTriangle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
              <div>
                <h3 className="text-sm font-semibold text-red-900 mb-1">
                  License Expiring Soon
                </h3>
                <p className="text-sm text-red-800">
                  Your license expires on {new Date(formData.license_expiry || '').toLocaleDateString('en-MY')}. Please renew to continue practicing.
                </p>
              </div>
            </div>
          </div>
        )}

        {saveSuccess && (
          <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6 rounded-r-lg">
            <div className="flex items-center gap-3">
              <CheckCircle className="text-green-500" size={20} />
              <p className="text-sm font-medium text-green-900">
                Profile saved successfully!
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-lg font-bold text-[#1A3C5E] mb-4">Personal Information</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  REN Tag Number *
                </label>
                <input
                  type="text"
                  name="ren_tag"
                  value={formData.ren_tag}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
                  placeholder="e.g. REN 12345"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Board *
                </label>
                <select
                  name="board"
                  value={formData.board}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
                >
                  <option value="BOVAEA">BOVAEA</option>
                  <option value="LPPEH">LPPEH</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mobile Phone *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
                  placeholder="+60 12-345 6789"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-lg font-bold text-[#1A3C5E] mb-4">Agency Information</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Agency Name *
                </label>
                <input
                  type="text"
                  name="agency_name"
                  value={formData.agency_name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
                  placeholder="Enter agency name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Agency Logo
                </label>
                <div className="flex items-center gap-4">
                  {(agencyLogoPreview || formData.agency_logo_url) && (
                    <img
                      src={agencyLogoPreview || formData.agency_logo_url || ''}
                      alt="Agency Logo"
                      className="w-16 h-16 object-contain rounded-lg border border-gray-200"
                    />
                  )}
                  <label className="flex-1 cursor-pointer">
                    <div className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-[#1A3C5E] transition-colors">
                      <Upload size={20} className="text-gray-500" />
                      <span className="text-sm text-gray-600">
                        {agencyLogo || formData.agency_logo_url ? 'Change Logo' : 'Upload Logo'}
                      </span>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(e, 'logo')}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-lg font-bold text-[#1A3C5E] mb-4">License Information</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  License Number *
                </label>
                <input
                  type="text"
                  name="license_number"
                  value={formData.license_number}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
                  placeholder="Enter license number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  License Expiry Date *
                </label>
                <input
                  type="date"
                  name="license_expiry"
                  value={formData.license_expiry}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C5E] focus:border-transparent"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-lg font-bold text-[#1A3C5E] mb-4">Signature</h2>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload Signature
              </label>
              <p className="text-xs text-gray-500 mb-3">
                Sign on paper, photograph, and upload
              </p>
              <div className="flex items-center gap-4">
                {(signaturePreview || formData.signature_url) && (
                  <img
                    src={signaturePreview || formData.signature_url || ''}
                    alt="Signature"
                    className="h-16 object-contain rounded-lg border border-gray-200 px-4"
                  />
                )}
                <label className="flex-1 cursor-pointer">
                  <div className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-[#1A3C5E] transition-colors">
                    <Upload size={20} className="text-gray-500" />
                    <span className="text-sm text-gray-600">
                      {signature || formData.signature_url ? 'Change Signature' : 'Upload Signature'}
                    </span>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, 'signature')}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-lg font-bold text-[#1A3C5E] mb-4">Preview</h2>
            <ProfilePreviewCard
              profile={formData}
              agencyLogoPreview={agencyLogoPreview}
              signaturePreview={signaturePreview}
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full bg-[#1A3C5E] text-white py-4 rounded-2xl font-semibold hover:bg-[#2A5A7E] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {saving ? (
              <>
                <Loader className="animate-spin" size={20} />
                Saving...
              </>
            ) : (
              'Save Profile'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
