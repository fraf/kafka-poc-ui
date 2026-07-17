import { Injectable, signal, effect, Signal } from '@angular/core';
import { PersonDto } from './person.model';
import { PersonRepository } from './person.repository';

// Listes prédéfinies pour la génération aléatoire
const FIRSTNAMES = [
  'Jean', 'Marie', 'Pierre', 'Sophie', 'Thomas', 'Camille', 'Luc', 'Anne', 'Nicolas', 'Élodie',
  'François', 'Cécile', 'Paul', 'Julie', 'Vincent', 'Amélie', 'Antoine', 'Laura', 'Mathieu', 'Clémence'
];

const LASTNAMES = [
  'Martin', 'Dupont', 'Durand', 'Lefèvre', 'Moreau', 'Gilbert', 'Faure', 'Leroy', 'Rousseau', 'Fontaine',
  'Nicolas', 'Robin', 'Lambert', 'Guillaume', 'Legrand', 'Chevalier', 'Garcia', 'Muller', 'Bernard', 'Dubois'
];

const ROLES = [
  'Développeur', 'Chef de projet', 'Architecte', 'Designer', 'Testeur', 'DevOps',
  'Product Owner', 'Scrum Master', 'Analyste', 'Technical Lead'
];

const STATUSES = [
  'Actif', 'Inactif', 'En congés', 'En formation', 'En mission', 'Disponible'
];

/**
 * Génère un nombre aléatoire entre min et max (inclus)
 */
function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Sélectionne un élément aléatoire dans un tableau
 */
function getRandomItem<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

/**
 * Génère un PersonDto aléatoire
 */
function generateRandomPerson(): PersonDto {
  const id = getRandomInt(1000, 9999);
  const age = getRandomInt(18, 65);
  
  return {
    id,
    firstname: getRandomItem(FIRSTNAMES),
    lastname: getRandomItem(LASTNAMES),
    age,
    role: getRandomItem(ROLES),
    status: getRandomItem(STATUSES)
  };
}

/**
 * Crée un signal avec délai asynchrone pour simuler une requête HTTP
 */
function createDelayedSignal<T>(loadFn: () => T, delayMs: number = 800): Signal<T | undefined> {
  const valueSignal = signal<T | undefined>(undefined);
  
  // Déclencher le chargement
  setTimeout(() => {
    const result = loadFn();
    valueSignal.set(result);
  }, delayMs);
  
  return valueSignal.asReadonly();
}

/**
 * Implémentation mockée du repository.
 * Simule les appels réseau avec un délai de 800ms pour voir les loaders.
 * Aucune requête HTTP n'est effectuée.
 */
@Injectable({ providedIn: 'root' })
export class MockPersonRepository extends PersonRepository {
  // 1. Les signaux de requêtes (les déclencheurs)
  private activePersonId = signal<number | null>(null);
  private generateTrigger = signal<number>(0);

  // 2. Les signaux pour les ressources (mis à jour avec délai)
  private _personByIdSignal = signal<PersonDto | undefined>(undefined);
  private _generatedPersonSignal = signal<PersonDto | undefined>(undefined);

  constructor() {
    super();
    
    // Réagir aux changements de activePersonId
    effect(() => {
      const id = this.activePersonId();
      if (id !== null) {
        this._personByIdSignal.set(undefined); // Reset pour montrer le loader
        setTimeout(() => {
          this._personByIdSignal.set(generateRandomPerson());
        }, 2000);
      } else {
        this._personByIdSignal.set(undefined);
      }
    });

    // Réagir aux changements de generateTrigger
    effect(() => {
      const trigger = this.generateTrigger();
      if (trigger !== 0) {
        this._generatedPersonSignal.set(undefined); // Reset pour montrer le loader
        setTimeout(() => {
          this._generatedPersonSignal.set(generateRandomPerson());
        }, 2000);
      } else {
        this._generatedPersonSignal.set(undefined);
      }
    });
  }

  // 2. Le signal pour récupérer UNE personne par ID
  public personByIdResource: Signal<PersonDto | undefined> = this._personByIdSignal.asReadonly();

  // 3. Le signal pour GÉNÉRER une personne
  public generatedPersonResource: Signal<PersonDto | undefined> = this._generatedPersonSignal.asReadonly();

  // 4. Les méthodes
  public loadPerson(id: number): void {
    this.activePersonId.set(id);
  }

  public generateNewPerson(): void {
    this.generateTrigger.update(n => n + 1);
  }
}
