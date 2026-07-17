import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { SERVER_BASE_URI, USE_MOCK } from './app.tokens';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura';
import { routes } from './app.routes';
import { PersonRepository } from './person/person.repository';
import { HttpPersonRepository } from './person/http-person.repository';
import { MockPersonRepository } from './person/mock-person.repository';

// Déclarer la valeur de l'URL
const SERVER_SCHEME = 'http';
const SERVER_HOSTNAME = 'localhost';
const SERVER_PORT = '4200';
const serverUrlString = `${SERVER_SCHEME}://${SERVER_HOSTNAME}:${SERVER_PORT}/api`;

// Configuration du flag USE_MOCK
// Pour activer le mode mock, change cette valeur à true
export const USE_MOCK_VALUE = true;


export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    { provide: SERVER_BASE_URI, useValue: serverUrlString },
    { provide: USE_MOCK, useValue: USE_MOCK_VALUE },
    {
      provide: PersonRepository,
      useClass: USE_MOCK_VALUE ? MockPersonRepository : HttpPersonRepository
    },
    provideRouter(routes),
    providePrimeNG({
      theme: {
        preset: Aura
      }
    }),
  ],
};