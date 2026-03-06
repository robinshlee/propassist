import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Contact } from '../types/contact';

export const useContacts = (userId: string | undefined) => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    fetchContacts();
  }, [userId]);

  const fetchContacts = async () => {
    if (!userId) return;

    try {
      setLoading(true);
      const { data, error: fetchError } = await supabase
        .from('contacts')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;

      setContacts(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch contacts');
    } finally {
      setLoading(false);
    }
  };

  const saveContact = async (
    contactData: Omit<Contact, 'id' | 'user_id' | 'created_at'>,
    existingContactId?: string
  ) => {
    if (!userId) throw new Error('User not authenticated');

    try {
      setLoading(true);

      if (existingContactId) {
        const { error: updateError } = await supabase
          .from('contacts')
          .update(contactData)
          .eq('id', existingContactId);

        if (updateError) throw updateError;
      } else {
        const { error: insertError } = await supabase
          .from('contacts')
          .insert([{ ...contactData, user_id: userId }]);

        if (insertError) throw insertError;
      }

      await fetchContacts();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save contact');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteContact = async (contactId: string) => {
    try {
      setLoading(true);

      const { error: deleteError } = await supabase
        .from('contacts')
        .delete()
        .eq('id', contactId);

      if (deleteError) throw deleteError;

      await fetchContacts();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete contact');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    contacts,
    loading,
    error,
    saveContact,
    deleteContact,
    refetch: fetchContacts,
  };
};
