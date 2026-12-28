import type { ApiErrorResponse, ApiResponse } from '@eksplora/types';
import { siteConfig } from './site-config';

const SESSION_TOKEN_KEY = 'eksplora_access_token';

export function setClientAccessToken(token: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (token) {
      window.sessionStorage.setItem(SESSION_TOKEN_KEY, token);
    } else {
      window.sessionStorage.removeItem(SESSION_TOKEN_KEY);
    }
  } catch {
    // Abaikan jika storage diblokir browser
  }
}

export function getClientAccessToken(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.sessionStorage.getItem(SESSION_TOKEN_KEY);
  } catch {
    return null;
  }
}

export class ApiClientError extends Error {
  constructor(
    public readonly code: string,
    message: string,
    public readonly status: number,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = 'ApiClientError';
  }
}

export async function apiFetch<T>(
  path: string,
  init?: RequestInit,
): Promise<ApiResponse<T>> {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const token = getClientAccessToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  if (init?.headers) {
    const incoming = new Headers(init.headers);
    incoming.forEach((value, key) => {
      headers[key] = value;
    });
  }

  const response = await fetch(`${siteConfig.apiBaseUrl}${normalizedPath}`, {
    ...init,
    credentials: 'include',
    headers,
  });

  const payload = (await response.json()) as ApiResponse<T> | ApiErrorResponse;

  if (!response.ok || !payload.success) {
    if (response.status === 401 && normalizedPath.startsWith('/auth/me')) {
      setClientAccessToken(null);
    }
    const err = !payload.success ? payload.error : undefined;
    throw new ApiClientError(
      err?.code ?? 'REQUEST_FAILED',
      err?.message ?? 'Permintaan ke API gagal diproses.',
      response.status,
      err?.details,
    );
  }

  return payload;
}
