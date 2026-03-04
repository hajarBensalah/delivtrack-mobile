import apiClient from '../api/axios.config';
import { LoginPayload, RegisterPayload, AuthResponse } from '../types/auth.types';

export const authService = {

  login: async (data: LoginPayload): Promise<AuthResponse> => {
    const response = await apiClient.post('/auth/login', data);
    return response.data;
  },

  register: async (data: RegisterPayload): Promise<AuthResponse> => {
    const response = await apiClient.post('/auth/register', data);
    return response.data;
  },

  logout: async (): Promise<void> => {
    const AsyncStorage = (await import('@react-native-async-storage/async-storage')).default;
    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('user');
  },

};