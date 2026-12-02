import { InjectionToken } from '@angular/core';

/** Runtime configuration shape. Each file in `src/environments` implements it. */
export interface AppConfig {
  readonly production: boolean;
  /** Base URL of the backend API, without a trailing slash. */
  readonly apiBaseUrl: string;
}

/**
 * Injection token for the app config. Consumers inject this token instead of
 * importing `environment` directly, so config can be swapped in tests.
 */
export const APP_CONFIG = new InjectionToken<AppConfig>('APP_CONFIG');
