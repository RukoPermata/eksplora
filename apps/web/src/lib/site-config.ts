import { resolveSiteIdentity } from '@eksplora/config';

export const siteConfig = resolveSiteIdentity({
  NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
  NEXT_PUBLIC_APP_TAGLINE: process.env.NEXT_PUBLIC_APP_TAGLINE,
  NEXT_PUBLIC_REGION_NAME: process.env.NEXT_PUBLIC_REGION_NAME,
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
});
