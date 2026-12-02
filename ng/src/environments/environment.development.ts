import { AppConfig } from '../app/core/config/app-config';

/** Development config. Points to the local mock API (`node api/server.mjs`). */
export const environment: AppConfig = {
  production: false,
  apiBaseUrl: 'http://localhost:3001/api',
};
