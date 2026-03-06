import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Property, PropertyPhoto, PropertyWithPhotos } from '../types/property';

export const useProperties = (userId: string | undefined) => {
  const [properties, setProperties] = useState<PropertyWithPhotos[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    fetchProperties();
  }, [userId]);

  const fetchProperties = async () => {
    if (!userId) return;

    try {
      setLoading(true);
      const { data: propertiesData, error: propertiesError } = await supabase
        .from('properties')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (propertiesError) throw propertiesError;

      const propertiesWithPhotos = await Promise.all(
        (propertiesData || []).map(async (property) => {
          const { data: photos } = await supabase
            .from('property_photos')
            .select('*')
            .eq('property_id', property.id)
            .order('sort_order', { ascending: true });

          return {
            ...property,
            photos: photos || [],
          };
        })
      );

      setProperties(propertiesWithPhotos);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch properties');
    } finally {
      setLoading(false);
    }
  };

  const uploadPhoto = async (file: File, propertyId: string, sortOrder: number): Promise<string> => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${propertyId}/${Date.now()}_${sortOrder}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from('property-photos')
      .upload(fileName, file, { upsert: true });

    if (uploadError) throw uploadError;

    const { data } = supabase.storage
      .from('property-photos')
      .getPublicUrl(fileName);

    return data.publicUrl;
  };

  const saveProperty = async (
    propertyData: Omit<Property, 'id' | 'user_id' | 'created_at'>,
    photos: File[],
    existingPropertyId?: string
  ) => {
    if (!userId) throw new Error('User not authenticated');

    try {
      setLoading(true);

      let propertyId = existingPropertyId;

      if (existingPropertyId) {
        const { error: updateError } = await supabase
          .from('properties')
          .update(propertyData)
          .eq('id', existingPropertyId);

        if (updateError) throw updateError;
      } else {
        const { data: newProperty, error: insertError } = await supabase
          .from('properties')
          .insert([{ ...propertyData, user_id: userId }])
          .select()
          .single();

        if (insertError) throw insertError;
        propertyId = newProperty.id;
      }

      if (photos.length > 0 && propertyId) {
        const photoUrls = await Promise.all(
          photos.map((file, index) => uploadPhoto(file, propertyId!, index))
        );

        const photoRecords = photoUrls.map((url, index) => ({
          property_id: propertyId!,
          photo_url: url,
          sort_order: index,
        }));

        const { error: photosError } = await supabase
          .from('property_photos')
          .insert(photoRecords);

        if (photosError) throw photosError;
      }

      await fetchProperties();
      return propertyId;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save property');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteProperty = async (propertyId: string) => {
    try {
      setLoading(true);

      const { data: photos } = await supabase
        .from('property_photos')
        .select('photo_url')
        .eq('property_id', propertyId);

      if (photos && photos.length > 0) {
        const filePaths = photos.map(photo => {
          const url = new URL(photo.photo_url);
          return url.pathname.split('/property-photos/')[1];
        });

        await supabase.storage
          .from('property-photos')
          .remove(filePaths);
      }

      const { error: photosError } = await supabase
        .from('property_photos')
        .delete()
        .eq('property_id', propertyId);

      if (photosError) throw photosError;

      const { error: propertyError } = await supabase
        .from('properties')
        .delete()
        .eq('id', propertyId);

      if (propertyError) throw propertyError;

      await fetchProperties();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete property');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deletePhoto = async (photoId: string, photoUrl: string) => {
    try {
      const url = new URL(photoUrl);
      const filePath = url.pathname.split('/property-photos/')[1];

      await supabase.storage
        .from('property-photos')
        .remove([filePath]);

      const { error } = await supabase
        .from('property_photos')
        .delete()
        .eq('id', photoId);

      if (error) throw error;

      await fetchProperties();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete photo');
      throw err;
    }
  };

  return {
    properties,
    loading,
    error,
    saveProperty,
    deleteProperty,
    deletePhoto,
    refetch: fetchProperties,
  };
};
