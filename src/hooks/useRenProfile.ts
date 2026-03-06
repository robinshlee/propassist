import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { RenProfile } from '../types/profile';

export const useRenProfile = (userId: string | undefined) => {
  const [profile, setProfile] = useState<RenProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    fetchProfile();
  }, [userId]);

  const fetchProfile = async () => {
    if (!userId) return;

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('ren_profile')
        .select('*')
        .eq('user_id', userId)
        .single();

      if (error && error.code !== 'PGRST116') {
        throw error;
      }

      setProfile(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch profile');
    } finally {
      setLoading(false);
    }
  };

  const uploadImage = async (file: File, path: string): Promise<string> => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${userId}/${path}_${Date.now()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from('ren-assets')
      .upload(fileName, file, { upsert: true });

    if (uploadError) throw uploadError;

    const { data } = supabase.storage
      .from('ren-assets')
      .getPublicUrl(fileName);

    return data.publicUrl;
  };

  const saveProfile = async (
    formData: Omit<RenProfile, 'user_id'>,
    agencyLogo: File | null,
    signature: File | null
  ) => {
    if (!userId) throw new Error('User not authenticated');

    try {
      setLoading(true);

      let agency_logo_url = formData.agency_logo_url;
      let signature_url = formData.signature_url;

      if (agencyLogo) {
        agency_logo_url = await uploadImage(agencyLogo, 'agency_logo');
      }

      if (signature) {
        signature_url = await uploadImage(signature, 'signature');
      }

      const profileData = {
        user_id: userId,
        ...formData,
        agency_logo_url,
        signature_url,
      };

      const { error } = await supabase
        .from('ren_profile')
        .upsert(profileData, { onConflict: 'user_id' });

      if (error) throw error;

      await fetchProfile();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save profile');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const isProfileComplete = (): boolean => {
    if (!profile) return false;
    
    return !!(
      profile.full_name &&
      profile.ren_tag &&
      profile.board &&
      profile.agency_name &&
      profile.license_number &&
      profile.license_expiry &&
      profile.phone &&
      profile.email
    );
  };

  const isLicenseExpiringSoon = (): boolean => {
    if (!profile?.license_expiry) return false;

    const expiryDate = new Date(profile.license_expiry);
    const today = new Date();
    const daysUntilExpiry = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    return daysUntilExpiry <= 60 && daysUntilExpiry >= 0;
  };

  return {
    profile,
    loading,
    error,
    saveProfile,
    isProfileComplete,
    isLicenseExpiringSoon,
    refetch: fetchProfile,
  };
};
