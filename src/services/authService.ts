import api from './api';

export interface LoginCredentials {
  applicant_id: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  token: string;
  applicant_id: string;
  message?: string;
}

export interface RegisterData {
  email: string;
  password: string;
  password_confirmation: string;
}

export interface RegisterResponse {
  success: boolean;
  applicant_id: string;
  password: string;
  message: string;
}

/**
 * Authentication Service
 * Handles all authentication-related API calls
 */
export const authService = {
  /**
   * Login with applicant ID and password
   * Endpoint: POST /api/auth/login
   */
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    const response = await api.post('/auth/login', credentials);
    
    // Store token and applicant_id in localStorage
    if (response.data.success && response.data.token) {
      localStorage.setItem('auth_token', response.data.token);
      localStorage.setItem('applicant_id', response.data.applicant_id);
    }
    
    return response.data;
  },

  /**
   * Register new applicant (creates initial application)
   * Endpoint: POST /api/auth/register
   */
  async register(data: RegisterData): Promise<RegisterResponse> {
    const response = await api.post('/auth/register', data);
    return response.data;
  },

  /**
   * Logout current user
   * Endpoint: POST /api/auth/logout
   */
  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout');
    } finally {
      // Clear local storage regardless of API response
      localStorage.removeItem('auth_token');
      localStorage.removeItem('applicant_id');
    }
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return !!localStorage.getItem('auth_token');
  },

  /**
   * Get current applicant ID
   */
  getApplicantId(): string | null {
    return localStorage.getItem('applicant_id');
  },
};

export default authService;
