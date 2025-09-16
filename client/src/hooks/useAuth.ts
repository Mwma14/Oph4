import { useState, useEffect } from 'react';
import { User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';
import { apiRequest } from '@/lib/queryClient';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  profilePicture?: string;
  credits: number;
  role: 'user' | 'admin';
  isBanned: boolean;
}

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [supabaseUser, setSupabaseUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        setSupabaseUser(session.user);
        await syncUserData(session.user);
      }
      setLoading(false);
    };

    getSession();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        setSupabaseUser(session.user);
        await syncUserData(session.user);
      } else {
        setSupabaseUser(null);
        setUser(null);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const syncUserData = async (supabaseUser: User) => {
    try {
      const response = await apiRequest('GET', '/api/auth/me');
      const userData = await response.json();
      setUser(userData);
    } catch (error) {
      // If user doesn't exist in our database, create them
      try {
        const response = await apiRequest('POST', '/api/auth/sync', {
          email: supabaseUser.email!,
          name: supabaseUser.user_metadata?.full_name || supabaseUser.email!.split('@')[0],
          profilePicture: supabaseUser.user_metadata?.avatar_url,
        });
        const userData = await response.json();
        setUser(userData);
      } catch (syncError) {
        console.error('Failed to sync user:', syncError);
      }
    }
  };

  const signInWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      },
    });
    if (error) throw error;
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  };

  const resetPassword = async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) throw error;
  };

  return {
    user,
    supabaseUser,
    loading,
    signInWithGoogle,
    signOut,
    resetPassword,
    isAdmin: user?.role === 'admin' && user?.email === 'thewayofthedragg@gmail.com',
  };
}