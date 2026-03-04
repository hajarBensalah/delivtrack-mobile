import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authService } from '../services/auth.service';
import { LoginPayload, RegisterPayload } from '../types/auth.types';

export const useAuth = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (data: LoginPayload, onSuccess: (role: string) => void) => {
    try {
      setLoading(true);
      setError(null);

      const response = await authService.login(data);

      // Sauvegarde token et user en local
      await AsyncStorage.setItem('token', response.access_token);
      await AsyncStorage.setItem('user', JSON.stringify(response.user));

      onSuccess(response.user.role);
    } catch (err: any) {
      const message = err.response?.data?.message || 'Erreur de connexion';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const register = async (data: RegisterPayload, onSuccess: () => void) => {
    try {
      setLoading(true);
      setError(null);

      await authService.register(data);
      onSuccess();
    } catch (err: any) {
      const message = err.response?.data?.message || 'Erreur inscription';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return { login, register, loading, error };
};