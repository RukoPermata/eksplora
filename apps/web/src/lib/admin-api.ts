import type {
  AdminAnalyticsSummary,
  AdminCreateUserInput,
  AdminTourismUpsertInput,
  AdminUserSummary,
  AuthLoginPayload,
  AuthUser,
  PublicTourismItem,
  UserRole,
} from '@eksplora/types';
import { apiFetch, setClientAccessToken } from '@/lib/api-client';

export async function loginAdmin(email: string, password: string): Promise<AuthLoginPayload> {
  const res = await apiFetch<AuthLoginPayload>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
    cache: 'no-store',
  });
  setClientAccessToken(res.data.accessToken);
  return res.data;
}

export async function logoutAdmin(): Promise<void> {
  try {
    await apiFetch<{ loggedOut: true }>('/auth/logout', {
      method: 'POST',
      cache: 'no-store',
    });
  } finally {
    setClientAccessToken(null);
  }
}

export async function fetchCurrentAdmin(): Promise<AuthUser> {
  const res = await apiFetch<AuthUser>('/auth/me', { cache: 'no-store' });
  return res.data;
}

export async function fetchAdminTourismList(): Promise<PublicTourismItem[]> {
  const res = await apiFetch<PublicTourismItem[]>('/admin/tourism', { cache: 'no-store' });
  return res.data;
}

export async function createAdminTourism(
  payload: AdminTourismUpsertInput,
): Promise<PublicTourismItem> {
  const res = await apiFetch<PublicTourismItem>('/admin/tourism', {
    method: 'POST',
    body: JSON.stringify(payload),
    cache: 'no-store',
  });
  return res.data;
}

export async function updateAdminTourism(
  id: string,
  payload: AdminTourismUpsertInput,
): Promise<PublicTourismItem> {
  const res = await apiFetch<PublicTourismItem>(`/admin/tourism/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
    cache: 'no-store',
  });
  return res.data;
}

export async function deleteAdminTourism(id: string): Promise<{ deletedId: string }> {
  const res = await apiFetch<{ deletedId: string }>(`/admin/tourism/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    cache: 'no-store',
  });
  return res.data;
}

export async function fetchAdminUsers(): Promise<AdminUserSummary[]> {
  const res = await apiFetch<AdminUserSummary[]>('/admin/users', { cache: 'no-store' });
  return res.data;
}

export async function createAdminUser(payload: AdminCreateUserInput): Promise<AdminUserSummary> {
  const res = await apiFetch<AdminUserSummary>('/admin/users', {
    method: 'POST',
    body: JSON.stringify(payload),
    cache: 'no-store',
  });
  return res.data;
}

export async function updateAdminUser(
  id: string,
  payload: { name?: string; role?: UserRole; isActive?: boolean },
): Promise<AdminUserSummary> {
  const res = await apiFetch<AdminUserSummary>(`/admin/users/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
    cache: 'no-store',
  });
  return res.data;
}

export async function fetchAdminAnalyticsSummary(): Promise<AdminAnalyticsSummary> {
  const res = await apiFetch<AdminAnalyticsSummary>('/admin/analytics/summary', {
    cache: 'no-store',
  });
  return res.data;
}
