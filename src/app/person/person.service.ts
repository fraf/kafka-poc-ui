import { EnvironmentInjector, Injectable, InjectionToken, ResourceRef, Service, inject, runInInjectionContext, signal } from '@angular/core';
import { PersonDto } from './person.model';
import { httpResource } from '@angular/common/http';
import { SERVER_BASE_URI } from '../app.tokens';


// const PERSON_API_BASE_PATH = '/person';



@Service()
export class PersonService {

  private baseUrl = inject(SERVER_BASE_URI);
  private personUrl = `${this.baseUrl}/person`;

  // 1. Les signaux de requêtes (les déclencheurs)
  private activePersonId = signal<number | null>(null);
  private generateTrigger = signal<number>(0); // Un simple compteur pour forcer le rechargement

  // 2. La ressource pour récupérer UNE personne par ID
  public personByIdResource = httpResource<PersonDto>(() => {
    return this.activePersonId() !== null ? `${this.personUrl}/${this.activePersonId()}` : undefined
  });

  // 3. La ressource pour GÉNÉRER une personne
  public generatedPersonResource = httpResource<PersonDto>(() => {
    console.log( `url=${this.personUrl} `)
    return this.generateTrigger() !== 0 ? `${this.personUrl}/generate` : undefined
  });

  // 4. Les méthodes "Good Practice" : elles changent l'état, elles ne créent rien !
  public loadPerson(id: number): void {
    this.activePersonId.set(id); 
    // 💡 Automatiquement, personByIdResource va s'activer ou se recharger
  }

  public generateNewPerson(): void {
    this.generateTrigger.update(n => n + 1); 
    // 💡 En incrémentant le compteur, Angular voit que le signal a changé 
    // et generatedPersonResource refait instantanément l'appel /generate !
  }
}
