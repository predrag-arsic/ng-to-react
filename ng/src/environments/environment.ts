import { AppConfig } from '../app/core/config/app-config';

/** Production config. The API is expected on the same origin, behind a reverse proxy. */
export const environment: AppConfig = {
  production: true,
  apiBaseUrl: '/api',
};
