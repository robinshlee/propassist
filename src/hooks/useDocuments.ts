import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Document, DocumentWithProperty } from '../types/document';

export const useDocuments = (userId: string | undefined) => {
  const [documents, setDocuments] = useState<DocumentWithProperty[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    fetchDocuments();
  }, [userId]);

  const fetchDocuments = async () => {
    if (!userId) return;

    try {
      setLoading(true);
      const { data: documentsData, error: documentsError } = await supabase
        .from('documents')
        .select('*')
        .eq('user_id', userId)
        .order('uploaded_at', { ascending: false });

      if (documentsError) throw documentsError;

      const documentsWithProperties = await Promise.all(
        (documentsData || []).map(async (doc) => {
          if (doc.entity_type === 'property' && doc.entity_id) {
            const { data: property } = await supabase
              .from('properties')
              .select('address')
              .eq('id', doc.entity_id)
              .single();

            return {
              ...doc,
              property_address: property?.address,
            };
          }
          return doc;
        })
      );

      setDocuments(documentsWithProperties);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch documents');
    } finally {
      setLoading(false);
    }
  };

  const uploadDocument = async (
    file: File,
    documentData: Omit<Document, 'id' | 'user_id' | 'file_url' | 'uploaded_at'>
  ) => {
    if (!userId) throw new Error('User not authenticated');

    try {
      setLoading(true);

      const fileExt = file.name.split('.').pop();
      const fileName = `${userId}/${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('documents')
        .upload(fileName, file, { upsert: true });

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from('documents')
        .getPublicUrl(fileName);

      const { error: insertError } = await supabase
        .from('documents')
        .insert([{
          ...documentData,
          user_id: userId,
          file_url: data.publicUrl,
        }]);

      if (insertError) throw insertError;

      await fetchDocuments();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload document');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateDocument = async (
    documentId: string,
    updates: Partial<Omit<Document, 'id' | 'user_id' | 'file_url' | 'uploaded_at'>>
  ) => {
    try {
      setLoading(true);

      const { error } = await supabase
        .from('documents')
        .update(updates)
        .eq('id', documentId);

      if (error) throw error;

      await fetchDocuments();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update document');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteDocument = async (documentId: string, fileUrl: string) => {
    try {
      setLoading(true);

      const url = new URL(fileUrl);
      const filePath = url.pathname.split('/documents/')[1];

      await supabase.storage
        .from('documents')
        .remove([filePath]);

      const { error } = await supabase
        .from('documents')
        .delete()
        .eq('id', documentId);

      if (error) throw error;

      await fetchDocuments();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete document');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    documents,
    loading,
    error,
    uploadDocument,
    updateDocument,
    deleteDocument,
    refetch: fetchDocuments,
  };
};
