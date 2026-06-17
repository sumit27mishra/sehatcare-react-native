import { apiRequest, endpoints } from './apiClient';

export type LoginPayload = { identifier: string; password?: string; otp?: string; role: string };
export type LoginResponse = { token: string; user: { id: string; name: string; role: string }; isNewUser?: boolean };

export async function login(payload: LoginPayload): Promise<LoginResponse> {
  // Replace this demo return with the API call below when backend is ready.
  // return apiRequest<LoginResponse>(endpoints.auth.login, { method: 'POST', body: JSON.stringify(payload) });
  await new Promise((resolve) => setTimeout(resolve, 600)); // slightly longer delay for realistic feel

  if (payload.role === 'patient') {
    if (payload.otp !== '123456') {
      throw new Error('Invalid OTP');
    }
    const isExistingUser = payload.identifier === '9876543210';
    return {
      token: 'demo-patient-token',
      user: { id: isExistingUser ? 'patient-123' : 'new-patient', name: isExistingUser ? 'Existing Patient' : 'New User', role: 'patient' },
      isNewUser: !isExistingUser,
    };
  }

  return { token: 'demo-token', user: { id: 'demo-user', name: 'SehatCare User', role: payload.role } };
}

export async function fetchAppointments(token: string) {
  return apiRequest(endpoints.appointments, { token });
}
