export interface SiteIdentityConfig {
  appName: string;
  tagline: string;
  regionName: string;
  apiBaseUrl: string;
}

export const DEFAULT_SITE_IDENTITY: SiteIdentityConfig = {
  appName: 'Eksplora',
  tagline: 'Explore More, Discover Better.',
  regionName: 'Kabupaten Agam',
  apiBaseUrl: 'http://localhost:4000/api/v1',
};

/**
 * Mengambil identitas situs & wilayah secara dinamis dari environment variable
 * sehingga nama kabupaten/kota dan brand dapat diganti dari satu tempat.
 */
export function resolveSiteIdentity(
  env: Record<string, string | undefined> = {},
): SiteIdentityConfig {
  return {
    appName: env.NEXT_PUBLIC_APP_NAME?.trim() || DEFAULT_SITE_IDENTITY.appName,
    tagline: env.NEXT_PUBLIC_APP_TAGLINE?.trim() || DEFAULT_SITE_IDENTITY.tagline,
    regionName: env.NEXT_PUBLIC_REGION_NAME?.trim() || DEFAULT_SITE_IDENTITY.regionName,
    apiBaseUrl: env.NEXT_PUBLIC_API_URL?.trim() || DEFAULT_SITE_IDENTITY.apiBaseUrl,
  };
}
