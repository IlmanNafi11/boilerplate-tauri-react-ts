export interface User {
  id: number;
  username: string;
  email: string;
  created_at: string;
  updated_at: string;
}

export interface UserInput {
  username: string;
  email: string;
  password: string;
}

export interface UpdateUserInput {
  username?: string;
  email?: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface Profile {
  id: number;
  user_id: number;
  full_name?: string;
  phone?: string;
  address?: string;
  postal_code?: string;
  gender?: string;
  date_of_birth?: string;
  created_at: string;
  updated_at: string;
}

export interface ProfileInput {
  user_id: number;
  full_name?: string;
  phone?: string;
  address?: string;
  postal_code?: string;
  gender?: string;
  date_of_birth?: string;
}

export interface UpdateProfileInput {
  full_name?: string;
  phone?: string;
  address?: string;
  postal_code?: string;
  gender?: string;
  date_of_birth?: string;
}

export interface ApiError {
  message: string;
  code: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: ApiError;
}
