export interface RegisterPayload {
  email: string;
  password: string;
  telephone: string;
  role: 'agence' | 'livreur' | 'client';
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  user: {
    id: string;
    email: string;
    role: string;
  };
}