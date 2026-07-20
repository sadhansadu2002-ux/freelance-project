const BASE = `${import.meta.env.BASE_URL}api`.replace(/\/+/g, '/');

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${BASE}/${endpoint}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

export interface User {
  id: number; fullname: string; email: string; role: string; phone?: string;
}

export interface Service {
  service_id: number; service_name: string; description: string;
  category: string; price: string; user_id: number;
  freelancer_name: string; image: string; created_at: string;
}

export interface Booking {
  booking_id: number; user_id: number; service_name: string;
  status: string; created_at: string; freelancer_name: string;
}

// Auth
export const login = (email: string, password: string) =>
  request<{ success: boolean; user: User }>('login.php', { method: 'POST', body: JSON.stringify({ email, password }) });

export const register = (data: { fullname: string; email: string; password: string; phone: string; role: string }) =>
  request<{ success: boolean; user: User }>('register.php', { method: 'POST', body: JSON.stringify(data) });

export const logout = () =>
  request<{ success: boolean }>('logout.php');

export const checkSession = () =>
  request<{ authenticated: boolean; user?: User }>('session.php');

// Services
export const getServices = (category?: string, search?: string) => {
  const params = new URLSearchParams();
  if (category && category !== 'All') params.set('category', category);
  if (search) params.set('search', search);
  const qs = params.toString();
  return request<{ services: Service[] }>(`services.php${qs ? `?${qs}` : ''}`);
};

export const getService = (id: number) =>
  request<{ service: Service }>(`services.php?id=${id}`);

// Bookings
export const getBookings = () =>
  request<{ bookings: Booking[] }>('bookings.php');

export const createBooking = (service_name: string) =>
  request<{ success: boolean; booking_id: number }>('bookings.php', { method: 'POST', body: JSON.stringify({ service_name }) });

// Profile
export const getProfile = () =>
  request<{ user: User }>('profile.php');

export const updateProfile = (data: { fullname: string; phone: string }) =>
  request<{ success: boolean }>('profile.php', { method: 'PUT', body: JSON.stringify(data) });

// Contact
export const sendContact = (data: { name: string; email: string; subject: string; message: string }) =>
  request<{ success: boolean }>('contact.php', { method: 'POST', body: JSON.stringify(data) });

// Admin
export const adminGetServices = () =>
  request<{ services: Service[] }>('admin/services.php');

export const adminCreateService = (data: any) =>
  request<{ success: boolean; service_id: number }>('admin/services.php', { method: 'POST', body: JSON.stringify(data) });

export const adminUpdateService = (data: any) =>
  request<{ success: boolean }>('admin/services.php', { method: 'PUT', body: JSON.stringify(data) });

export const adminDeleteService = (id: number) =>
  request<{ success: boolean }>(`admin/services.php?id=${id}`, { method: 'DELETE' });

export const adminGetUsers = () =>
  request<{ users: User[] }>('admin/users.php');

export const adminDeleteUser = (id: number) =>
  request<{ success: boolean }>(`admin/users.php?id=${id}`, { method: 'DELETE' });
