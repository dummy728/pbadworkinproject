import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AuthContextType {
  userToken: string | null;
  username: string | null;
  isLoadingAuth: boolean;
  signIn: (token: string, username: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [userToken, setUserToken] = useState<string | null>(null);
  const [username, setUsername] = useState<string | null>(null);
  const [isLoadingAuth, setIsLoadingAuth] = useState<boolean>(true);

  // Mengecek penyimpanan lokal saat aplikasi pertama kali dibuka
  useEffect(() => {
    const loadStoredAuth = async () => {
      try {
        const storedToken = await AsyncStorage.getItem('userToken');
        const storedUsername = await AsyncStorage.getItem('userName');
        if (storedToken) {
          setUserToken(storedToken);
          setUsername(storedUsername);
        }
      } catch (error) {
        console.error('Gagal membaca sesi dari AsyncStorage:', error);
      } finally {
        setIsLoadingAuth(false);
      }
    };

    loadStoredAuth();
  }, []);

  // Fungsi dipanggil saat Login berhasil
  const signIn = async (token: string, loggedUsername: string) => {
    await AsyncStorage.setItem('userToken', token);
    await AsyncStorage.setItem('userName', loggedUsername);
    setUserToken(token);
    setUsername(loggedUsername);
  };

  // Fungsi dipanggil saat tombol Logout ditekan
  const signOut = async () => {
    await AsyncStorage.removeItem('userToken');
    await AsyncStorage.removeItem('userName');
    setUserToken(null);
    setUsername(null);
  };

  return (
    <AuthContext.Provider
      value={{ userToken, username, isLoadingAuth, signIn, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);