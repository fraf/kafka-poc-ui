import { Component, inject, signal, effect, untracked } from '@angular/core';
import { PersonRepository } from './person.repository';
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
  private personRepository = inject(PersonRepository);
  protected persons = signal<Array<PersonDto | undefined>>([]);
  
  // On stocke le nombre de requêtes qu'il nous reste à lancer
  private remainingGenerations = 0;
  
  // Indique si une generation est en cours
  protected isGenerating = signal(false);

  constructor() {
    effect(() => {
      const gen = this.personRepository.generatedPersonResource();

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
          untracked(() => {
            this.personRepository.generateNewPerson();
          });
        } else {
          // Plus de générations en attente, on désactive le loader du bouton
          this.isGenerating.set(false);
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
    this.isGenerating.set(true);

    // 3. On lance la toute première requête
    this.personRepository.generateNewPerson();
  }
}