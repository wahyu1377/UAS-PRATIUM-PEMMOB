import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user session exists in storage on app load
    const loadSession = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('@user_session');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (e) {
        console.error('Gagal memuat sesi dari storage', e);
      } finally {
        setLoading(false);
      }
    };
    loadSession();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      if (email && password) {
        const userData = { email, name: email.split('@')[0] };
        // Save session to async storage
        await AsyncStorage.setItem('@user_session', JSON.stringify(userData));
        setUser(userData);
        setLoading(false);
        return { success: true };
      }
      throw new Error('Email dan password wajib diisi');
    } catch (error) {
      setLoading(false);
      return { success: false, error: error.message };
    }
  };

  const logout = async () => {
    try {
      // Clear session from async storage
      await AsyncStorage.removeItem('@user_session');
      setUser(null);
    } catch (e) {
      console.error('Gagal menghapus sesi', e);
    }
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn: !!user, user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
