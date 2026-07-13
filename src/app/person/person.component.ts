import { Component, inject, signal, effect } from '@angular/core';
import { PersonService } from './person.service';
import { PersonDto } from './person.model';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'kp-person',
  templateUrl: './person.component.html',
  standalone: true,
  imports: [TableModule, ButtonModule],
})
export class PersonComponent {
  private personService = inject(PersonService);
  protected persons = signal<Array<PersonDto | undefined>>([]);
  
  // On stocke le nombre de requêtes qu'il nous reste à lancer
  private remainingGenerations = 0;

  constructor() {
    effect(() => {
      const gen = this.personService.generatedPersonResource.value();

      if (gen) {
        this.persons.update((oldPersons) => {
          const updated = [...oldPersons];
          const firstLoaderIndex = updated.indexOf(undefined);
          if (firstLoaderIndex !== -1) updated[firstLoaderIndex] = gen;
          return updated;
        });

        // 💡 Le secret est là : Si le serveur a répondu et qu'il reste 
        // des personnes à générer, on lance la SUIVANTE maintenant !
        if (this.remainingGenerations > 0) {
          this.remainingGenerations--;
          this.personService.generateNewPerson();
        }
      }
    });
  }

  public addPersons(quantity: number): void {
    // 1. On affiche immédiatement les X loaders à l'écran
    const loaders = Array(quantity).fill(undefined);
    this.persons.update((oldPersons) => [...oldPersons, ...loaders]);

    // 2. On configure le nombre de générations restantes (quantity - 1 car on lance la 1ère tout de suite)
    this.remainingGenerations = quantity - 1;

    // 3. On lance la toute première requête
    this.personService.generateNewPerson();
  }
}