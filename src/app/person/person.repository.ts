import { Signal } from '@angular/core';
import { PersonDto } from './person.model';

/**
 * Contrat du repository pour la gestion des personnes.
 * Définit les ressources (signaux) et méthodes pour récupérer et générer des personnes.
 */
export abstract class PersonRepository {
  /**
   * Signal pour récupérer une personne par son ID.
   * Retourne undefined si aucun ID n'est actif ou si la requête est en cours.
   */
  abstract personByIdResource: Signal<PersonDto | undefined>;

  /**
   * Signal pour générer une nouvelle personne.
   * Réagit à un déclencheur et retourne undefined si aucun déclenchement n'est actif ou si la requête est en cours.
   */
  abstract generatedPersonResource: Signal<PersonDto | undefined>;

  /**
   * Charge une personne par son ID.
   * @param id L'identifiant de la personne à charger
   */
  abstract loadPerson(id: number): void;

  /**
   * Génère une nouvelle personne.
   * Active le déclencheur pour que la ressource generatedPersonResource fasse une nouvelle requête.
   */
  abstract generateNewPerson(): void;
}
