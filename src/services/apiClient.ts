const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL ?? 'https://api.example.com/v1';

export class ApiError extends Error {
  constructor(public status: number, message: string, public payload?: unknown) {
    super(message);
  }
}

type RequestOptions = RequestInit & { token?: string | null };

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { token, headers, ...requestOptions } = options;
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...requestOptions,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  });

  const text = await response.text();
  const payload = text ? JSON.parse(text) : null;
  if (!response.ok) {
    throw new ApiError(response.status, payload?.message ?? 'Request failed', payload);
  }
  return payload as T;
}

export const endpoints = {
  auth: { login: '/auth/login', sendOtp: '/auth/otp/send', verifyOtp: '/auth/otp/verify' },
  patients: '/patients',
  doctors: '/doctors',
  appointments: '/appointments',
  queue: '/queue',
  invoices: '/invoices',
  records: '/health-records',
  notifications: '/notifications',
};
