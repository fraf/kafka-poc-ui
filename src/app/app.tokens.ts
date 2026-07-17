import { InjectionToken } from '@angular/core';

export const SERVER_BASE_URI = new InjectionToken<string>('SERVER_BASE_URI');

/**
 * Token de configuration pour activer/désactiver le mode mock.
 * Quand USE_MOCK = true, MockPersonRepository est utilisé.
 * Quand USE_MOCK = false, HttpPersonRepository est utilisé.
 */
export const USE_MOCK = new InjectionToken<boolean>('USE_MOCK');