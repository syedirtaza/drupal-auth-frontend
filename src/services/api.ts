export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? 'http://localhost/drupal/backend/web').replace(/\/$/, '');
const SESSION_STORAGE_KEY = 'drupal-auth-session';

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  roles: string[];
}

export interface AuthSession {
  tokenType: 'Bearer';
  accessToken: string;
  expiresAt: number;
  user: AuthUser;
}

export interface ForgotPasswordResponse {
  message: string;
  uid?: number;
  resetToken?: string;
  resetUrl?: string;
}

interface ApiErrorBody {
  error?: {
    message?: string;
  };
}

export class ApiError extends Error {
  constructor(message: string, public readonly status: number) {
    super(message);
    this.name = 'ApiError';
  }
}

/**
 * Small fetch wrapper that keeps API paths, JSON errors, and JWT headers consistent.
 */
class AuthApiClient {
  register(input: { name?: string; email: string; password: string }): Promise<AuthSession> {
    return this.request<AuthSession>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(input),
    });
  }

  login(input: { identifier: string; password: string }): Promise<AuthSession> {
    return this.request<AuthSession>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(input),
    });
  }

  forgotPassword(email: string): Promise<ForgotPasswordResponse> {
    return this.request<ForgotPasswordResponse>('/api/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  resetPassword(input: { uid: number; token: string; password: string }): Promise<{ message: string }> {
    return this.request<{ message: string }>('/api/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify(input),
    });
  }

  me(): Promise<{ user: AuthUser }> {
    return this.request<{ user: AuthUser }>('/api/user/me', {
      method: 'GET',
      authenticated: true,
    });
  }

  private async request<T>(path: string, options: RequestInit & { authenticated?: boolean } = {}): Promise<T> {
    const headers = new Headers(options.headers);
    headers.set('Content-Type', 'application/json');

    if (options.authenticated) {
      const session = getSession();
      if (!session) {
        throw new ApiError('Your session has expired. Please sign in again.', 401);
      }
      headers.set('Authorization', `${session.tokenType} ${session.accessToken}`);
    }

    let response: Response;
    try {
      response = await fetch(`${API_BASE_URL}${path}`, {
        ...options,
        headers,
      });
    }
    catch {
      throw new ApiError(`Cannot reach the Drupal API at ${API_BASE_URL}. Check Apache, the Drupal install, and VITE_API_BASE_URL.`, 0);
    }
    const data = await readJson<ApiErrorBody | T>(response);

    if (!response.ok) {
      const message = (data as ApiErrorBody).error?.message ?? `Request failed with status ${response.status}.`;
      throw new ApiError(message, response.status);
    }

    return data as T;
  }
}

async function readJson<T>(response: Response): Promise<T> {
  const text = await response.text();
  return (text ? JSON.parse(text) : {}) as T;
}

export const api = new AuthApiClient();

export function saveSession(session: AuthSession): void {
  localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
}

export function getSession(): AuthSession | null {
  const raw = localStorage.getItem(SESSION_STORAGE_KEY);
  if (!raw) {
    return null;
  }

  try {
    const session = JSON.parse(raw) as AuthSession;
    if (session.expiresAt <= Math.floor(Date.now() / 1000)) {
      clearSession();
      return null;
    }
    return session;
  }
  catch {
    clearSession();
    return null;
  }
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_STORAGE_KEY);
}
