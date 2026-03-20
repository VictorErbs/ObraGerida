import React, { createContext, useState, useContext, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import api from '../api';

interface AuthContextData {
  signed: boolean;
  user: any;
  loading: boolean;
  signIn(credentials: any): Promise<void>;
  signOut(): void;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStorageData() {
      const storageUser = await SecureStore.getItemAsync('user');
      const storageToken = await SecureStore.getItemAsync('access_token');

      if (storageUser && storageToken) {
        setUser(JSON.parse(storageUser));
      }
      setLoading(false);
    }
    loadStorageData();
  }, []);

  async function signIn(credentials: any) {
    const response = await api.post('/auth/login', credentials);
    const { access_token, user: userData } = response.data;

    setUser(userData);

    await SecureStore.setItemAsync('access_token', access_token);
    await SecureStore.setItemAsync('user', JSON.stringify(userData));
  }

  function signOut() {
    SecureStore.deleteItemAsync('access_token');
    SecureStore.deleteItemAsync('user');
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ signed: !!user, user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  return useContext(AuthContext);
}
