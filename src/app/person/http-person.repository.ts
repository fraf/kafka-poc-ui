import { Injectable, inject, signal, Signal } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { PersonDto } from './person.model';
import { SERVER_BASE_URI } from '../app.tokens';
import { PersonRepository } from './person.repository';

/**
 * Implémentation réelle du repository utilisant HTTP.
 * Effectue des appels réseau vers le backend pour récupérer et générer des personnes.
 */
@Injectable({ providedIn: 'root' })
export class HttpPersonRepository extends PersonRepository {
  private baseUrl = inject(SERVER_BASE_URI);
  private personUrl = `${this.baseUrl}/person`;

  // 1. Les signaux de requêtes (les déclencheurs)
  private activePersonId = signal<number | null>(null);
  private generateTrigger = signal<number>(0);

  // 2. La ressource pour récupérer UNE personne par ID
  private personByIdResourceRef = httpResource(
    () => this.activePersonId() !== null ? `${this.personUrl}/${this.activePersonId()}` : undefined
  );

  // 3. La ressource pour GÉNÉRER une personne
  private generatedPersonResourceRef = httpResource(
    () => this.generateTrigger() !== 0 ? `${this.personUrl}/generate` : undefined
  );

  // Exposer les signaux directement (ResourceRef.value est un Signal)
  public personByIdResource: Signal<PersonDto | undefined> = this.personByIdResourceRef.value as Signal<PersonDto | undefined>;
  public generatedPersonResource: Signal<PersonDto | undefined> = this.generatedPersonResourceRef.value as Signal<PersonDto | undefined>;

  // 4. Les méthodes "Good Practice" : elles changent l'état, elles ne créent rien !
  public loadPerson(id: number): void {
    this.activePersonId.set(id);
  }

  public generateNewPerson(): void {
    this.generateTrigger.update(n => n + 1);
  }
}
