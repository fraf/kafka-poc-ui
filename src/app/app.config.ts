import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core'; // 👈 Nettoyé ici !
import { SERVER_BASE_URI } from './app.tokens'; // 👈 Ton unique source pour le Token
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura'; // 1. AJOUTER L'IMPORT DU THÈME

// 2. Déclarer la valeur de l'URL
const SERVER_SCHEME = 'http';
const SERVER_HOSTNAME = 'localhost';
const SERVER_PORT = '4200';
const serverUrlString = `${SERVER_SCHEME}://${SERVER_HOSTNAME}:${SERVER_PORT}/api`;


export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    { provide: SERVER_BASE_URI, useValue: serverUrlString },
    providePrimeNG({
      theme: {
        preset: Aura // 2. PASSER L'OBJET (SANS LES GUILLEMETS)
      }
    }),
  ],
};