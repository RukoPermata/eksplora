import type { ApiErrorResponse, ApiResponse } from '@eksplora/types';
import { siteConfig } from './site-config';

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
  const response = await fetch(`${siteConfig.apiBaseUrl}${normalizedPath}`, {
    ...init,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers,
    },
  });

  const payload = (await response.json()) as ApiResponse<T> | ApiErrorResponse;

  if (!response.ok || !payload.success) {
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
